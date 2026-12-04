"""StockForge web server.

Serves the game from ./public and keeps everyone's shared data (players, community
stocks and battles) in one SQLite file. Uses only Python's standard library, so there
is nothing to install: run `python3 server.py` and open http://localhost:3000.

Settings (environment variables):
  PORT           port to listen on (default 3000; Render sets this for you)
  DATABASE_PATH  where to keep the SQLite file (default ./data/stockforge.sqlite)
"""
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import threading
import time
from http import cookies
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

ROOT = os.path.dirname(os.path.abspath(__file__))
# The game files normally live in ./public, but if they were uploaded next to
# server.py instead, serve them from there. Only the names listed in STATIC are
# ever sent, so server.py and the database are never downloadable.
PUBLIC = os.path.join(ROOT, "public")
if not os.path.exists(os.path.join(PUBLIC, "index.html")):
    PUBLIC = ROOT
DB_PATH = os.environ.get("DATABASE_PATH") or os.path.join(ROOT, "data", "stockforge.sqlite")
PORT = int(os.environ.get("PORT", "3000"))
SESSION_DAYS = 30
MAX_BODY = 256 * 1024
MAX_DOC = 128 * 1024
COLLECTIONS = {"players", "stocks", "battles"}
STATIC = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
    "/online.js": ("online.js", "text/javascript; charset=utf-8"),
    "/favicon.svg": ("favicon.svg", "image/svg+xml"),
}

os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
db = sqlite3.connect(DB_PATH, check_same_thread=False)
db.row_factory = sqlite3.Row
lock = threading.Lock()
with lock:
    db.executescript("""
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS users(
      id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      salt TEXT NOT NULL, pw_hash TEXT NOT NULL, created REAL NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(
      token TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires REAL NOT NULL);
    CREATE TABLE IF NOT EXISTS docs(
      col TEXT NOT NULL, id TEXT NOT NULL, data TEXT, rev INTEGER NOT NULL,
      PRIMARY KEY(col, id));
    CREATE INDEX IF NOT EXISTS docs_rev ON docs(rev);
    """)
    db.commit()

leases = {}          # (col, id) -> (holder, expires)
login_fails = {}     # ip -> [timestamps]


def hash_pw(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 200_000).hex()


def next_rev():
    row = db.execute("SELECT COALESCE(MAX(rev), 0) + 1 FROM docs").fetchone()
    return row[0]


def read_doc(col, doc_id):
    row = db.execute("SELECT * FROM docs WHERE col=? AND id=?", (col, doc_id)).fetchone()
    if not row:
        return None
    return {"col": row["col"], "id": row["id"], "rev": row["rev"],
            "data": json.loads(row["data"]) if row["data"] is not None else None}


def write_doc(col, doc_id, data):
    rev = next_rev()
    db.execute("INSERT INTO docs(col,id,data,rev) VALUES(?,?,?,?) "
               "ON CONFLICT(col,id) DO UPDATE SET data=excluded.data, rev=excluded.rev",
               (col, doc_id, json.dumps(data, separators=(",", ":")), rev))
    db.commit()
    return {"col": col, "id": doc_id, "rev": rev, "data": data}


def merge(base, patch):
    out = dict(base or {})
    for k, v in patch.items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = merge(out[k], v)
        else:
            out[k] = v
    return out


class ApiError(Exception):
    def __init__(self, status, message, code="invalid_argument"):
        super().__init__(message)
        self.status, self.message, self.code = status, message, code


def check_write(user_id, op, col, doc_id, data):
    """Who may change what. Returns the data to store."""
    if col not in COLLECTIONS:
        raise ApiError(400, "Unknown collection.")
    if op != "delete" and not isinstance(data, dict):
        raise ApiError(400, "Data must be an object.")
    if op == "delete":
        raise ApiError(403, "Deleting is not allowed.", "not_granted")
    if len(json.dumps(data)) > MAX_DOC:
        raise ApiError(413, "That document is too large.", "resource_exhausted")
    existing = read_doc(col, doc_id) if doc_id else None
    current = existing["data"] if existing else None
    new = merge(current, data) if op == "update" else data
    if op == "update" and current is None:
        raise ApiError(404, "That document doesn't exist.")

    if col == "players":
        if doc_id != user_id:
            raise ApiError(403, "You can only change your own account.", "not_granted")
        handle = str(new.get("handle", "")).strip()
        if not 1 <= len(handle) <= 20:
            raise ApiError(400, "Trader name must be 1–20 characters.")
    elif col == "stocks":
        if not re.fullmatch(r"[A-Z][A-Z0-9]{1,5}", doc_id or "") or new.get("sym") != doc_id:
            raise ApiError(400, "Ticker must be 2–6 letters or numbers and start with a letter.")
        # The founder can't be changed, and only a signed-in player can create one.
        new["owner"] = current["owner"] if current else user_id
        if current:
            new["base"], new["created"] = current["base"], current["created"]
    elif col == "battles":
        if current is None:
            new["a"] = user_id
            new["status"] = "pending"
        elif user_id not in (current.get("a"), current.get("b")):
            raise ApiError(403, "Only the two players in a battle can change it.", "not_granted")
        else:
            new["a"], new["b"] = current["a"], current["b"]
    return new


class Handler(BaseHTTPRequestHandler):
    server_version = "StockForge"

    def log_message(self, fmt, *args):
        if os.environ.get("QUIET") != "1":
            super().log_message(fmt, *args)

    # ---- helpers ----
    def send_json(self, status, payload, extra_headers=()):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        for k, v in extra_headers:
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n > MAX_BODY:
            raise ApiError(413, "Request too large.", "resource_exhausted")
        try:
            return json.loads(self.rfile.read(n) or b"{}")
        except ValueError:
            raise ApiError(400, "Bad request body.")

    def token(self):
        c = cookies.SimpleCookie(self.headers.get("Cookie", ""))
        return c["sf_session"].value if "sf_session" in c else None

    def current_user(self):
        t = self.token()
        if not t:
            return None
        with lock:
            row = db.execute("SELECT u.id, u.username FROM sessions s JOIN users u ON u.id=s.user_id "
                             "WHERE s.token=? AND s.expires>?", (t, time.time())).fetchone()
        return {"id": row["id"], "username": row["username"]} if row else None

    def need_user(self):
        u = self.current_user()
        if not u:
            raise ApiError(401, "Please log in first.", "not_granted")
        return u

    def session_cookie(self, token, max_age):
        secure = "; Secure" if self.headers.get("X-Forwarded-Proto") == "https" else ""
        return ("Set-Cookie", f"sf_session={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age={max_age}{secure}")

    # ---- routes ----
    def do_GET(self):
        url = urlparse(self.path)
        try:
            if url.path in STATIC:
                name, ctype = STATIC[url.path]
                with open(os.path.join(PUBLIC, name), "rb") as f:
                    data = f.read()
                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "no-cache")
                self.send_header("X-Content-Type-Options", "nosniff")
                self.end_headers()
                self.wfile.write(data)
            elif url.path == "/api/health":
                self.send_json(200, {"ok": True, "app": "StockForge"})
            elif url.path == "/api/me":
                self.send_json(200, {"user": self.current_user()})
            elif url.path == "/api/sync":
                q = parse_qs(url.query)
                since = int((q.get("since") or ["0"])[0] or 0)
                with lock:
                    rows = db.execute("SELECT * FROM docs WHERE rev>? ORDER BY rev LIMIT 2000", (since,)).fetchall()
                    top = db.execute("SELECT COALESCE(MAX(rev),0) FROM docs").fetchone()[0]
                docs = [{"col": r["col"], "id": r["id"], "rev": r["rev"],
                         "data": json.loads(r["data"]) if r["data"] is not None else None} for r in rows]
                self.send_json(200, {"rev": docs[-1]["rev"] if len(docs) == 2000 else top, "docs": docs})
            elif url.path == "/api/doc":
                q = parse_qs(url.query)
                col, doc_id = (q.get("col") or [""])[0], (q.get("id") or [""])[0]
                if col not in COLLECTIONS:
                    raise ApiError(400, "Unknown collection.")
                with lock:
                    self.send_json(200, {"doc": read_doc(col, doc_id)})
            elif url.path.startswith("/api/"):
                raise ApiError(404, "Not found.")
            else:
                # Any other page (like /#markets) gets the game.
                self.path = "/"
                return self.do_GET()
        except ApiError as e:
            self.send_json(e.status, {"error": e.message, "code": e.code})
        except Exception as e:  # pragma: no cover
            self.log_error("GET failed: %r", e)
            self.send_json(500, {"error": "Something went wrong on the server."})

    def do_POST(self):
        path = urlparse(self.path).path
        try:
            if path in ("/api/register", "/api/login"):
                return self.auth(path.endswith("register"))
            if path == "/api/logout":
                t = self.token()
                if t:
                    with lock:
                        db.execute("DELETE FROM sessions WHERE token=?", (t,))
                        db.commit()
                return self.send_json(200, {"ok": True}, [self.session_cookie("", 0)])
            if path == "/api/write":
                user = self.need_user()
                b = self.body()
                op, col = b.get("op"), b.get("col")
                if op not in ("set", "update", "delete", "add"):
                    raise ApiError(400, "Unknown operation.")
                with lock:
                    if op == "add":
                        doc_id = secrets.token_hex(8)
                        data = check_write(user["id"], "set", col, None, b.get("data"))
                    else:
                        doc_id = str(b.get("id") or "")
                        if not re.fullmatch(r"[A-Za-z0-9_\-]{1,64}", doc_id):
                            raise ApiError(400, "Bad document id.")
                        data = check_write(user["id"], op, col, doc_id, b.get("data"))
                    doc = write_doc(col, doc_id, data)
                return self.send_json(200, {"doc": doc})
            if path == "/api/acquire":
                user = self.need_user()
                b = self.body()
                key = (str(b.get("col")), str(b.get("id")))
                ttl = min(60, max(1, float(b.get("ttlMs") or 20000) / 1000))
                with lock:
                    holder, exp = leases.get(key, (None, 0))
                    if holder and holder != user["id"] and exp > time.time():
                        return self.send_json(200, {"acquired": False, "holder": holder})
                    leases[key] = (user["id"], time.time() + ttl)
                return self.send_json(200, {"acquired": True})
            raise ApiError(404, "Not found.")
        except ApiError as e:
            self.send_json(e.status, {"error": e.message, "code": e.code})
        except Exception as e:  # pragma: no cover
            self.log_error("POST failed: %r", e)
            self.send_json(500, {"error": "Something went wrong on the server."})

    def auth(self, register):
        ip = self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[0].strip()
        now = time.time()
        fails = [t for t in login_fails.get(ip, []) if now - t < 600]
        if len(fails) >= 20:
            raise ApiError(429, "Too many attempts. Wait a few minutes and try again.", "rate_limited")
        b = self.body()
        username = str(b.get("username") or "").strip()
        password = str(b.get("password") or "")
        if not re.fullmatch(r"[A-Za-z0-9_]{3,18}", username):
            raise ApiError(400, "Username must be 3–18 letters, numbers or underscores.")
        if not 8 <= len(password) <= 72:
            raise ApiError(400, "Password must be 8–72 characters.")
        with lock:
            row = db.execute("SELECT * FROM users WHERE username=?", (username,)).fetchone()
            if register:
                if row:
                    raise ApiError(409, "That username is taken. Try another one.")
                salt = secrets.token_hex(16)
                user_id = "u_" + secrets.token_hex(11)
                db.execute("INSERT INTO users(id,username,salt,pw_hash,created) VALUES(?,?,?,?,?)",
                           (user_id, username, salt, hash_pw(password, salt), now))
            else:
                if not row or not hmac.compare_digest(row["pw_hash"], hash_pw(password, row["salt"])):
                    login_fails[ip] = fails + [now]
                    raise ApiError(401, "Wrong username or password.")
                user_id, username = row["id"], row["username"]
            token = secrets.token_urlsafe(32)
            db.execute("INSERT INTO sessions(token,user_id,expires) VALUES(?,?,?)",
                       (token, user_id, now + SESSION_DAYS * 86400))
            db.execute("DELETE FROM sessions WHERE expires<?", (now,))
            db.commit()
        self.send_json(200, {"user": {"id": user_id, "username": username}},
                       [self.session_cookie(token, SESSION_DAYS * 86400)])


if __name__ == "__main__":
    print(f"StockForge running on http://localhost:{PORT}  (data: {DB_PATH})")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
