# StockForge

A multiplayer stock market game. Everyone who visits the site makes an account, gets $10,000 of fake money, and trades on the same market: 110 made-up companies plus any stocks the players launch themselves.

## What's in here

| File | What it does |
| --- | --- |
| `server.py` | The website's server. It handles accounts and the shared market. It uses only Python's standard library, so there's nothing to install. |
| `public/index.html` | The page layout and sign-in screen. |
| `public/style.css` | The black and green look. |
| `public/app.js` | The game itself: prices, charts, trading, launching stocks, battles and the leaderboard. |
| `public/online.js` | Connects the game to the server. |
| `public/favicon.svg` | The logo shown in the browser tab. |
| `render.yaml` | Settings for hosting on Render. |

## Try it on your own computer

You need Python 3.10 or newer.

```bash
python3 server.py
```

Then open http://localhost:3000. Your data is saved in `data/stockforge.sqlite`.

## Put it online

### 1. Upload to GitHub

1. Sign in at https://github.com and click **New repository**. Name it `stockforge` and leave every box unticked.
2. On the empty repository page, click **uploading an existing file**.
3. Drag in **everything in this folder**, including the `public` folder. Hidden files like `.gitignore` are optional.
4. Click **Commit changes**.

### 2. Host it on Render

1. Sign in at https://render.com with your GitHub account.
2. Click **New** and then **Blueprint**, and pick your `stockforge` repository. Render reads `render.yaml` and sets everything up.
3. Click **Apply**. After a couple of minutes your game is live at an address like `https://stockforge.onrender.com`.

### Keeping player accounts saved

`render.yaml` uses Render's paid **Starter** plan with a small disk, so accounts and trades are kept for good. Check Render's pricing page for the current cost.

To use the **free** plan instead, change `plan: starter` to `plan: free` and delete the `disk:` section and the `DATABASE_PATH` lines. The free plan works, but Render goes to sleep after about 15 minutes with no visitors, and **every account and trade is wiped** each time it sleeps or you update the site. That's fine for trying it out, but not for a game your friends keep playing.

## Updating the game later

Upload changed files to the same GitHub repository. Render notices and redeploys on its own.

## Good to know

- All money and companies are fake. Nothing connects to a real stock exchange.
- Passwords are stored scrambled (salted and hashed), never as plain text.
- Like most small browser games, a player who knows how to code could cheat their own balance. Fine for friends; not a fit for real prizes.
- Anyone can tap **Play solo without an account**. Their progress is saved only in their own browser.
