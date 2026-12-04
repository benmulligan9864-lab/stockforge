"use strict";
/* ---------- constants ---------- */
const T0 = Date.UTC(2026,0,1)/1000;
const START_CASH = 10000, LIST_FEE = 250, FLOAT = 100000, MAX_TR = 250;
const SECT = {
  TEC:["Technology","#3f6fe0"], SEM:["Semiconductors","#7a52d6"], HLT:["Healthcare","#0e9a8a"],
  FIN:["Financials","#2f7d3a"], ENR:["Energy","#c7792a"], CON:["Consumer","#d04d7c"],
  IND:["Industrials","#64707e"], COM:["Communications","#2a8fc4"], REI:["Real Estate","#9a6b3c"],
  MAT:["Materials","#8a8f2a"], UTL:["Utilities","#4b8f8f"]
};
const RAW = `NOVA|Novalink Systems|TEC|212|4.1|38|0|1.9|.18|Cloud infrastructure and developer platforms
QBIT|Qubitworks|TEC|64|0.9|0|0|4.2|.35|Quantum computing hardware and cloud access
CRUX|Crux Analytics|TEC|141|1.6|52|0|2.4|.2|Enterprise data warehousing and business-intelligence software
PXGV|Pixelgrove|TEC|88|1.2|41|0|2.6|.12|Design and creative collaboration tools
HLXS|Helix Shield|TEC|176|0.8|63|0|2.3|.22|Cybersecurity and zero-trust networking
ORBC|Orbital Compute|TEC|39|2.2|0|0|3.8|.25|Edge computing on low-orbit satellites
LOOM|Loomline|TEC|54|1.9|29|0|2.1|.08|Workplace messaging and video meetings
KVLT|Keyvault|TEC|97|0.6|33|0.4|1.7|.1|Payments and identity APIs for developers
SYNA|Synapse AI|TEC|318|2.7|71|0|3.1|.4|Foundation models and AI assistants
DRFT|Driftwood Software|TEC|23|3.1|18|1.2|1.4|.03|Accounting and payroll software for small business
FRGE|Forgeline Semiconductor|SEM|486|2.4|44|0.2|2.8|.32|AI accelerators and data-center GPUs
WAFR|Wafer Peak|SEM|132|1.3|22|1.1|2.2|.12|Contract chip foundry
LITH|Lithic Tools|SEM|744|0.4|35|0.8|2|.18|Lithography and wafer-inspection equipment
MEMX|Memrix|SEM|92|1.1|14|0.6|2.9|.1|DRAM and flash memory
ANLG|Analog Bay|SEM|167|0.5|27|2.1|1.6|.06|Power-management and analog chips
PHOT|Photonix|SEM|58|0.7|48|0|3.4|.22|Optical interconnects for AI clusters
RSCV|RiscVale|SEM|31|0.9|0|0|3.9|.2|Open-architecture CPU designs
SNSR|Sensorium|SEM|74|0.6|31|0.5|2.3|.09|Image sensors for phones and cars
EDGS|EdgeSilicon|SEM|46|1.4|26|0.9|2.6|.11|Microcontrollers for connected devices
PKGT|Packtronic|SEM|112|0.3|19|1.4|2.1|.08|Chip packaging and testing
VIVA|Vivacare Health|HLT|418|0.9|20|1.6|1.2|.07|Health insurance and primary-care clinics
GENO|Genomica Therapeutics|HLT|87|0.4|0|0|3.6|.15|Gene-editing therapies
MEDX|Medexa Pharma|HLT|152|2.5|16|2.9|1.1|.05|Branded pharmaceuticals
CRDL|Cardial Devices|HLT|96|1.2|28|1.3|1.4|.08|Heart valves and cardiac monitors
NEUR|Neurolume|HLT|44|0.3|0|0|4.1|.1|Brain-computer interfaces
PILL|Pillar Pharmacy|HLT|28|1.1|9|4.2|1.8|-.04|Retail pharmacy chain
ONCO|Oncopath Bio|HLT|213|0.6|37|0|2.7|.14|Targeted cancer treatments
SCAN|Scanwell Imaging|HLT|133|0.5|30|0.7|1.5|.09|MRI and diagnostic imaging
VAXN|Vaxen Labs|HLT|61|0.9|12|1.1|2.4|.02|Vaccines and immunology
DOCO|DocOnline|HLT|19|0.8|0|0|3.3|.06|Telehealth appointments
IRNB|Ironbridge Bank|FIN|198|2.9|12|2.4|1.3|.08|Consumer and commercial banking
CSTL|Castlerock Capital|FIN|612|0.6|18|1.9|1.5|.1|Asset management and index funds
PAYR|Payrail|FIN|74|1.7|24|0.6|2|.12|Card network and digital wallets
LEDG|Ledgerline Exchange|FIN|121|0.4|30|0.9|2.2|.14|Stock and options exchange operator
SAFE|Safeharbor Insurance|FIN|156|0.8|14|2.6|1.1|.06|Property and casualty insurance
CRDA|Creda Lending|FIN|33|0.7|8|3.8|2.4|.03|Personal loans and credit cards
VLTX|Vaultix Digital|FIN|211|0.25|55|0|4.8|.3|Digital-asset exchange and custody
MRTG|Hearthstone Mortgage|FIN|41|0.5|10|4.5|1.9|.01|Home loans
QUIL|Quillstone Brokerage|FIN|88|0.9|21|1.2|1.8|.11|Commission-free brokerage app
NWRE|Northwind Re|FIN|268|0.3|11|1.8|1|.07|Reinsurance
PTRL|Petralon Energy|ENR|112|4|11|3.6|1.7|.02|Integrated oil and gas
SOLR|Solaris Grid|ENR|67|1.4|34|0.4|3|.16|Solar panels and home batteries
WNDY|Windara Power|ENR|38|1.1|22|2|2.4|.08|Offshore wind farms
FUSN|Fusionworks|ENR|14|0.6|0|0|5.2|.25|Experimental fusion reactors
DRIL|Deepcore Drilling|ENR|49|0.8|9|3.1|2.6|-.03|Offshore drilling rigs
LTHM|Lithmine|ENR|72|0.4|17|0.8|3.3|.09|Lithium mining and refining
HYDR|Hydrova|ENR|22|0.9|0|0|3.9|.12|Green-hydrogen fuel cells
PIPE|Pipewell Midstream|ENR|44|2.1|13|6.1|1.2|.03|Natural-gas pipelines
URAN|Uranox|ENR|58|0.5|40|0.3|3.1|.15|Uranium mining and nuclear fuel
REFN|Refinex|ENR|131|0.6|8|2.8|2|0|Oil refining
BREW|Brewhaven Coffee|CON|94|1.1|27|2.2|1.5|.06|Coffeehouse chain
KART|Kartwell|CON|182|3|49|0|2.1|.15|Online marketplace and same-day delivery
STCH|Stitchlane Apparel|CON|63|0.7|21|1.5|1.9|.04|Athletic wear and sneakers
PLAY|Playforge Games|CON|128|0.8|33|0.5|2.6|.12|Console and mobile video games
MUNC|Munchbox Foods|CON|41|0.9|19|2.8|1.4|.03|Packaged snacks and drinks
RIDE|Ridewell Motors|CON|236|3.2|62|0|3.4|.2|Electric cars and robotaxis
GRCR|Greencart Grocers|CON|58|1|17|2.4|1|.05|Supermarket chain
LUXE|Maison Luxor|CON|702|0.5|26|1.6|1.6|.08|Luxury handbags and watches
STAY|Staylight Hotels|CON|149|0.4|24|1.1|1.8|.07|Hotels and resorts
HOMY|Homey Goods|CON|37|1.3|15|3|1.6|.01|Home-furnishings retailer
AERO|Aeronyx Aerospace|IND|254|0.7|31|1.2|1.7|.1|Commercial jets and jet engines
RAIL|Steelrail Freight|IND|211|0.6|19|2.3|1.2|.06|Freight railroad
ROBO|Robotek|IND|89|0.9|38|0.3|2.5|.16|Factory robots and automation
CRNE|Cranewell|IND|147|0.5|18|1.7|1.5|.05|Construction equipment
SHIP|Bluewave Shipping|IND|36|1|7|5.4|2.4|0|Container shipping
DRON|Skylift Drones|IND|27|0.4|0|0|3.7|.18|Delivery and inspection drones
HVAC|Coolstream|IND|118|0.4|25|1|1.4|.08|Heating and cooling systems
AGIS|Aegis Dynamics|IND|384|0.3|21|1.8|1.2|.07|Defense and aerospace systems
PRCL|Parcelpoint|IND|104|0.8|16|2.9|1.5|.03|Package delivery
TOOL|Toolsmith Co|IND|76|0.6|20|1.6|1.3|.05|Power tools and hardware
STRM|Streamly|COM|452|0.45|42|0|2.2|.15|Video-streaming service
CHRP|Chirpnet|COM|48|1.7|0|0|3|.05|Social-media app
TELX|Telexa|COM|39|4.1|9|6.4|0.9|.01|Wireless and broadband carrier
BEAT|Beatbox Music|COM|66|0.7|51|0|2.5|.12|Music streaming
ADVR|Adverra|COM|157|1.8|23|0.6|1.7|.1|Search engine and online ads
TOWR|Towerline|COM|192|0.5|30|3.2|1.1|.04|Cell towers
PRSS|Pressline Media|COM|18|0.6|12|4|1.8|-.05|Newspapers and podcasts
CNVS|Canvasly|COM|72|0.9|0|0|3.1|.13|Short-video creator platform
SATL|Skylink Satellite|COM|33|1.2|0|0|3.5|.18|Satellite internet
ARCD|Arcadia Esports|COM|12|0.3|0|0|4.4|.08|Esports teams and tournaments
HAVN|Havenstone REIT|REI|84|0.9|32|4.1|1.2|.03|Apartment buildings
DVLT|Datavault REIT|REI|139|0.4|61|2.6|1.6|.1|Data-center properties
MALL|Marketplace Malls|REI|24|0.8|19|6.8|2.1|-.06|Shopping centers
LKBX|Lockbox Storage|REI|171|0.3|28|3.6|1.1|.05|Self-storage units
WARE|Wareport Logistics|REI|118|0.9|37|3|1.4|.06|Warehouses near big cities
OFFC|Skyline Offices|REI|31|0.6|0|5.9|2.2|-.08|Downtown office towers
CRWL|Carewell Properties|REI|63|0.7|41|4.4|1.3|.04|Senior-living facilities
LAND|Prairie Land|REI|47|0.2|22|2.1|1|.04|Farmland and timber
RSRT|Resortia REIT|REI|19|0.5|26|5.2|2|.02|Hotel properties
BLDR|Buildright Homes|REI|152|0.3|11|0.8|2|.06|Homebuilder
AURM|Aurum Mining|MAT|61|0.9|24|1.8|2.1|.09|Gold and silver mines
STEL|Ironclad Steel|MAT|128|0.5|13|1.4|2.2|.03|Steel mills
CHEM|Chemora|MAT|79|0.7|18|2.7|1.5|.04|Industrial chemicals
COPR|Copperhead Metals|MAT|44|1.6|16|1.9|2.4|.08|Copper mining
PAPR|Papermill Pack|MAT|39|0.5|15|3.9|1.3|.01|Cardboard and packaging
GLAS|Clearpane Glass|MAT|57|0.3|20|2.2|1.7|.04|Glass for buildings and phones
FERT|Greenfield Agri|MAT|66|0.4|12|3.1|1.9|.02|Fertilizer and crop nutrients
RARE|Rarecore Elements|MAT|29|0.3|0|0|3.8|.14|Rare-earth magnets
CEMT|Bedrock Cement|MAT|98|0.3|17|1.6|1.4|.05|Cement and aggregates
PLST|Polymerix|MAT|52|0.4|21|2.3|1.6|.03|Recycled plastics
VOLT|Voltaire Electric|UTL|74|1.9|19|3.4|0.9|.04|Electric utility
AQUA|Aqualine Water|UTL|132|0.3|27|2.1|0.8|.05|Water utility
GASX|Hearthgas|UTL|46|0.6|16|4|0.9|.02|Natural-gas utility
GRID|Gridmark|UTL|88|0.8|22|2.9|1|.05|Power-transmission lines
NUKE|Atomica Power|UTL|104|0.4|25|2.4|1.4|.08|Nuclear power plants
SUNU|Sunvale Utilities|UTL|59|0.7|20|3.6|1|.04|Solar-heavy electric utility
HEAT|Thermacore|UTL|37|0.3|18|4.3|1.1|.03|District heating networks
WSTE|Cleanloop Waste|UTL|166|0.4|31|1.3|1|.07|Trash collection and recycling
BATT|Gridcell Storage|UTL|24|0.5|0|0|3.2|.12|Grid-scale batteries
PWRH|Powerhouse Holdings|UTL|69|1.1|17|3.8|0.9|.03|Multi-state utility holding company`;

/* ---------- deterministic market engine ---------- */
function h32(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
function rnd(seed,i){let x=(seed^Math.imul(i|0,0x9E3779B1))>>>0;x^=x>>>16;x=Math.imul(x,0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);x^=x>>>16;return (x>>>0)/4294967296}
function noise(seed,x){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return (rnd(seed,i)*(1-u)+rnd(seed,i+1)*u)*2-1}
const SC=[15,60,600,3600,14400,86400,604800,2592000,7776000];
function logp(st,t){
  let s=0;const v=st.vol/100*1.55,n=st.custom?7:SC.length;
  for(let k=0;k<n;k++){const sc=SC[k];s+=noise(st.seed+k*7919,t/sc+k*.37)*v*Math.sqrt(sc/86400)}
  if(!st.custom)s+=st.mu*(t-T0)/31536000;
  return s;
}
function adjAt(st,t){const ev=st.ev||[];let a=0;for(let i=0;i<ev.length;i++){if(ev[i][0]<=t)a=ev[i][1];else break}return a}
function price(st,t){
  if(t===undefined)t=now();
  if(st.custom){t=Math.max(t,st.created);return st.base*Math.exp(logp(st,t)-st.lp0+adjAt(st,t))}
  return st.base*Math.exp(logp(st,t));
}
const now=()=>Date.now()/1000;
const r2=n=>Math.round(n*100)/100;

const SEEDED={};
RAW.split("\n").forEach(line=>{
  const [sym,name,sec,base,sh,pe,div,vol,mu,blurb]=line.split("|");
  SEEDED[sym]={sym,name,sec,base:+base,sh:+sh,pe:+pe,div:+div,vol:+vol,mu:+mu,blurb,seed:h32(sym),custom:false};
});
const SEEDED_LIST=Object.values(SEEDED);
let IDX_DIV=SEEDED_LIST.reduce((a,s)=>a+price(s,T0)*s.sh,0)/10000;
function indexAt(t,list){list=list||SEEDED_LIST;let a=0;for(const s of list)a+=price(s,t)*s.sh;return a/IDX_DIV}

function toCustom(d){
  const tech=d.tech||null;
  const rating=tech?tech.cores*1.25+tech.cooling*.85+tech.power*1.05:0;
  const st={sym:d.sym,name:d.name,sec:d.sec||"TEC",base:+d.base,created:+d.created,owner:d.owner,desc:d.desc||"",tech,
    ev:Array.isArray(d.ev)?d.ev:[],sh:FLOAT/1e9,pe:0,div:0,custom:true,seed:h32("c:"+d.sym),
    vol:3.6*(1-Math.min(.35,rating*.012)),rating};
  st.lp0=logp(st,st.created);return st;
}

/* ---------- state ---------- */
const S={mode:"connecting",uid:null,db:null,user:null,me:null,players:{},customs:{},battles:{},
  view:"dashboard",sel:"FRGE",range:"1D",dashRange:"1D",pRange:"1M",side:"buy",qmode:"shares",
  filter:"ALL",q:"",sort:["cap",-1],watchOnly:false,Q:{},spark:{},sparkAt:0};
const ALL=()=>Object.assign({},SEEDED,S.customs);
const getSt=sym=>SEEDED[sym]||S.customs[sym];

function computeQuotes(){
  const t=now(),Q={};
  for(const st of Object.values(ALL())){
    const p=price(st,t),prev=price(st,t-86400);
    let hi=-1/0,lo=1/0;for(let i=0;i<=48;i++){const v=price(st,t-i*1800);if(v>hi)hi=v;if(v<lo)lo=v}
    hi=Math.max(hi,p);lo=Math.min(lo,p);
    const ch=p/prev-1;const day=Math.floor(t/86400);
    let vol;
    if(st.custom){vol=0;const ev=st.ev;for(let i=0;i<ev.length;i++)if(ev[i][0]>t-86400&&ev[i][2])vol+=ev[i][2]}
    else vol=st.sh*1e9*.0045*(.6+rnd(st.seed,day)*.8)*(1+Math.abs(ch)*18)*Math.min(1,((t%86400)/86400)+.15);
    Q[st.sym]={p,prev,ch,hi,lo,open:prev,vol,cap:p*st.sh*1e9};
  }
  S.Q=Q;
  if(t-S.sparkAt>60||Object.keys(S.spark).length!==Object.keys(Q).length){
    S.sparkAt=t;
    for(const st of Object.values(ALL())){const pts=[];for(let i=24;i>=0;i--)pts.push(price(st,t-i*3600));S.spark[st.sym]=pts}
  }
}

/* ---------- formatting ---------- */
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=(n,d=2)=>(n<0?"-$":"$")+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const sgnMoney=n=>(n>=0?"+":"")+money(n);
const pct=(n,d=2)=>(n>=0?"+":"")+(n*100).toFixed(d)+"%";
const cls=n=>n>=0?"up":"down";
function big(n){const a=Math.abs(n);if(a>=1e12)return (n/1e12).toFixed(2)+"T";if(a>=1e9)return (n/1e9).toFixed(2)+"B";if(a>=1e6)return (n/1e6).toFixed(2)+"M";if(a>=1e3)return (n/1e3).toFixed(1)+"K";return n.toFixed(0)}
const qty=n=>(+n).toLocaleString("en-US",{maximumFractionDigits:3});
function ago(t){const d=now()-t;if(d<60)return "now";if(d<3600)return Math.floor(d/60)+"m ago";if(d<86400)return Math.floor(d/3600)+"h ago";return Math.floor(d/86400)+"d ago"}
function logoTile(st){const c=st.custom?"#0fa874":SECT[st.sec][1];return `<span class="logo" style="background:${c}">${esc(st.sym.slice(0,4))}</span>`}
function sparkSvg(pts,w=88,h=26){
  if(!pts||!pts.length)return "";let mn=Math.min(...pts),mx=Math.max(...pts);if(mx-mn<1e-9){mx+=1;mn-=1}
  const d=pts.map((v,i)=>(i?"L":"M")+(i/(pts.length-1)*w).toFixed(1)+" "+(h-2-(v-mn)/(mx-mn)*(h-4)).toFixed(1)).join("");
  const c=pts[pts.length-1]>=pts[0]?"var(--up)":"var(--down)";
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="${c}" stroke-width="1.6"/></svg>`;
}
const $=id=>document.getElementById(id);
let toastT;function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3200)}
function handleOf(uid){if(uid==="solo")return S.me?S.me.handle:"You";const p=S.players[uid];return p&&p.handle?p.handle:"Trader"}

/* ---------- player helpers ---------- */
function newPlayer(handle){return {handle,cash:START_CASH,h:{},tr:[],w:["FRGE","SYNA","RIDE"],joined:now()}}
function netWorth(p,t){let v=p.cash;for(const [s,x] of Object.entries(p.h||{})){const st=getSt(s);if(st)v+=x[0]*(t===undefined?(S.Q[s]?S.Q[s].p:price(st)):price(st,t))}return v}
function valueHistory(p,from,to,n){
  const tr=(p.tr||[]).slice().sort((a,b)=>b.t-a.t);
  let cash=p.cash;const h={};for(const [s,x] of Object.entries(p.h||{}))h[s]=x[0];
  const out=[];let j=0;
  for(let i=n;i>=0;i--){
    const t=from+(to-from)*i/n;
    while(j<tr.length&&tr[j].t>t){const e=tr[j];cash-=e.a;if(e.k==="b")h[e.s]=(h[e.s]||0)-e.q;else if(e.k==="s")h[e.s]=(h[e.s]||0)+e.q;j++}
    let v=cash;for(const s in h){if(h[s]>1e-9){const st=getSt(s);if(st)v+=h[s]*price(st,t)}}
    if(p.joined&&t<p.joined)v=START_CASH;
    out.push([t,v]);
  }
  return out.reverse();
}

/* ---------- persistence ---------- */
const LS="stockforge-solo-v2";
function loadSolo(){try{const d=JSON.parse(localStorage.getItem(LS)||"null");return d}catch(e){return null}}
function saveSolo(){try{localStorage.setItem(LS,JSON.stringify({me:S.me,customs:Object.fromEntries(Object.entries(S.customs).map(([k,v])=>[k,rawCustom(v)])),battles:{}}))}catch(e){}}
function rawCustom(st){return {sym:st.sym,name:st.name,sec:st.sec,base:st.base,created:st.created,owner:st.owner,desc:st.desc,tech:st.tech,ev:st.ev}}
let wq=Promise.resolve();
function saveMe(){
  if(S.mode!=="online"){saveSolo();return}
  const data=JSON.parse(JSON.stringify(S.me));
  wq=wq.then(()=>S.db.doc("players/"+S.uid).set(data)).catch(e=>toast("Couldn't save your account: "+(e.message||e.code)));
}
function saveStock(st){
  if(S.mode!=="online"){saveSolo();return Promise.resolve()}
  const data=rawCustom(st);
  return S.db.doc("stocks/"+st.sym).set(data).catch(e=>toast("Couldn't update "+st.sym+": "+(e.message||e.code)));
}
function pushEv(st,delta,shares){
  const ev=st.ev.slice();const last=ev.length?ev[ev.length-1][1]:0;
  ev.push([Math.round(now()*1000)/1000,last+delta,shares||0]);
  while(ev.length>300)ev.shift();
  st.ev=ev;
}

/* ---------- actions ---------- */
function canTrade(){return !!S.me}
async function trade(sym,side,q){
  const st=getSt(sym);if(!st||!S.me)return "Join the market first.";
  if(!(q>0)||q>1e7)return "Enter a valid number of shares.";
  q=Math.round(q*1000)/1000;if(q<=0)return "Enter at least 0.001 shares.";
  let custom=null;
  if(st.custom&&S.mode==="online"){
    try{const snap=await S.db.doc("stocks/"+sym).get();if(snap.exists){custom=toCustom(snap.data());S.customs[sym]=custom}}catch(e){}
  }
  const s2=getSt(sym);
  let p=price(s2);
  if(s2.custom){const x=q/FLOAT;p=side==="buy"?p*(Math.exp(x)-1)/x:p*(1-Math.exp(-x))/x}
  p=r2(p);const total=r2(p*q);
  const me=S.me;const cur=me.h[sym]||[0,0];
  if(side==="buy"){
    if(me.cash+1e-6<total)return `That costs ${money(total)} but you have ${money(me.cash)} in cash.`;
    me.cash=r2(me.cash-total);me.h[sym]=[r2q(cur[0]+q),(cur[0]*cur[1]+total)/(cur[0]+q)];
  }else{
    if(cur[0]+1e-9<q)return `You own ${qty(cur[0])} ${sym}, so you can't sell ${qty(q)}.`;
    me.cash=r2(me.cash+total);const left=r2q(cur[0]-q);
    if(left<1e-6)delete me.h[sym];else me.h[sym]=[left,cur[1]];
  }
  me.tr.unshift({t:now(),s:sym,k:side==="buy"?"b":"s",q,p,a:side==="buy"?-total:total});
  if(me.tr.length>MAX_TR)me.tr.length=MAX_TR;
  if(s2.custom){pushEv(s2,(side==="buy"?1:-1)*q/FLOAT,q);await saveStock(s2)}
  saveMe();refresh();
  toast(side==="buy"?`Cha-ching! Bought ${qty(q)} ${sym} at ${money(p)}`:`Cashed out ${qty(q)} ${sym} at ${money(p)}`);
  return null;
}
const r2q=n=>Math.round(n*1000)/1000;

async function launchStock(f){
  const sym=f.sym.trim().toUpperCase(),name=f.name.trim(),base=+f.price,desc=f.desc.trim().slice(0,200);
  if(!S.me)return "Join the market first.";
  if(!/^[A-Z][A-Z0-9]{1,5}$/.test(sym))return "Ticker must be 2–6 letters or numbers and start with a letter.";
  if(name.length<3||name.length>32)return "Company name must be 3–32 characters.";
  if(!(base>=1&&base<=1000))return "Starting price must be between $1 and $1,000.";
  if(SEEDED[sym]||S.customs[sym])return `${sym} is already listed. Pick another ticker.`;
  if(S.me.cash<LIST_FEE)return `The listing fee is ${money(LIST_FEE)}.`;
  const d={sym,name,sec:f.sec,base,created:now(),owner:S.uid||"solo",desc,tech:f.type==="tech"?{cores:1,cooling:1,power:1}:null,ev:[]};
  if(S.mode==="online"){
    try{const ex=await S.db.doc("stocks/"+sym).get();if(ex.exists)return `${sym} was just taken by another player.`;
      await S.db.doc("stocks/"+sym).set(d)}catch(e){return "Couldn't list the stock: "+(e.message||e.code)}
  }
  S.customs[sym]=toCustom(d);
  S.me.cash=r2(S.me.cash-LIST_FEE);
  S.me.tr.unshift({t:now(),s:sym,k:"f",q:0,p:0,a:-LIST_FEE,n:"Listing fee"});
  saveMe();computeQuotes();
  return null;
}
async function upgrade(sym,type){
  const st=getSt(sym);if(!st||!st.tech||st.owner!==(S.uid||"solo"))return;
  const lvl=st.tech[type];if(lvl>=10){toast("Already at max level.");return}
  const cost=upCost(lvl);if(S.me.cash<cost){toast(`You need ${money(cost)} for this upgrade.`);return}
  if(S.mode==="online"){try{const s=await S.db.doc("stocks/"+sym).get();if(s.exists)S.customs[sym]=toCustom(s.data())}catch(e){}}
  const s2=getSt(sym);s2.tech=Object.assign({},s2.tech,{[type]:s2.tech[type]+1});
  const rating=s2.tech.cores*1.25+s2.tech.cooling*.85+s2.tech.power*1.05;
  pushEv(s2,Math.log(1+.008+rating*.0004),0);
  await saveStock(s2);S.customs[sym]=toCustom(rawCustom(s2));
  S.me.cash=r2(S.me.cash-cost);
  S.me.tr.unshift({t:now(),s:sym,k:"f",q:0,p:0,a:-cost,n:UPG[type][0]+" upgrade"});
  saveMe();refresh();toast(`${UPG[type][0]} upgraded to level ${lvl+1}`);
}
const upCost=l=>Math.round(250*Math.pow(l,1.65)/10)*10;
const UPG={cores:["Processing cores","More compute per chip. Biggest lift to the company's rating."],cooling:["Cooling systems","Runs hardware harder with less downtime. Calms price swings."],power:["Power systems","Cheaper, steadier energy for the data center."]};

/* battles */
async function sendBattle(opp,mine,theirs,dur){
  if(S.mode!=="online")return "Battles need the live multiplayer market.";
  const a=getSt(mine),b=getSt(theirs);
  if(!a||a.owner!==S.uid)return "Pick one of your own community stocks.";
  if(!b||b.owner!==opp)return "Pick one of your opponent's stocks.";
  try{await S.db.collection("battles").add({a:S.uid,b:opp,as:mine,bs:theirs,dur:+dur,status:"pending",created:now()})}
  catch(e){return "Couldn't send the challenge: "+(e.message||e.code)}
  return null;
}
async function respondBattle(id,accept){
  const b=S.battles[id];if(!b||b.b!==S.uid||b.status!=="pending")return;
  const ref=S.db.doc("battles/"+id);
  try{
    if(!accept){await ref.update({status:"declined"});return}
    const t=now();
    await ref.update({status:"active",start:t,end:t+b.dur,ap:price(getSt(b.as),t),bp:price(getSt(b.bs),t)});
    toast("It's on! The clock is ticking.");
  }catch(e){toast("Couldn't update the battle: "+(e.message||e.code))}
}
const settling={};
async function settleBattles(){
  if(S.mode!=="online")return;
  const t=now();
  for(const [id,b] of Object.entries(S.battles)){
    if(b.status!=="active"||t<b.end||settling[id])continue;
    if(b.a!==S.uid&&b.b!==S.uid)continue;
    settling[id]=1;
    try{
      const ref=S.db.doc("battles/"+id);
      const lock=await ref.acquire({holder:S.uid,ttlMs:20000});
      if(!lock.acquired)continue;
      const fresh=(await ref.get()).data();if(!fresh||fresh.status!=="active")continue;
      const A=getSt(fresh.as),B=getSt(fresh.bs);if(!A||!B)continue;
      const ar=price(A,fresh.end)/fresh.ap-1,br=price(B,fresh.end)/fresh.bp-1;
      const win=ar>br?fresh.a:br>ar?fresh.b:"tie";
      await ref.update({status:"done",ar,br,win});
      if(win!=="tie"){
        const W=win===fresh.a?A:B,L=win===fresh.a?B:A;
        for(const [st,d] of [[W,Math.log(1.05)],[L,Math.log(.95)]]){
          try{const s=await S.db.doc("stocks/"+st.sym).get();const cur=s.exists?toCustom(s.data()):st;pushEv(cur,d,0);await saveStock(cur)}catch(e){}
        }
      }
    }catch(e){}finally{setTimeout(()=>delete settling[id],5000)}
  }
}

async function resetAccount(){
  if(!S.me)return;
  const h=S.me.handle;S.me=newPlayer(h);saveMe();refresh();toast("Fresh start! You've got $10,000 again.");
}

/* ---------- charts ---------- */
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()}
function drawChart(wrap,pts,opts={}){
  let cv=wrap.querySelector("canvas");
  if(!cv){cv=document.createElement("canvas");wrap.appendChild(cv);const tip=document.createElement("div");tip.className="tip";tip.hidden=true;wrap.appendChild(tip);
    cv.addEventListener("mousemove",e=>hover(wrap,e));cv.addEventListener("mouseleave",()=>{wrap.querySelector(".tip").hidden=true;wrap._hx=null;paint(wrap)});
    cv.addEventListener("touchmove",e=>{hover(wrap,e.touches[0]);},{passive:true});cv.addEventListener("touchend",()=>{wrap.querySelector(".tip").hidden=true;wrap._hx=null;paint(wrap)})}
  wrap._pts=pts;wrap._opts=opts;paint(wrap);
}
function paint(wrap){
  const cv=wrap.querySelector("canvas"),pts=wrap._pts,o=wrap._opts||{};if(!cv||!pts||pts.length<2)return;
  const dpr=window.devicePixelRatio||1,W=wrap.clientWidth,H=wrap.clientHeight;
  cv.width=W*dpr;cv.height=H*dpr;const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  const padL=8,padR=62,padT=10,padB=22;
  let mn=1/0,mx=-1/0;for(const p of pts){if(p[1]<mn)mn=p[1];if(p[1]>mx)mx=p[1]}
  if(o.base!==undefined){mn=Math.min(mn,o.base);mx=Math.max(mx,o.base)}
  const pad=(mx-mn)*.08||mx*.01||1;mn-=pad;mx+=pad;
  const x=i=>padL+(W-padL-padR)*i/(pts.length-1),y=v=>padT+(H-padT-padB)*(1-(v-mn)/(mx-mn));
  wrap._x=x;wrap._geom={padL,padR,W};
  const up=pts[pts.length-1][1]>=pts[0][1],col=css(up?"--up":"--down"),line=css("--line"),muted=css("--muted");
  c.font="11px "+css("--f-mono");c.fillStyle=muted;c.strokeStyle=line;c.lineWidth=1;
  for(let i=0;i<=4;i++){const v=mn+(mx-mn)*i/4,yy=Math.round(y(v))+.5;c.beginPath();c.moveTo(padL,yy);c.lineTo(W-padR,yy);c.stroke();c.fillText(o.fmt?o.fmt(v):v.toFixed(2),W-padR+6,yy+4)}
  const span=pts[pts.length-1][0]-pts[0][0];
  for(let i=0;i<=4;i++){const idx=Math.round((pts.length-1)*i/4),t=pts[idx][0],d=new Date(t*1000);
    const lab=span<=86400*1.01?d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"}):span<=86400*40?d.toLocaleDateString([], {month:"short",day:"numeric"}):d.toLocaleDateString([], {month:"short",year:"2-digit"});
    const tw=c.measureText(lab).width;let xx=x(idx)-tw/2;xx=Math.max(padL,Math.min(W-padR-tw,xx));c.fillText(lab,xx,H-6)}
  if(o.base!==undefined){c.setLineDash([4,4]);c.strokeStyle=muted;const yy=y(o.base);c.beginPath();c.moveTo(padL,yy);c.lineTo(W-padR,yy);c.stroke();c.setLineDash([])}
  const g=c.createLinearGradient(0,padT,0,H-padB);g.addColorStop(0,col+"44");g.addColorStop(1,col+"00");
  c.beginPath();pts.forEach((p,i)=>i?c.lineTo(x(i),y(p[1])):c.moveTo(x(i),y(p[1])));
  c.lineTo(x(pts.length-1),H-padB);c.lineTo(x(0),H-padB);c.closePath();c.fillStyle=g;c.fill();
  c.beginPath();pts.forEach((p,i)=>i?c.lineTo(x(i),y(p[1])):c.moveTo(x(i),y(p[1])));c.strokeStyle=col;c.lineWidth=2;c.lineJoin="round";c.stroke();
  const lx=x(pts.length-1),ly=y(pts[pts.length-1][1]);c.fillStyle=col;c.beginPath();c.arc(lx,ly,3.5,0,7);c.fill();
  if(wrap._hx!=null){const i=wrap._hx;c.strokeStyle=muted;c.setLineDash([3,3]);c.beginPath();c.moveTo(x(i),padT);c.lineTo(x(i),H-padB);c.stroke();c.setLineDash([]);
    c.fillStyle=col;c.beginPath();c.arc(x(i),y(pts[i][1]),4,0,7);c.fill()}
}
function hover(wrap,e){
  const cv=wrap.querySelector("canvas"),r=cv.getBoundingClientRect(),pts=wrap._pts;if(!pts)return;
  const {padL,padR,W}=wrap._geom;let i=Math.round((e.clientX-r.left-padL)/(W-padL-padR)*(pts.length-1));i=Math.max(0,Math.min(pts.length-1,i));
  wrap._hx=i;paint(wrap);const tip=wrap.querySelector(".tip");const p=pts[i],d=new Date(p[0]*1000);
  const f=wrap._opts.fmt||(v=>money(v));
  tip.textContent=f(p[1])+"  ·  "+d.toLocaleString([], {month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
  tip.hidden=false;tip.style.left=Math.max(80,Math.min(W-80,wrap._x(i)))+"px";tip.style.top="18px";
}
const RANGES={"1H":[3600,120],"1D":[86400,144],"1W":[604800,168],"1M":[2592000,180],"3M":[7776000,180],"1Y":[31536000,220]};
function series(fn,range,minT){const [span,n]=RANGES[range];const t1=now();let t0=t1-span;if(minT&&t0<minT)t0=minT;const out=[];for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;out.push([t,fn(t)])}return out}
function rangeBtns(cur,attr){return `<div class="ranges" role="group" aria-label="Chart range">${Object.keys(RANGES).map(r=>`<button data-${attr}="${r}" aria-pressed="${r===cur}">${r}</button>`).join("")}</div>`}

/* ---------- news ---------- */
const NEWS_UP=["{n} jumps as analysts lift price targets","{n} rallies after strong quarterly results","Buyers pile into {n} on upbeat guidance","{n} climbs after landing a major contract","{n} gains as sector momentum builds"];
const NEWS_DN=["{n} slides after a cautious outlook","{n} falls as a key customer delays orders","Sellers hit {n} after an analyst downgrade","{n} drops on rising cost concerns","{n} under pressure as rivals cut prices"];
const NEWS_FLAT=["{n} trades sideways ahead of its investor day","{n} holds steady as volume thins out","{n} announces a new board member","Options traders eye {n} into next week"];
function stockNews(st,count=5){
  const out=[];const t=now();
  for(let d=0;d<count;d++){
    const t1=t-d*86400*.9-3600*(rnd(st.seed,d)*6),t0=t1-86400;
    if(st.custom&&t0<st.created)break;
    const ch=price(st,t1)/price(st,t0)-1;
    const pool=ch>.012?NEWS_UP:ch<-.012?NEWS_DN:NEWS_FLAT;
    const s=pool[Math.floor(rnd(st.seed+d,Math.floor(t1/86400))*pool.length)];
    out.push({t:t1,txt:s.replace("{n}",st.name),ch,sym:st.sym});
  }
  return out;
}

/* ---------- views ---------- */
const TABS=[["dashboard","Dashboard"],["markets","Markets"],["heatmap","Heatmap"],["stock","Trade"],["portfolio","Portfolio"],["launch","Launch a stock"],["battles","Battles"],["leaders","Leaderboard"]];
function renderTabs(){
  const pending=Object.values(S.battles).some(b=>b.status==="pending"&&b.b===S.uid);
  $("tabs").innerHTML=TABS.map(([k,l])=>`<button class="tab" data-go="${k}" aria-current="${S.view===k?"page":"false"}">${l}${k==="battles"&&pending?'<span class="dot" aria-label="Challenge waiting"></span>':""}</button>`).join("");
}
function go(v,sym){
  if(sym)S.sel=sym;
  if(!V[v])v="dashboard";
  S.view=v;
  const h=v==="stock"?"s-"+S.sel:v;
  if(location.hash.slice(1)!==h)history.replaceState(null,"","#"+h);
  renderTabs();$("main").innerHTML=V[v].html();V[v].after&&V[v].after();V[v].tick();
  window.scrollTo({top:0});
}
function fromHash(){
  const h=location.hash.slice(1);
  if(h.startsWith("s-")){const s=h.slice(2).toUpperCase();if(getSt(s)||!S.customsLoaded){S.sel=s;return "stock"}}
  return V[h]?h:"dashboard";
}
function refresh(){computeQuotes();header();renderTabs();V[S.view].tick()}

function header(){
  const t=now(),iv=indexAt(t),ip=indexAt(t-86400),ch=iv/ip-1;
  $("h-idx").innerHTML=`${iv.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})} <span class="${ch>=0?"up":"down"}" style="color:${ch>=0?"#20d99a":"#ff647c"}">${pct(ch)}</span>`;
  const m=$("mode");m.className="pill "+(S.mode==="online"?"live":S.mode==="solo"?"solo":"");
  m.querySelector("span").textContent=S.mode==="online"?"Live multiplayer":S.mode==="solo"?"Solo mode":"Connecting";
  if(S.me){$("h-name").textContent=S.me.handle;$("h-nw").textContent=money(netWorth(S.me))}
  else{$("h-name").textContent="Not trading yet";$("h-nw").textContent="—"}
  const list=Object.values(ALL()).sort((a,b)=>(S.Q[b.sym]?S.Q[b.sym].cap:0)-(S.Q[a.sym]?S.Q[a.sym].cap:0)).slice(0,40);
  const html=list.map(st=>{const q=S.Q[st.sym];return `<span data-sym="${esc(st.sym)}"><b>${esc(st.sym)}</b>${q.p.toFixed(2)} <span class="${cls(q.ch)}">${q.ch>=0?"▲":"▼"}${Math.abs(q.ch*100).toFixed(2)}%</span></span>`}).join("");
  $("tape").innerHTML=html+html;
}

function joinCard(){
  if(S.me)return "";
  if(S.mode==="connecting")return `<div class="banner">Warming up the money printer…</div>`;
  return `<div class="banner">You're just window shopping right now. <button class="btn sm" data-act="join">Grab your free $10,000</button></div>`;
}

const V={};
/* dashboard */
V.dashboard={
  html:()=>`${joinCard()}
  <div class="grid g-4" id="d-stats"></div>
  <div class="grid g-main" style="margin-top:16px">
    <div class="stack">
      <section class="panel"><div class="ph"><div><div class="eyebrow">SF100 · all 110 listed blue chips</div><h2 id="d-idx">Market index</h2></div>${rangeBtns(S.dashRange,"drange")}</div><div class="chart" id="d-chart"></div></section>
      <div class="grid g-3">
        <section class="panel"><div class="ph"><h3>Top gainers</h3><span class="eyebrow">24h</span></div><div class="list" id="d-gain"></div></section>
        <section class="panel"><div class="ph"><h3>Top losers</h3><span class="eyebrow">24h</span></div><div class="list" id="d-lose"></div></section>
        <section class="panel"><div class="ph"><h3>Most active</h3><span class="eyebrow">volume</span></div><div class="list" id="d-act"></div></section>
      </div>
      <section class="panel"><div class="ph"><h2>Your positions</h2><button class="btn ghost sm" data-go="portfolio">Open portfolio</button></div><div id="d-hold"></div></section>
    </div>
    <div class="stack">
      <section class="panel"><div class="ph"><h2>Sectors</h2><span class="eyebrow">24h change</span></div><div id="d-sec"></div></section>
      <section class="panel"><div class="ph"><h2>Watchlist</h2></div><div class="list" id="d-watch"></div></section>
      <section class="panel news"><div class="ph"><h2>Market news</h2></div><div class="list" id="d-news"></div></section>
      <section class="panel"><div class="ph"><h2>Trading floor</h2><span class="eyebrow">${S.mode==="online"?"all players":"your trades"}</span></div><div class="list" id="d-feed"></div></section>
    </div>
  </div>`,
  tick(){
    const me=S.me,t=now();
    if(me){
      const nw=netWorth(me);let inv=0,cost=0;for(const [s,x] of Object.entries(me.h)){if(!S.Q[s])continue;inv+=x[0]*S.Q[s].p;cost+=x[0]*x[1]}
      const d1=valueHistory(me,t-86400,t,1)[0][1];
      $("d-stats").innerHTML=[["Net worth",money(nw),`<span class="${cls(nw-START_CASH)}">${sgnMoney(nw-START_CASH)} all time</span>`],
        ["Cash",money(me.cash),`<span class="muted">Buying power</span>`],["Invested",money(inv),`<span class="muted">${Object.keys(me.h).length} positions</span>`],
        ["Today",sgnMoney(nw-d1),`<span class="${cls(nw-d1)}">${pct(nw/d1-1)} in 24h</span>`]]
        .map(([l,v,s])=>`<div class="panel stat"><div class="eyebrow">${l}</div><div class="v">${v}</div><div class="s">${s}</div></div>`).join("");
    }else $("d-stats").innerHTML="";
    const iv=indexAt(t),pts=series(x=>indexAt(x),S.dashRange);
    $("d-idx").innerHTML=`${iv.toFixed(2)} <span class="${cls(iv/pts[0][1]-1)}" style="font-size:15px">${pct(iv/pts[0][1]-1)}</span>`;
    drawChart($("d-chart"),pts,{fmt:v=>v.toFixed(0),base:pts[0][1]});
    const all=Object.values(ALL()).map(s=>({st:s,q:S.Q[s.sym]}));
    const li=(o,extra)=>`<div class="li click" data-sym="${esc(o.st.sym)}">${logoTile(o.st)}<div class="grow"><b>${esc(o.st.sym)}</b><small>${esc(o.st.name)}</small></div><div style="text-align:right"><div class="num">${money(o.q.p)}</div>${extra||`<small class="num ${cls(o.q.ch)}">${pct(o.q.ch)}</small>`}</div></div>`;
    const by=(f)=>all.slice().sort(f).slice(0,5);
    $("d-gain").innerHTML=by((a,b)=>b.q.ch-a.q.ch).map(o=>li(o)).join("");
    $("d-lose").innerHTML=by((a,b)=>a.q.ch-b.q.ch).map(o=>li(o)).join("");
    $("d-act").innerHTML=by((a,b)=>b.q.vol*b.q.p-a.q.vol*a.q.p).map(o=>li(o,`<small class="num muted">${big(o.q.vol)} sh</small>`)).join("");
    // sectors
    const secs=Object.keys(SECT).map(k=>{const l=SEEDED_LIST.filter(s=>s.sec===k);let a=0,b=0;for(const s of l){a+=S.Q[s.sym].p*s.sh;b+=S.Q[s.sym].prev*s.sh}return [k,a/b-1]}).sort((a,b)=>b[1]-a[1]);
    const mx=Math.max(.005,...secs.map(s=>Math.abs(s[1])));
    $("d-sec").innerHTML=secs.map(([k,c])=>{const w=Math.abs(c)/mx*50;return `<div class="secbar"><span>${SECT[k][0]}</span><span class="track"><i style="left:${c>=0?50:50-w}%;width:${w}%;background:var(${c>=0?"--up":"--down"})"></i></span><span class="num ${cls(c)}" style="text-align:right">${pct(c)}</span></div>`}).join("");
    const w=(me?me.w:["FRGE","SYNA","RIDE"]).filter(getSt);
    $("d-watch").innerHTML=w.length?w.map(s=>{const st=getSt(s),q=S.Q[s];return `<div class="li click" data-sym="${esc(s)}">${logoTile(st)}<div class="grow"><b>${esc(s)}</b><small>${esc(st.name)}</small></div>${sparkSvg(S.spark[s],64,22)}<div style="text-align:right;min-width:80px"><div class="num">${money(q.p)}</div><small class="num ${cls(q.ch)}">${pct(q.ch)}</small></div></div>`}).join(""):`<div class="empty">Star stocks in Markets to watch them here.</div>`;
    const movers=all.slice().sort((a,b)=>Math.abs(b.q.ch)-Math.abs(a.q.ch)).slice(0,4).flatMap(o=>stockNews(o.st,1));
    const extra=SEEDED_LIST.filter((s,i)=>rnd(Math.floor(t/7200),i)<.03).slice(0,3).flatMap(s=>stockNews(s,2).slice(1));
    $("d-news").innerHTML=movers.concat(extra).sort((a,b)=>b.t-a.t).slice(0,7).map(n=>`<div class="li click" data-sym="${esc(n.sym)}"><time>${ago(n.t)}</time><div class="grow" style="font-size:13.5px">${esc(n.txt)} <span class="num ${cls(n.ch)}">${pct(n.ch,1)}</span></div></div>`).join("");
    $("d-feed").innerHTML=feedHtml(8);
    $("d-hold").innerHTML=holdTable(5);
  }
};
function feedHtml(n){
  const rows=[];
  const src=S.mode==="online"?Object.entries(S.players):S.me?[["me",S.me]]:[];
  for(const [uid,p] of src)for(const e of (p.tr||[]).slice(0,20))if(e.k!=="f")rows.push({...e,who:p.handle});
  rows.sort((a,b)=>b.t-a.t);
  if(!rows.length)return `<div class="empty">Dead quiet in here. Make the first trade.</div>`;
  return rows.slice(0,n).map(e=>`<div class="li click" data-sym="${esc(e.s)}"><span class="tag ${e.k==="b"?"":""}" style="color:var(${e.k==="b"?"--up":"--down"})">${e.k==="b"?"BUY":"SELL"}</span><div class="grow"><b>${esc(e.s)}</b><small>${esc(e.who)} · ${qty(e.q)} sh @ ${money(e.p)}</small></div><small class="muted num">${ago(e.t)}</small></div>`).join("");
}
function holdTable(limit){
  const me=S.me;if(!me)return `<div class="empty">Join the market to start building a portfolio.</div>`;
  const rows=Object.entries(me.h).filter(([s])=>getSt(s)&&S.Q[s]).map(([s,x])=>{const q=S.Q[s];return {s,st:getSt(s),q:x[0],avg:x[1],p:q.p,v:x[0]*q.p,pl:(q.p-x[1])*x[0],ch:q.ch}}).sort((a,b)=>b.v-a.v);
  if(!rows.length)return `<div class="empty">Nothing here yet. Go find a stock you like the look of in Markets.</div>`;
  const tot=rows.reduce((a,r)=>a+r.v,0);
  return `<div class="tw"><table><thead><tr><th class="l">Stock</th><th>Shares</th><th>Avg cost</th><th>Price</th><th>Today</th><th>Value</th><th>P/L</th><th class="l">Weight</th></tr></thead><tbody>${
    rows.slice(0,limit||999).map(r=>`<tr class="row" data-sym="${esc(r.s)}"><td class="l"><div class="tk">${logoTile(r.st)}<span><b>${esc(r.s)}</b><small>${esc(r.st.name)}</small></span></div></td><td>${qty(r.q)}</td><td>${money(r.avg)}</td><td>${money(r.p)}</td><td class="${cls(r.ch)}">${pct(r.ch)}</td><td>${money(r.v)}</td><td class="${cls(r.pl)}">${sgnMoney(r.pl)}<br><small>${pct(r.p/r.avg-1)}</small></td><td class="l"><div class="alloc"><i style="width:${(r.v/tot*100).toFixed(1)}%"></i></div><small class="muted">${(r.v/tot*100).toFixed(1)}%</small></td></tr>`).join("")
  }</tbody></table></div>`;
}

/* markets */
V.markets={
  html:()=>`${joinCard()}<div class="ph"><div><div class="eyebrow">Forge Exchange · ${Object.keys(ALL()).length} listed</div><h1>Markets</h1></div>
    <input class="in" id="m-q" type="search" placeholder="Search ticker or company" value="${esc(S.q)}" style="max-width:300px" aria-label="Search stocks"></div>
    <div class="chips" style="margin-bottom:12px" id="m-chips"></div>
    <section class="panel" style="padding:6px 6px 0"><div class="tw" id="m-table"></div></section>`,
  after(){$("m-q").addEventListener("input",e=>{S.q=e.target.value;V.markets.tick()})},
  tick(){
    const chips=[["ALL","All"],["WATCH","★ Watchlist"],["COMMUNITY","Community"]].concat(Object.entries(SECT).map(([k,v])=>[k,v[0]]));
    $("m-chips").innerHTML=chips.map(([k,l])=>`<button class="chip" data-filter="${k}" aria-pressed="${S.filter===k}">${l}</button>`).join("");
    const q=S.q.trim().toLowerCase();const w=S.me?S.me.w:[];
    let list=Object.values(ALL()).filter(st=>{
      if(S.filter==="WATCH"&&!w.includes(st.sym))return false;
      if(S.filter==="COMMUNITY"&&!st.custom)return false;
      if(SECT[S.filter]&&(st.sec!==S.filter||st.custom))return false;
      return !q||st.sym.toLowerCase().includes(q)||st.name.toLowerCase().includes(q);
    });
    const [k,d]=S.sort;const val=st=>{const x=S.Q[st.sym];return k==="sym"?st.sym:k==="p"?x.p:k==="ch"?x.ch:k==="vol"?x.vol:k==="pe"?(st.pe||1e9):k==="div"?st.div:x.cap};
    list.sort((a,b)=>{const A=val(a),B=val(b);return (A>B?1:A<B?-1:0)*d});
    const th=(key,l,c="")=>`<th class="sort ${c}" data-sort="${key}">${l}${S.sort[0]===key?(S.sort[1]>0?" ▲":" ▼"):""}</th>`;
    $("m-table").innerHTML=list.length?`<table><thead><tr>${th("sym","Company","l")}${th("p","Price")}${th("ch","24h")}<th>Last 24h</th>${th("vol","Volume")}${th("cap","Mkt cap")}${th("pe","P/E")}${th("div","Yield")}<th></th></tr></thead><tbody>${
      list.map(st=>{const x=S.Q[st.sym];return `<tr class="row" data-sym="${esc(st.sym)}"><td class="l"><div class="tk">${logoTile(st)}<span><b>${esc(st.sym)}</b><small>${esc(st.name)}${st.custom?' · <span class="tag ember">community</span>':""}</small></span></div></td><td>${money(x.p)}</td><td><span class="chg ${cls(x.ch)}">${pct(x.ch)}</span></td><td>${sparkSvg(S.spark[st.sym])}</td><td>${big(x.vol)}</td><td>${big(x.cap)}</td><td>${st.pe?st.pe.toFixed(1):"—"}</td><td>${st.div?st.div.toFixed(2)+"%":"—"}</td><td><button class="star" data-star="${esc(st.sym)}" aria-pressed="${w.includes(st.sym)}" aria-label="Watch ${esc(st.sym)}">★</button></td></tr>`}).join("")
    }</tbody></table>`:`<div class="empty" style="padding:20px">No stocks match. Try another search or filter.</div>`;
  }
};

/* heatmap */
V.heatmap={
  html:()=>`<div class="ph"><div><div class="eyebrow">24h change, sized by market cap</div><h1>Heatmap</h1></div></div><div class="heat" id="hm"></div>`,
  tick(){
    const groups=Object.keys(SECT).map(k=>[k,SEEDED_LIST.filter(s=>s.sec===k)]);
    const cust=Object.values(S.customs);if(cust.length)groups.push(["COMMUNITY",cust]);
    $("hm").innerHTML=groups.map(([k,l])=>{
      let a=0,b=0;for(const s of l){a+=S.Q[s.sym].cap;b+=S.Q[s.sym].cap/(1+S.Q[s.sym].ch)}
      const ch=a/b-1,mx=Math.max(...l.map(s=>S.Q[s.sym].cap));
      return `<section class="panel hsec"><h3><span>${k==="COMMUNITY"?"Community":SECT[k][0]}</span><span class="num ${cls(ch)}">${pct(ch)}</span></h3><div class="tiles">${
        l.slice().sort((x,y)=>S.Q[y.sym].cap-S.Q[x.sym].cap).map(s=>{const q=S.Q[s.sym],m=Math.min(70,Math.abs(q.ch)*100*18+8);
          return `<button class="tile" data-sym="${esc(s.sym)}" style="flex-grow:${(Math.sqrt(q.cap/mx)*4+1).toFixed(2)};background:color-mix(in srgb,var(${q.ch>=0?"--up":"--down"}) ${m.toFixed(0)}%,var(--panel2))">${esc(s.sym)}<small>${pct(q.ch,1)}</small></button>`}).join("")
      }</div></section>`}).join("");
  }
};

/* stock detail + trade */
V.stock={
  html(){
    const st=getSt(S.sel);
    if(!st)return `<div class="panel"><h2>Stock not found</h2><p class="muted">${esc(S.sel)} isn't listed. <button class="btn sm" data-go="markets">Browse markets</button></p></div>`;
    const mine=st.custom&&st.owner===(S.uid||"solo");
    return `${joinCard()}<div class="grid g-main">
    <div class="stack">
      <section class="panel">
        <div class="hero"><div class="tk">${logoTile(st)}<span><h1 style="font-size:24px">${esc(st.name)}</h1><small class="muted">${esc(st.sym)} · ${st.custom?"Community listing":SECT[st.sec][0]}${st.custom?" · founded by "+esc(handleOf(st.owner)):""}</small></span></div>
        <button class="star" id="s-star" data-star="${esc(st.sym)}" aria-pressed="${!!(S.me&&S.me.w.includes(st.sym))}" aria-label="Watch">★ Watch</button></div>
        <div style="display:flex;align-items:baseline;gap:12px;margin:14px 0 6px;flex-wrap:wrap"><span class="bigp" id="s-p">—</span><span class="num" id="s-ch"></span></div>
        <div class="ph" style="margin-bottom:6px"><span class="muted" style="font-size:13px" id="s-rl"></span>${rangeBtns(S.range,"range")}</div>
        <div class="chart" id="s-chart"></div>
      </section>
      <div class="grid g-2">
        <section class="panel"><h2 style="margin-bottom:8px">Key stats</h2><div id="s-stats"></div></section>
        <section class="panel"><h2 style="margin-bottom:8px">About</h2><p style="margin:0 0 10px">${esc(st.custom?(st.desc||"A player-founded company listed on the community board."):st.blurb+".")}</p><div id="s-about"></div></section>
      </div>
      ${mine&&st.tech?`<section class="panel"><div class="ph"><div><div class="eyebrow">Owner only</div><h2>Hardware upgrades</h2></div><span class="tag ember" id="s-rating"></span></div><p class="muted" style="margin-top:0">Each upgrade lifts the share price a little and makes your company steadier.</p><div class="upg" id="s-upg"></div></section>`:""}
      <section class="panel news"><h2 style="margin-bottom:6px">Headlines</h2><div class="list" id="s-news"></div></section>
    </div>
    <div class="stack">
      <section class="panel ticket"><div class="ph"><h2>Trade ${esc(st.sym)}</h2><span class="tag">Market order</span></div>
        <div class="seg side" role="group" aria-label="Side"><button data-side="buy" aria-pressed="${S.side==="buy"}">Buy</button><button data-side="sell" aria-pressed="${S.side==="sell"}">Sell</button></div>
        <label class="f" for="t-q">Amount</label>
        <div style="display:flex;gap:8px"><input class="in num" id="t-q" type="number" min="0" step="any" inputmode="decimal" value="${S.qmode==="shares"?1:100}"><div class="seg" role="group" aria-label="Order in" style="flex:none"><button data-qmode="shares" aria-pressed="${S.qmode==="shares"}">Shares</button><button data-qmode="dollars" aria-pressed="${S.qmode==="dollars"}">Dollars</button></div></div>
        <div class="chips" style="margin-top:8px" id="t-quick"></div>
        <div style="margin-top:12px"><div class="kv"><span>Price</span><span id="t-p"></span></div><div class="kv"><span id="t-el">Estimated cost</span><span id="t-tot"></span></div><div class="kv"><span>Cash after</span><span id="t-after"></span></div></div>
        ${st.custom?`<p class="muted" style="font-size:12.5px;margin:8px 0 0">Community stocks move when people trade them. Big orders shift the price as they fill.</p>`:""}
        <button class="btn full ${S.side}" id="t-go" style="margin-top:12px"></button>
        <div class="msg" id="t-msg" role="status"></div>
        <div class="pos" id="t-pos"></div>
      </section>
      <section class="panel"><div class="ph"><h2>Order book</h2><span class="eyebrow">simulated depth</span></div><div id="s-book"></div></section>
      <section class="panel"><div class="ph"><h2>Recent trades</h2></div><div class="list" id="s-trades"></div></section>
    </div></div>`;
  },
  after(){
    const q=$("t-q");if(!q)return;q.addEventListener("input",()=>V.stock.ticket());
    $("t-go").addEventListener("click",async()=>{
      const b=$("t-go");b.disabled=true;const st=getSt(S.sel),p=S.Q[S.sel].p;let n=parseFloat($("t-q").value);
      if(S.qmode==="dollars")n=n/p;
      const err=await trade(S.sel,S.side,n);b.disabled=false;
      const m=$("t-msg");if(m){m.className="msg "+(err?"err":"ok");m.textContent=err||(S.side==="buy"?"Order filled. To the moon?":"Order filled. Profits secured (hopefully).")}
    });
  },
  ticket(){
    const st=getSt(S.sel);if(!st||!$("t-q"))return;const q=S.Q[S.sel],me=S.me;
    let n=parseFloat($("t-q").value)||0;let sh=S.qmode==="dollars"?n/q.p:n;
    let ep=q.p;if(st.custom&&sh>0){const x=sh/FLOAT;ep=S.side==="buy"?q.p*(Math.exp(x)-1)/x:q.p*(1-Math.exp(-x))/x}
    const tot=ep*sh;
    $("t-p").textContent=money(q.p);$("t-el").textContent=S.side==="buy"?`Estimated cost (${qty(sh)} sh)`:`Estimated proceeds (${qty(sh)} sh)`;
    $("t-tot").textContent=money(tot);
    $("t-after").textContent=me?money(me.cash+(S.side==="buy"?-tot:tot)):"—";
    const b=$("t-go");b.className="btn full "+(S.side==="buy"?"buy":"sell");b.textContent=me?`${S.side==="buy"?"Buy":"Sell"} ${S.sel}`:"Join the market to trade";b.disabled=!me;
    const h=me&&me.h[S.sel];
    $("t-pos").innerHTML=h?`<b>Your position</b><div class="kv"><span>Shares</span><span>${qty(h[0])}</span></div><div class="kv"><span>Avg cost</span><span>${money(h[1])}</span></div><div class="kv"><span>Value</span><span>${money(h[0]*q.p)}</span></div><div class="kv"><span>Return</span><span class="${cls(q.p-h[1])}">${sgnMoney((q.p-h[1])*h[0])} (${pct(q.p/h[1]-1)})</span></div>`:`<span class="muted">You don't own ${esc(S.sel)} yet.</span>`;
    const quick=S.side==="buy"?(S.qmode==="shares"?[1,5,10,25]:[100,500,1000,"Max"]):["25%","50%","All"];
    $("t-quick").innerHTML=quick.map(v=>`<button class="chip" data-quick="${v}">${S.qmode==="dollars"&&typeof v==="number"?"$"+v:v}</button>`).join("");
  },
  tick(){
    const st=getSt(S.sel);if(!st||!$("s-p"))return;const q=S.Q[S.sel],t=now();
    const pts=series(x=>price(st,x),S.range,st.custom?st.created:0);const rc=q.p/pts[0][1]-1;
    $("s-p").textContent=money(q.p);$("s-ch").innerHTML=`<span class="${cls(rc)}">${sgnMoney(q.p-pts[0][1])} (${pct(rc)})</span>`;
    $("s-rl").textContent=`Change over ${S.range}`+(st.custom&&pts[0][0]<=st.created+1?" (since listing)":"");
    drawChart($("s-chart"),pts,{base:pts[0][1]});
    let y=[];for(let i=0;i<=52;i++)y.push(price(st,Math.max(st.created||0,t-i*604800)));
    const kv=(a,b)=>`<div class="kv"><span>${a}</span><span>${b}</span></div>`;
    $("s-stats").innerHTML=kv("Previous (24h)",money(q.prev))+kv("Day range",`${money(q.lo)} – ${money(q.hi)}`)+kv("52-week range",`${money(Math.min(...y,q.lo))} – ${money(Math.max(...y,q.hi))}`)+kv("Volume (24h)",big(q.vol))+kv("Market cap",big(q.cap))+kv("P/E ratio",st.pe?st.pe.toFixed(1):"—")+kv("Dividend yield",st.div?st.div.toFixed(2)+"%":"—")+kv("Volatility",st.vol>3?"High":st.vol>1.8?"Medium":"Low");
    $("s-about").innerHTML=st.custom?kv("Founder",esc(handleOf(st.owner)))+kv("IPO price",money(st.base))+kv("Since IPO",`<span class="${cls(q.p/st.base-1)}">${pct(q.p/st.base-1)}</span>`)+kv("Listed",new Date(st.created*1000).toLocaleDateString())+kv("Type",st.tech?"Technology company":"General company")
      :kv("Sector",SECT[st.sec][0])+kv("Shares outstanding",big(st.sh*1e9))+kv("Exchange","FXE · Forge Exchange");
    $("s-news").innerHTML=stockNews(st,5).map(n=>`<div class="li"><time>${ago(n.t)}</time><div class="grow" style="font-size:14px">${esc(n.txt)}</div><span class="num ${cls(n.ch)}" style="font-size:12.5px">${pct(n.ch,1)}</span></div>`).join("")||`<div class="empty">No headlines yet.</div>`;
    // order book
    const sp=q.p*.0006+.01;let rows="";
    for(let i=5;i>=1;i--){const p=q.p+sp*i,s=Math.round(200+rnd(st.seed+i,Math.floor(t/4))*4000);rows+=`<div class="kv"><span class="down num">${money(p)}</span><span>${s.toLocaleString()}</span></div>`}
    rows+=`<div class="kv" style="border-bottom:1px solid var(--line)"><span><b>Spread</b></span><span>${money(sp*2)}</span></div>`;
    for(let i=1;i<=5;i++){const p=q.p-sp*i,s=Math.round(200+rnd(st.seed+50+i,Math.floor(t/4))*4000);rows+=`<div class="kv"><span class="up num">${money(p)}</span><span>${s.toLocaleString()}</span></div>`}
    $("s-book").innerHTML=rows;
    const tr=[];const src=S.mode==="online"?Object.values(S.players):S.me?[S.me]:[];
    for(const p of src)for(const e of p.tr||[])if(e.s===S.sel&&e.k!=="f")tr.push({...e,who:p.handle});
    tr.sort((a,b)=>b.t-a.t);
    $("s-trades").innerHTML=tr.length?tr.slice(0,8).map(e=>`<div class="li"><span class="tag" style="color:var(${e.k==="b"?"--up":"--down"})">${e.k==="b"?"BUY":"SELL"}</span><div class="grow"><b>${esc(e.who)}</b><small>${qty(e.q)} sh @ ${money(e.p)}</small></div><small class="muted num">${ago(e.t)}</small></div>`).join(""):`<div class="empty">No player trades in ${esc(S.sel)} yet.</div>`;
    if($("s-upg")){
      $("s-rating").textContent="Tech rating "+st.rating.toFixed(1);
      $("s-upg").innerHTML=Object.entries(UPG).map(([k,[n,d]])=>{const l=st.tech[k];return `<div class="card"><h3>${n}</h3><div class="lv">${Array.from({length:10},(_,i)=>`<i class="${i<l?"on":""}"></i>`).join("")}</div><small class="muted">Level ${l} of 10. ${d}</small><button class="btn sm full" style="margin-top:10px" data-upg="${k}" ${l>=10?"disabled":""}>${l>=10?"Maxed out":"Upgrade · "+money(upCost(l),0)}</button></div>`}).join("");
    }
    V.stock.ticket();
  }
};

/* portfolio */
V.portfolio={
  html:()=>`${joinCard()}<div class="ph"><div><div class="eyebrow">Your account</div><h1>Portfolio</h1></div>${S.me?`<button class="btn ghost sm" data-act="reset">Reset account</button>`:""}</div>
    <div class="grid g-4" id="p-stats"></div>
    <section class="panel" style="margin-top:16px"><div class="ph"><h2>Account value</h2>${rangeBtns(S.pRange,"prange")}</div><div class="chart sm" id="p-chart"></div></section>
    <section class="panel" style="margin-top:16px"><div class="ph"><h2>Open positions</h2></div><div id="p-hold"></div></section>
    <div class="grid g-2" style="margin-top:16px">
      <section class="panel"><div class="ph"><h2>Allocation by sector</h2></div><div id="p-alloc"></div></section>
      <section class="panel"><div class="ph"><h2>Order history</h2></div><div class="list" id="p-hist"></div></section>
    </div>`,
  tick(){
    const me=S.me;if(!me){$("p-stats").innerHTML="";$("p-hold").innerHTML=holdTable();return}
    const nw=netWorth(me);let inv=0,cost=0;for(const [s,x] of Object.entries(me.h)){if(!S.Q[s])continue;inv+=x[0]*S.Q[s].p;cost+=x[0]*x[1]}
    $("p-stats").innerHTML=[["Net worth",money(nw),`<span class="${cls(nw-START_CASH)}">${pct(nw/START_CASH-1)} total return</span>`],["Cash",money(me.cash),`<span class="muted">${(me.cash/nw*100).toFixed(1)}% of account</span>`],["Holdings",money(inv),`<span class="muted">Cost basis ${money(cost)}</span>`],["Unrealized P/L",sgnMoney(inv-cost),`<span class="${cls(inv-cost)}">${cost?pct(inv/cost-1):"—"}</span>`]]
      .map(([l,v,s])=>`<div class="panel stat"><div class="eyebrow">${l}</div><div class="v">${v}</div><div class="s">${s}</div></div>`).join("");
    const [span]=RANGES[S.pRange];const t=now();const from=Math.max(me.joined||t-span,t-span);
    const pts=valueHistory(me,Math.min(from,t-3600),t,120);
    drawChart($("p-chart"),pts,{base:START_CASH,fmt:v=>"$"+big(v)});
    $("p-hold").innerHTML=holdTable();
    const by={};for(const [s,x] of Object.entries(me.h)){const st=getSt(s);if(!st||!S.Q[s])continue;const k=st.custom?"Community":SECT[st.sec][0];by[k]=(by[k]||0)+x[0]*S.Q[s].p}
    by.Cash=me.cash;const tot=Object.values(by).reduce((a,b)=>a+b,0);
    $("p-alloc").innerHTML=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="secbar"><span>${k}</span><span class="alloc" style="height:8px"><i style="width:${(v/tot*100).toFixed(1)}%"></i></span><span class="num" style="text-align:right">${(v/tot*100).toFixed(1)}%</span></div>`).join("");
    $("p-hist").innerHTML=me.tr.length?me.tr.slice(0,25).map(e=>e.k==="f"?`<div class="li"><span class="tag">FEE</span><div class="grow"><b>${esc(e.s)}</b><small>${esc(e.n||"Fee")}</small></div><div style="text-align:right"><div class="num down">${money(e.a)}</div><small class="muted">${ago(e.t)}</small></div></div>`
      :`<div class="li click" data-sym="${esc(e.s)}"><span class="tag" style="color:var(${e.k==="b"?"--up":"--down"})">${e.k==="b"?"BUY":"SELL"}</span><div class="grow"><b>${esc(e.s)}</b><small>${qty(e.q)} sh @ ${money(e.p)}</small></div><div style="text-align:right"><div class="num">${sgnMoney(e.a)}</div><small class="muted">${ago(e.t)}</small></div></div>`).join(""):`<div class="empty">No orders yet.</div>`;
  }
};

/* launch */
V.launch={
  html:()=>`${joinCard()}<div class="grid g-main">
    <div class="stack">
      <section class="panel"><div class="ph"><div><div class="eyebrow">Community board</div><h2>Player-founded companies</h2></div></div><div id="l-list"></div></section>
      <section class="panel"><div class="ph"><h2>Your companies</h2></div><div id="l-mine"></div></section>
    </div>
    <section class="panel" style="align-self:start"><div class="eyebrow">IPO desk</div><h2>Launch your own stock</h2><p style="margin:4px 0 0;font-weight:700;color:var(--ember)">Your company. Your ticker. Your hype.</p>
      <p class="muted" style="margin:6px 0 0;font-size:14px">List a company everyone can trade. Buying pushes its price up and selling pushes it down. Listing costs ${money(LIST_FEE,0)}.</p>
      <form id="l-form">
        <label class="f" for="l-name">Company name</label><input class="in" id="l-name" maxlength="32" placeholder="Nova Robotics" required>
        <label class="f" for="l-sym">Ticker</label><input class="in mono" id="l-sym" maxlength="6" placeholder="NOVA" required style="text-transform:uppercase">
        <label class="f" for="l-sec">Sector</label><select class="in" id="l-sec">${Object.entries(SECT).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join("")}</select>
        <label class="f" for="l-type">Company type</label><select class="in" id="l-type"><option value="general">General company</option><option value="tech">Technology company (unlocks hardware upgrades)</option></select>
        <label class="f" for="l-price">IPO price ($1–$1,000)</label><input class="in num" id="l-price" type="number" min="1" max="1000" step="0.01" value="25" required>
        <label class="f" for="l-desc">What does it do? (optional)</label><textarea class="in" id="l-desc" maxlength="200" placeholder="Builds warehouse robots that sort parcels."></textarea>
        <button class="btn full" style="margin-top:14px">List on the exchange</button><div class="msg" id="l-msg" role="status"></div>
      </form></section></div>`,
  after(){
    $("l-form").addEventListener("submit",async e=>{e.preventDefault();const m=$("l-msg");
      const err=await launchStock({name:$("l-name").value,sym:$("l-sym").value,sec:$("l-sec").value,type:$("l-type").value,price:$("l-price").value,desc:$("l-desc").value});
      m.className="msg "+(err?"err":"ok");m.textContent=err||"You're officially a CEO. Your stock is live!";
      if(!err){const s=$("l-sym").value.trim().toUpperCase();$("l-form").reset();refresh();setTimeout(()=>go("stock",s),700)}});
  },
  tick(){
    const c=Object.values(S.customs).sort((a,b)=>b.created-a.created);
    const row=st=>{const q=S.Q[st.sym];if(!q)return "";return `<tr class="row" data-sym="${esc(st.sym)}"><td class="l"><div class="tk">${logoTile(st)}<span><b>${esc(st.sym)}</b><small>${esc(st.name)}</small></span></div></td><td class="l" style="font-family:var(--f-body)">${esc(handleOf(st.owner))}</td><td>${money(st.base)}</td><td>${money(q.p)}</td><td class="${cls(q.p/st.base-1)}">${pct(q.p/st.base-1)}</td><td>${st.tech?"Tech "+st.rating.toFixed(1):"General"}</td></tr>`};
    const head=`<thead><tr><th class="l">Company</th><th class="l">Founder</th><th>IPO</th><th>Price</th><th>Since IPO</th><th>Type</th></tr></thead>`;
    $("l-list").innerHTML=c.length?`<div class="tw"><table>${head}<tbody>${c.map(row).join("")}</tbody></table></div>`:`<div class="empty">No player stocks yet. Be the first founder!</div>`;
    const mine=c.filter(s=>s.owner===(S.uid||"solo"));
    $("l-mine").innerHTML=mine.length?`<div class="tw"><table>${head}<tbody>${mine.map(row).join("")}</tbody></table></div>`:`<div class="empty">You haven't founded a company yet.</div>`;
  }
};

/* battles */
V.battles={
  html(){
    if(S.mode!=="online")return `<div class="panel"><h2>Battles need the live market</h2><p class="muted">Stock battles pit your community stock against another player's. Sign in to a StockForge account to play on the shared market.</p></div>`;
    return `${joinCard()}<div class="grid g-main">
      <div class="stack">
        <section class="panel"><div class="ph"><h2>Your battles</h2><span class="eyebrow">settles automatically</span></div><div class="stack" id="b-list"></div></section>
      </div>
      <div class="stack">
        <section class="panel"><div class="eyebrow">1 v 1</div><h2>Send a challenge</h2>
          <form id="b-form">
            <label class="f" for="b-opp">Opponent</label><select class="in" id="b-opp"></select>
            <label class="f" for="b-mine">Your stock</label><select class="in" id="b-mine"></select>
            <label class="f" for="b-theirs">Their stock</label><select class="in" id="b-theirs"></select>
            <label class="f" for="b-dur">Length</label><select class="in" id="b-dur"><option value="60">1 minute</option><option value="120">2 minutes</option><option value="300" selected>5 minutes</option><option value="900">15 minutes</option><option value="3600">1 hour</option></select>
            <button class="btn full" style="margin-top:14px">Send challenge</button><div class="msg" id="b-msg" role="status"></div>
          </form></section>
        <section class="panel"><h2 style="margin-bottom:8px">How it works</h2>
          <div class="kv"><span>1. Challenge</span><span style="font-family:var(--f-body)">Pick your stock and theirs</span></div>
          <div class="kv"><span>2. Accept</span><span style="font-family:var(--f-body)">The clock starts when they accept</span></div>
          <div class="kv"><span>3. Race</span><span style="font-family:var(--f-body)">Bigger % move wins</span></div>
          <div class="kv"><span>4. Payout</span><span style="font-family:var(--f-body)">Winner +5%, loser −5%</span></div>
        </section>
      </div></div>`;
  },
  after(){
    const f=$("b-form");if(!f)return;
    $("b-opp").addEventListener("change",()=>{V.battles._k="";V.battles.tick()});
    f.addEventListener("submit",async e=>{e.preventDefault();const m=$("b-msg");
      const err=await sendBattle($("b-opp").value,$("b-mine").value,$("b-theirs").value,$("b-dur").value);
      m.className="msg "+(err?"err":"ok");m.textContent=err||"Challenge sent! Now we wait…"});
  },
  tick(){
    if(!$("b-list"))return;
    const mine=Object.values(S.customs).filter(s=>s.owner===S.uid);
    const opps=[...new Set(Object.values(S.customs).filter(s=>s.owner!==S.uid).map(s=>s.owner))];
    const sel=$("b-opp").value;
    const key=mine.map(s=>s.sym).join()+"|"+opps.join()+"|"+Object.keys(S.customs).length;
    if(V.battles._k!==key){
      V.battles._k=key;
      $("b-opp").innerHTML=opps.length?opps.map(u=>`<option value="${esc(u)}">${esc(handleOf(u))}</option>`).join(""):`<option value="">No other founders yet</option>`;
      if(sel&&opps.includes(sel))$("b-opp").value=sel;
      $("b-mine").innerHTML=mine.length?mine.map(s=>`<option value="${esc(s.sym)}">${esc(s.sym)} · ${esc(s.name)}</option>`).join(""):`<option value="">Launch a stock first</option>`;
      const o=$("b-opp").value;const th=Object.values(S.customs).filter(s=>s.owner===o);
      $("b-theirs").innerHTML=th.map(s=>`<option value="${esc(s.sym)}">${esc(s.sym)} · ${esc(s.name)}</option>`).join("");
    }
    const t=now();
    const list=Object.entries(S.battles).filter(([,b])=>b.a===S.uid||b.b===S.uid).sort((x,y)=>(y[1].created||0)-(x[1].created||0)).slice(0,20);
    $("b-list").innerHTML=list.length?list.map(([id,b])=>{
      const A=getSt(b.as),B=getSt(b.bs);if(!A||!B)return "";
      let ar=0,br=0,status="",bar="";
      if(b.status==="active"){const tt=Math.min(t,b.end);ar=price(A,tt)/b.ap-1;br=price(B,tt)/b.bp-1;const left=Math.max(0,b.end-t);status=left>0?`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,"0")} left`:"Settling…";bar=`<div class="meter"><i style="width:${Math.min(100,(t-b.start)/b.dur*100)}%"></i></div>`}
      else if(b.status==="done"){ar=b.ar;br=b.br;status=b.win==="tie"?"Dead heat":(b.win===S.uid?"You won! 🏆":"You lost. Ouch.")}
      else if(b.status==="pending")status=b.b===S.uid?"Challenge for you":"Waiting for "+esc(handleOf(b.b));
      else status="Declined";
      const side=(st,uid,r,w)=>`<div class="side ${w?"win":""}"><div class="eyebrow">${esc(handleOf(uid))}</div><b class="num">${esc(st.sym)}</b><div class="num ${cls(r)}">${b.status==="pending"||b.status==="declined"?"—":pct(r)}</div></div>`;
      const acts=b.status==="pending"&&b.b===S.uid?`<div style="display:flex;gap:8px;margin-top:10px"><button class="btn sm" data-accept="${esc(id)}">Accept</button><button class="btn ghost sm" data-decline="${esc(id)}">Decline</button></div>`:"";
      return `<div style="border:1px solid var(--line);border-radius:18px;padding:14px"><div class="ph" style="margin-bottom:8px"><span class="tag ${b.status==="active"||(b.status==="pending"&&b.b===S.uid)?"ember":""}">${status}</span><small class="muted">${Math.round(b.dur/60)||1} min duel</small></div>
        <div class="vs">${side(A,b.a,ar,b.status==="done"&&b.win===b.a)}<b class="muted">VS</b>${side(B,b.b,br,b.status==="done"&&b.win===b.b)}</div>${bar}${acts}</div>`;
    }).join(""):`<div class="empty">No battles yet. Launch a stock, then challenge another founder.</div>`;
  }
};

/* leaderboard */
V.leaders={
  html:()=>`<div class="ph"><div><div class="eyebrow">${S.mode==="online"?"Everyone on this market":"Playing solo shows only you"}</div><h1>Who's winning?</h1></div></div>
    <div class="grid g-2"><section class="panel"><div class="ph"><h2>Top traders</h2><span class="eyebrow">net worth</span></div><div class="list" id="lb-u"></div></section>
    <section class="panel"><div class="ph"><h2>Top community stocks</h2><span class="eyebrow">since IPO</span></div><div class="list" id="lb-s"></div></section></div>`,
  tick(){
    const src=S.mode==="online"?Object.entries(S.players):S.me?[["solo",S.me]]:[];
    const u=src.map(([id,p])=>({id,p,nw:netWorth(p)})).sort((a,b)=>b.nw-a.nw).slice(0,25);
    $("lb-u").innerHTML=u.length?u.map((x,i)=>{const top=Object.entries(x.p.h||{}).filter(([s])=>S.Q[s]).sort((a,b)=>b[1][0]*S.Q[b[0]].p-a[1][0]*S.Q[a[0]].p)[0];
      return `<div class="li"><span class="rank ${i<3?"top":""}">${i+1}</span><div class="grow"><b style="font-family:var(--f-body)">${esc(x.p.handle)}${x.id===S.uid||x.id==="solo"?' <span class="tag ember">you</span>':""}</b><small>${Object.keys(x.p.h||{}).length} positions${top?" · biggest: "+esc(top[0]):""}</small></div><div style="text-align:right"><div class="num">${money(x.nw)}</div><small class="num ${cls(x.nw-START_CASH)}">${pct(x.nw/START_CASH-1)}</small></div></div>`}).join(""):`<div class="empty">No traders yet.</div>`;
    const s=Object.values(S.customs).filter(st=>S.Q[st.sym]).map(st=>({st,r:S.Q[st.sym].p/st.base-1})).sort((a,b)=>b.r-a.r).slice(0,25);
    $("lb-s").innerHTML=s.length?s.map((x,i)=>`<div class="li click" data-sym="${esc(x.st.sym)}"><span class="rank ${i<3?"top":""}">${i+1}</span>${logoTile(x.st)}<div class="grow"><b>${esc(x.st.sym)}</b><small>${esc(x.st.name)} · ${esc(handleOf(x.st.owner))}</small></div><div style="text-align:right"><div class="num">${money(S.Q[x.st.sym].p)}</div><small class="num ${cls(x.r)}">${pct(x.r)}</small></div></div>`).join(""):`<div class="empty">No community stocks yet.</div>`;
  }
};

/* ---------- join modal ---------- */
async function showJoin(){
  let suggested="";
  try{if(S.user){const me=await S.user.me();suggested=(me.name||"").split(" ")[0]}}catch(e){}
  $("modal").innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="j-h"><div class="panel">
    <svg style="width:46px;height:46px"><use href="#sflogo"/></svg>
    <h2 id="j-h" style="font-size:26px;margin-top:10px">Ready to get rich (fake rich)?</h2>
    <p class="muted" style="margin:6px 0 0">Here's $10,000 of totally fake money. Buy low, sell high, try not to cry. ${S.mode==="online"?"Your trader name shows on the leaderboard and the trading floor.":"You're playing solo, so your account is saved in this browser only."}</p>
    <form id="j-form"><label class="f" for="j-name">Trader name</label><input class="in" id="j-name" maxlength="20" required value="${esc(suggested)}" placeholder="e.g. BullRunner">
    <button class="btn full" style="margin-top:14px">Let's go</button><button type="button" class="btn ghost full" style="margin-top:8px" data-act="close">Just looking</button><div class="msg err" id="j-msg"></div></form></div></div>`;
  $("j-name").focus();
  $("j-form").addEventListener("submit",e=>{e.preventDefault();const n=$("j-name").value.trim();
    if(n.length<2){$("j-msg").textContent="Use at least 2 characters.";return}
    S.me=newPlayer(n.slice(0,20));saveMe();$("modal").innerHTML="";go(S.view);toast("Welcome, "+n+"! $10,000 is burning a hole in your pocket.")});
}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-go],[data-sym],[data-star],[data-filter],[data-sort],[data-range],[data-drange],[data-prange],[data-side],[data-qmode],[data-quick],[data-upg],[data-accept],[data-decline],[data-act]");
  if(!b)return;const d=b.dataset;
  if(d.star!==undefined){e.stopPropagation();if(!S.me){showJoin();return}const w=S.me.w,i=w.indexOf(d.star);if(i>=0)w.splice(i,1);else w.push(d.star);saveMe();b.setAttribute("aria-pressed",String(i<0));if(S.view!=="stock")V[S.view].tick();return}
  if(d.go){go(d.go);return}
  if(d.sym){go("stock",d.sym);return}
  if(d.filter){S.filter=d.filter;V.markets.tick();return}
  if(d.sort){S.sort=S.sort[0]===d.sort?[d.sort,-S.sort[1]]:[d.sort,d.sort==="sym"?1:-1];V.markets.tick();return}
  if(d.range){S.range=d.range;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));V.stock.tick();return}
  if(d.drange){S.dashRange=d.drange;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));V.dashboard.tick();return}
  if(d.prange){S.pRange=d.prange;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));V.portfolio.tick();return}
  if(d.side){S.side=d.side;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));V.stock.ticket();return}
  if(d.qmode){const old=S.qmode;S.qmode=d.qmode;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    const p=S.Q[S.sel].p,i=$("t-q");const v=parseFloat(i.value)||0;if(old!==S.qmode)i.value=S.qmode==="dollars"?(v*p).toFixed(2):(v/p).toFixed(3);V.stock.ticket();return}
  if(d.quick){const i=$("t-q"),p=S.Q[S.sel].p,me=S.me;const v=d.quick;
    if(v==="Max"){if(me)i.value=S.qmode==="dollars"?Math.floor(me.cash*100)/100:(Math.floor(me.cash/p*1000)/1000)}
    else if(v.endsWith("%")||v==="All"){const f=v==="All"?1:parseFloat(v)/100;const h=me&&me.h[S.sel]?me.h[S.sel][0]:0;i.value=S.qmode==="dollars"?(h*f*p).toFixed(2):(Math.floor(h*f*1000)/1000)}
    else i.value=v;V.stock.ticket();return}
  if(d.upg){upgrade(S.sel,d.upg);return}
  if(d.accept){respondBattle(d.accept,true);return}
  if(d.decline){respondBattle(d.decline,false);return}
  if(d.act==="join"){showJoin();return}
  if(d.act==="close"){$("modal").innerHTML="";return}
  if(d.act==="reset"){$("modal").innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div class="panel"><h2>Reset your account?</h2><p class="muted">Wipes your positions and history and hands you a fresh $10,000. Fresh start, no judgement. Stocks you founded stay listed.</p><div style="display:flex;gap:8px;margin-top:14px"><button class="btn sell" data-act="doreset">Reset account</button><button class="btn ghost" data-act="close">Cancel</button></div></div></div>`;return}
  if(d.act==="doreset"){$("modal").innerHTML="";resetAccount();return}
});
$("tape").addEventListener("click",e=>{const s=e.target.closest("[data-sym]");if(s)go("stock",s.dataset.sym)});
window.addEventListener("hashchange",()=>{const v=fromHash();if(v!==S.view||(v==="stock"))go(v)});
let rT;window.addEventListener("resize",()=>{clearTimeout(rT);rT=setTimeout(()=>document.querySelectorAll(".chart").forEach(w=>w._pts&&paint(w)),120)});

/* ---------- boot ---------- */
function startSolo(){
  if(S.mode==="online")return;
  S.mode="solo";
  const d=loadSolo();
  if(d&&d.me){S.me=d.me;S.me.h=S.me.h||{};S.me.tr=S.me.tr||[];S.me.w=S.me.w||[]}
  if(d&&d.customs)for(const [k,v] of Object.entries(d.customs))S.customs[k]=toCustom(v);
  S.customsLoaded=true;computeQuotes();go(fromHash());
}
async function startOnline(){
  if(!window.claude||!window.claude.use){startSolo();return}
  let fallback;
  try{
    // On the website the sign-in screen answers this, so the 10 s timer only starts once the player has signed in.
    const [db,user]=await Promise.all([claude.use("db"),claude.use("user")]);
    fallback=setTimeout(()=>{if(S.mode==="connecting")startSolo()},10000);
    const uid=user?await user.id():null;
    if(!db||!uid){clearTimeout(fallback);startSolo();return}
    S.db=db;S.user=user;S.uid=uid;
    let gotP=false,gotS=false;
    const ready=()=>{if(gotP&&gotS&&S.mode==="connecting"){clearTimeout(fallback);S.mode="online";S.customsLoaded=true;computeQuotes();go(fromHash());if(!S.me)showJoin()}};
    db.collection("stocks").limit(500).onSnapshot(snap=>{
      const c={};snap.docs.forEach(d=>{const x=d.data();if(x&&x.sym&&!SEEDED[x.sym])c[x.sym]=toCustom(x)});S.customs=c;gotS=true;
      if(S.mode==="online"){computeQuotes();V[S.view].tick()}else ready();
    },err=>{if(S.mode==="connecting"){clearTimeout(fallback);startSolo()}});
    db.collection("players").limit(500).onSnapshot(snap=>{
      const p={};snap.docs.forEach(d=>{const x=d.data();if(x&&x.handle)p[d.id]=x});S.players=p;
      if(p[uid]&&!(S.me&&S.me._local)){S.me=Object.assign({h:{},tr:[],w:[]},JSON.parse(JSON.stringify(p[uid])))}
      gotP=true;
      if(S.mode==="online"){header();renderTabs();V[S.view].tick()}else ready();
    },err=>{if(S.mode==="connecting"){clearTimeout(fallback);startSolo()}});
    db.collection("battles").limit(300).onSnapshot(snap=>{
      const b={};snap.docs.forEach(d=>{b[d.id]=d.data()});S.battles=b;if(S.mode==="online"){renderTabs();if(S.view==="battles")V.battles.tick();settleBattles()}
    },()=>{});
  }catch(e){clearTimeout(fallback);startSolo()}
}
computeQuotes();header();S.view=fromHash();go(S.view);
startOnline();
setInterval(()=>{refresh();settleBattles()},2000);
