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
/* Every player computes the same prices from the same formulas, so the market
   needs no server ticker. Layers: smooth noise at many time scales, a long-term
   trend, sector-wide breaking-news events, and monthly earnings jumps. */
function h32(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
function rnd(seed,i){let x=(seed^Math.imul(i|0,0x9E3779B1))>>>0;x^=x>>>16;x=Math.imul(x,0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);x^=x>>>16;return (x>>>0)/4294967296}
function noise(seed,x){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return (rnd(seed,i)*(1-u)+rnd(seed,i+1)*u)*2-1}
function sm(x){return x<=0?0:x>=1?1:x*x*(3-2*x)}
const now=()=>Date.now()/1000;
const r2=n=>Math.round(n*100)/100;
const r2q=n=>Math.round(n*1000)/1000;
const DAY=86400, EV_W=21600, EP=30*DAY, EV_SEED=h32("sf-events");
const SECS=Object.keys(SECT);
const SC=[15,60,600,3600,14400,86400,604800,2592000,7776000];

/* breaking news: roughly every 6 hours something hits one sector */
const EV_TXT={
 TEC:[["Cloud spending surges as companies race to adopt AI","Huge software deals lift the whole tech sector"],["Tech sell-off as interest-rate fears return","Software stocks slump after a weak jobs report"]],
 SEM:[["Chip demand explodes as data centers expand","Chipmakers rally on a record order backlog"],["Chip shortage hits factories worldwide","New export rules rattle chip stocks"]],
 HLT:[["Health stocks jump after a big drug approval","Clinics report record patient demand"],["Drug-pricing crackdown spooks health investors","Health stocks slide as a major trial fails"]],
 FIN:[["Banks rally as interest rates tick up","Record trading volumes boost financial stocks"],["Bank stocks fall on loan-default worries","Regulators announce tough new rules for lenders"]],
 ENR:[["Oil jumps after supply cuts are announced","Heat wave sends energy demand soaring"],["Oil slides as supply floods the market","Energy stocks drop on a mild-winter forecast"]],
 CON:[["Shoppers splurge in a record holiday season","Consumer stocks climb as confidence hits a high"],["Shoppers tighten belts as prices rise","Retail sales disappoint for a second month"]],
 IND:[["Factory orders hit a three-year high","Giant infrastructure bill lifts industrial stocks"],["Factory orders slump unexpectedly","Shipping delays weigh on industrial stocks"]],
 COM:[["Streaming boom lifts media stocks","Ad spending rebounds sharply"],["Ad market cools, dragging down media stocks","Subscriber growth stalls across streaming"]],
 REI:[["Property values climb as rates ease","Warehouse demand pushes rents higher"],["Property stocks slide as vacancies rise","Higher rates squeeze real-estate funds"]],
 MAT:[["Metal prices spike on mining strikes","Construction boom lifts materials makers"],["Metal prices tumble on weak demand","Materials stocks slip as building slows"]],
 UTL:[["Investors pile into utilities as a safe haven","Data-center power demand lifts utilities"],["Utilities slip as investors chase riskier bets","Storm damage hits utility earnings"]]
};
const EVC={w:null,by:{},list:[]};
function evAt(w){
  if(rnd(EV_SEED,w)>=.62)return null;
  const sec=SECS[Math.floor(rnd(EV_SEED+1,w)*SECS.length)],up=rnd(EV_SEED+2,w)<.55;
  const m=(.02+rnd(EV_SEED+3,w)*.05)*(up?1:-1),ts=w*EV_W+rnd(EV_SEED+4,w)*EV_W*.8;
  return {w,sec,m,ts,up,txt:EV_TXT[sec][up?0:1][Math.floor(rnd(EV_SEED+5,w)*2)]};
}
function evCache(){
  const cw=Math.floor(Date.now()/1000/EV_W);
  if(EVC.w===cw)return EVC;
  const by={},list=[];SECS.forEach(s=>by[s]=[]);
  for(let w=Math.floor((T0-30*DAY)/EV_W);w<=cw;w++){const e=evAt(w);if(e){by[e.sec].push(e);list.push(e)}}
  EVC.w=cw;EVC.by=by;EVC.list=list;return EVC;
}
function evEffect(sec,t){
  const arr=evCache().by[sec];if(!arr)return 0;let s=0;
  for(let i=arr.length-1;i>=0;i--){const e=arr[i];if(e.ts>t)continue;const age=t-e.ts;if(age>14*DAY)break;s+=e.m*sm(age/1800)*Math.exp(-age/(4*DAY))}
  return s;
}
function pastEvents(n){const t=now();return evCache().list.filter(e=>e.ts<=t).slice(-n).reverse()}

/* earnings: every listed company reports once a month and jumps up or down */
function earnK(st,k){return {k,t:T0+st.ep+k*EP,j:((rnd(st.seed+3,k)*2-1)*.05+st.mu*.02)*(.6+st.vol/3)}}
function earnSum(st,t){const n=Math.floor((t-T0-st.ep)/EP);let s=0;for(let k=0;k<=n;k++){const e=earnK(st,k);s+=e.j*sm((t-e.t)/900)}return s}
function nextEarn(st,t){return earnK(st,Math.max(0,Math.ceil((t-T0-st.ep)/EP)))}
function lastEarn(st,t){const k=Math.floor((t-T0-st.ep)/EP);return k>=0?earnK(st,k):null}

function logp(st,t){
  let s=0;const v=st.vol/100*1.55,n=st.custom?7:SC.length;
  for(let k=0;k<n;k++){const sc=SC[k];s+=noise(st.seed+k*7919,t/sc+k*.37)*v*Math.sqrt(sc/86400)}
  s+=evEffect(st.sec,t)*st.evk;
  if(!st.custom){s+=st.mu*(t-T0)/31536000;s+=earnSum(st,t)}
  return s;
}
function adjAt(st,t){const ev=st.ev||[];let a=0;for(let i=0;i<ev.length;i++){if(ev[i][0]<=t)a=ev[i][1];else break}return a}
function price(st,t){
  if(t===undefined)t=now();
  if(st.custom){t=Math.max(t,st.created);return st.base*Math.exp(logp(st,t)-st.lp0+adjAt(st,t))}
  return st.base*Math.exp(logp(st,t));
}

const SEEDED={};
RAW.split("\n").forEach(line=>{
  const [sym,name,sec,base,sh,pe,div,vol,mu,blurb]=line.split("|");
  const seed=h32(sym);
  SEEDED[sym]={sym,name,sec,base:+base,sh:+sh,pe:+pe,div:+div,vol:+vol,mu:+mu,blurb,seed,custom:false,ep:rnd(seed,11)*EP,evk:.6+rnd(seed,7)*.8};
});
const SEEDED_LIST=Object.values(SEEDED);
let IDX_DIV=SEEDED_LIST.reduce((a,s)=>a+price(s,T0)*s.sh,0)/10000;
function indexAt(t,list){list=list||SEEDED_LIST;let a=0;for(const s of list)a+=price(s,t)*s.sh;return a/IDX_DIV}

/* company upgrades: tech companies and general companies each get three */
const UPG={
  tech:{cores:["Processing cores","More compute per chip. Biggest lift to the company's rating."],cooling:["Cooling systems","Runs hardware harder with less downtime. Calms price swings."],power:["Power systems","Cheaper, steadier energy for the data center."]},
  biz:{marketing:["Marketing","Ads, sponsors and influencers. Biggest lift to the company's rating."],staff:["Staff","Hire experts so fewer things go wrong. Calms price swings."],factory:["Factories","Make more, sell more, earn more."]}
};
const UPW={cores:1.25,cooling:.85,power:1.05,marketing:1.2,staff:.9,factory:1.05};
const upCost=l=>Math.round(250*Math.pow(l,1.65)/10)*10;
function toCustom(d){
  const tech=d.tech||null,biz=tech?null:(d.biz||{marketing:1,staff:1,factory:1});
  const lv=tech||biz;const rating=Object.entries(lv).reduce((a,[k,v])=>a+v*(UPW[k]||1),0);
  const st={sym:d.sym,name:d.name,sec:SECT[d.sec]?d.sec:"TEC",base:+d.base,created:+d.created,owner:d.owner,desc:d.desc||"",tech,biz,
    ev:Array.isArray(d.ev)?d.ev:[],sh:FLOAT/1e9,pe:0,div:0,custom:true,seed:h32("c:"+d.sym),evk:.8,
    vol:3.6*(1-Math.min(.35,rating*.012)),rating};
  st.lp0=logp(st,st.created);return st;
}
function upLevels(st){return st.tech||st.biz||{}}

/* made-up company facts, the same for every player */
const FN=["Ava","Marcus","Priya","Diego","Hana","Owen","Lena","Kofi","Sofia","Ravi","Mia","Theo","Nadia","Jonah","Ines","Kai","Elena","Sam","Yuki","Omar"];
const LN=["Hart","Okafor","Lindqvist","Moreau","Tanaka","Reyes","Kowalski","Brennan","Achebe","Novak","Sato","Fischer","Duarte","Patel","Whitlock","Ferreira","Vance","Larsen","Kim","Abbott"];
const CITIES=["Harbor City","Northgate","Cape Meridian","Lakeside","Summit Falls","Port Aurora","Riverton","Eastvale","Silver Bay","Ironwood","Redcliff","Maple Junction"];
function facts(st){
  const s=st.seed,q=S.Q[st.sym],t=now();
  const m1=price(st,t)/price(st,t-30*DAY)-1;
  const score=st.mu*2-m1*1.5+(rnd(s,27)-.5)*.3;
  return {
    ceo:st.custom?handleOf(st.owner):FN[Math.floor(rnd(s,21)*FN.length)]+" "+LN[Math.floor(rnd(s,22)*LN.length)],
    founded:st.custom?new Date(st.created*1000).getFullYear():1948+Math.floor(rnd(s,23)*72),
    hq:CITIES[Math.floor(rnd(s,24)*CITIES.length)],
    rev:q.cap/(st.custom?3:1.2+rnd(s,25)*6),
    emp:st.custom?Math.max(3,Math.round(st.rating*4)):Math.max(40,Math.round(q.cap/(1.2+rnd(s,25)*6)/(180000+rnd(s,26)*400000))),
    eps:st.pe?q.p/st.pe:null,
    rating:score>.25?"Strong buy":score>.08?"Buy":score>-.08?"Hold":"Sell",
    target:q.p*(1+st.mu*.6+(rnd(s,28)-.45)*.15),
    beta:st.vol/1.9
  };
}

/* ---------- state ---------- */
const S={mode:"connecting",uid:null,db:null,user:null,me:null,players:{},customs:{},battles:{},
  view:"dashboard",sel:"FRGE",range:"1D",dashRange:"1D",pRange:"1M",side:"buy",qmode:"shares",otype:"market",
  cmode:"line",ma:false,vol:true,cmp:false,prof:null,lb:"nw",
  filter:"ALL",q:"",sort:["cap",-1],Q:{},spark:{},sparkAt:0};
const ALL=()=>Object.assign({},SEEDED,S.customs);
const getSt=sym=>SEEDED[sym]||S.customs[sym];
const myId=()=>S.uid||"solo";

function computeQuotes(){
  const t=now(),Q={};
  for(const st of Object.values(ALL())){
    const p=price(st,t),prev=price(st,t-DAY);
    let hi=-1/0,lo=1/0;for(let i=0;i<=48;i++){const v=price(st,t-i*1800);if(v>hi)hi=v;if(v<lo)lo=v}
    hi=Math.max(hi,p);lo=Math.min(lo,p);
    const ch=p/prev-1;const day=Math.floor(t/DAY);
    let vol;
    if(st.custom){vol=0;for(const e of st.ev)if(e[0]>t-DAY&&e[2])vol+=e[2]}
    else vol=st.sh*1e9*.0045*(.6+rnd(st.seed,day)*.8)*(1+Math.abs(ch)*18)*Math.min(1,((t%DAY)/DAY)+.15);
    Q[st.sym]={p,prev,ch,hi,lo,vol,cap:p*st.sh*1e9};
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
function ago(t){const d=now()-t;if(d<0)return "soon";if(d<60)return "now";if(d<3600)return Math.floor(d/60)+"m ago";if(d<DAY)return Math.floor(d/3600)+"h ago";return Math.floor(d/DAY)+"d ago"}
function until(t){const d=t-now();if(d<=0)return "now";if(d<3600)return "in "+Math.ceil(d/60)+"m";if(d<DAY)return "in "+Math.round(d/3600)+"h";return "in "+Math.round(d/DAY)+"d"}
const dateStr=t=>new Date(t*1000).toLocaleDateString([], {month:"short",day:"numeric"});
function logoTile(st){const c=st.custom?"#0fa874":SECT[st.sec][1];return `<span class="logo" style="background:${c}">${esc(st.sym.slice(0,4))}</span>`}
function sparkSvg(pts,w=88,h=26){
  if(!pts||!pts.length)return "";let mn=Math.min(...pts),mx=Math.max(...pts);if(mx-mn<1e-9){mx+=1;mn-=1}
  const d=pts.map((v,i)=>(i?"L":"M")+(i/(pts.length-1)*w).toFixed(1)+" "+(h-2-(v-mn)/(mx-mn)*(h-4)).toFixed(1)).join("");
  const c=pts[pts.length-1]>=pts[0]?"var(--up)":"var(--down)";
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="${c}" stroke-width="1.6"/></svg>`;
}
const $=id=>document.getElementById(id);
let toastQ=[],toastBusy=false;
function toast(m){toastQ.push(m);if(toastQ.length>3)toastQ.splice(0,toastQ.length-3);if(!toastBusy)nextToast()}
function nextToast(){const m=toastQ.shift();const t=$("toast");if(!m){t.hidden=true;toastBusy=false;return}toastBusy=true;t.textContent=m;t.hidden=false;setTimeout(nextToast,2600)}
function handleOf(uid){if(uid==="solo")return S.me?S.me.handle:"You";const p=S.players[uid];return p&&p.handle?p.handle:"Trader"}
const profLink=(uid,label)=>`<button class="lnk" data-prof="${esc(uid)}">${esc(label||handleOf(uid))}</button>`;

/* ---------- players, levels, stats ---------- */
function newPlayer(handle){return norm({handle,cash:START_CASH,h:{},tr:[],w:["FRGE","SYNA","RIDE"],joined:now(),dv:now(),xp:0,ach:{},o:[],dc:{},ld:0,streak:0,v:0})}
function norm(p){
  p.h=p.h||{};p.tr=p.tr||[];p.w=p.w||[];p.o=p.o||[];p.ach=p.ach||{};p.dc=p.dc||{};p.xp=p.xp||0;p.v=p.v||0;
  p.stats=Object.assign({n:p.tr.filter(e=>e.k==="b"||e.k==="s").length,div:0,ch:0,lim:0,big:0},p.stats||{});
  return p;
}
const TITLES=["Intern","Junior Trader","Trader","Senior Trader","Portfolio Manager","Fund Manager","Hedge Fund Boss","Wall Street Legend","Market Wizard","Stock Overlord"];
const levelOf=xp=>Math.floor(Math.sqrt((xp||0)/60))+1;
const xpFor=l=>(l-1)*(l-1)*60;
const titleOf=l=>TITLES[Math.min(TITLES.length-1,Math.floor((l-1)/3))];
function addXP(n){const me=S.me;if(!me)return;const l0=levelOf(me.xp);me.xp+=n;const l1=levelOf(me.xp);if(l1>l0)toast(`Level up! You're level ${l1}: ${titleOf(l1)}`)}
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
const tradesOf=p=>(p.tr||[]).filter(e=>e.k==="b"||e.k==="s");
function sectorsHeld(p){const s=new Set();for(const k of Object.keys(p.h||{})){const st=getSt(k);if(st)s.add(st.custom?"COMMUNITY":st.sec)}s.delete("COMMUNITY");return s.size}
function countSec(p,sec){return Object.keys(p.h||{}).filter(k=>SEEDED[k]&&SEEDED[k].sec===sec).length}
const foundedBy=uid=>Object.values(S.customs).filter(s=>s.owner===uid);
function battleRecord(uid){let w=0,l=0;for(const b of Object.values(S.battles))if(b.status==="done"&&(b.a===uid||b.b===uid)){if(b.win===uid)w++;else if(b.win!=="tie")l++}return [w,l]}
const realized=p=>tradesOf(p).reduce((a,e)=>a+(e.k==="s"?(e.pl||0):0),0);

/* ---------- achievements ---------- */
const ACH=[
 ["first","First steps","Make your first trade",(p)=>p.stats.n>=1],
 ["t10","Getting the hang of it","Make 10 trades",(p)=>p.stats.n>=10],
 ["t50","Day trader","Make 50 trades",(p)=>p.stats.n>=50],
 ["t200","Can't stop, won't stop","Make 200 trades",(p)=>p.stats.n>=200],
 ["watch5","Window shopper","Have 5 stocks on your watchlist",(p)=>p.w.length>=5],
 ["penny","Bargain hunter","Buy a stock priced under $20",(p)=>p.tr.some(e=>e.k==="b"&&e.p<20)],
 ["green","In the green","Sell something for a profit",(p)=>p.tr.some(e=>e.k==="s"&&(e.pl||0)>0)],
 ["loss","Lesson learned","Sell something at a loss. It happens to everyone.",(p)=>p.tr.some(e=>e.k==="s"&&(e.pl||0)<0)],
 ["profit1k","Big score","Make $1,000+ profit on a single sale",(p)=>p.tr.some(e=>e.k==="s"&&(e.pl||0)>=1000)],
 ["whale","Whale","Place a single order worth $5,000 or more",(p)=>(p.stats.big||0)>=5000],
 ["div5","Diversified","Own stocks from 5 different sectors at once",(p)=>sectorsHeld(p)>=5],
 ["div11","Own the whole market","Own stocks from all 11 sectors at once",(p)=>sectorsHeld(p)>=11],
 ["chips","Chip collector","Own 5 different semiconductor stocks",(p)=>countSec(p,"SEM")>=5],
 ["divs","Dividend collector","Earn $100 from dividends",(p)=>(p.stats.div||0)>=100],
 ["limit","Patient trader","Have a limit or stop order fill",(p)=>(p.stats.lim||0)>=1],
 ["nw12","Up and up","Reach $12,000 net worth",(p)=>netWorth(p)>=12000],
 ["nw20","Doubled up","Reach $20,000 net worth",(p)=>netWorth(p)>=20000],
 ["nw50","Big money","Reach $50,000 net worth",(p)=>netWorth(p)>=50000],
 ["nw100","Six figures","Reach $100,000 net worth",(p)=>netWorth(p)>=100000],
 ["found","Founder","Launch your own stock",(p,u)=>foundedBy(u).length>=1],
 ["found3","Serial founder","Launch 3 stocks",(p,u)=>foundedBy(u).length>=3],
 ["maxup","Maxed out","Upgrade any part of your company to level 10",(p,u)=>foundedBy(u).some(s=>Object.values(upLevels(s)).some(v=>v>=10))],
 ["battle","Gladiator","Win a stock battle",(p,u)=>battleRecord(u)[0]>=1],
 ["battle5","Champion","Win 5 stock battles",(p,u)=>battleRecord(u)[0]>=5],
 ["streak7","Regular","Log in 7 days in a row",(p)=>(p.streak||0)>=7],
 ["chal10","Challenge accepted","Complete 10 daily challenges",(p)=>(p.stats.ch||0)>=10]
];
function checkAch(){
  const me=S.me;if(!me||S.mode==="connecting")return;let changed=false;
  for(const [id,name,,ok] of ACH){if(me.ach[id])continue;let hit=false;try{hit=ok(me,myId())}catch(e){}
    if(hit){me.ach[id]=now();me.xp+=100;changed=true;toast(`🏅 Achievement unlocked: ${name} (+100 XP)`)}}
  if(changed)saveMe();
}

/* ---------- daily challenges, login streak, dividends ---------- */
const today=()=>Math.floor(now()/DAY);
const todays=p=>{const d0=today()*DAY;return tradesOf(p).filter(e=>e.t>=d0)};
const daySec=d=>SECS[Math.floor(rnd(d,99)*SECS.length)];
const CH_POOL=[
 {id:"t3",txt:()=>"Make 3 trades",r:300,ok:p=>todays(p).length>=3,prog:p=>[Math.min(3,todays(p).length),3]},
 {id:"sec",txt:d=>`Buy a ${SECT[daySec(d)][0]} stock`,r:250,ok:(p,d)=>todays(p).some(e=>e.k==="b"&&SEEDED[e.s]&&SEEDED[e.s].sec===daySec(d))},
 {id:"prof",txt:()=>"Sell something for a profit",r:300,ok:p=>todays(p).some(e=>e.k==="s"&&(e.pl||0)>0)},
 {id:"sec4",txt:()=>"Hold stocks from 4 different sectors",r:300,ok:p=>sectorsHeld(p)>=4,prog:p=>[Math.min(4,sectorsHeld(p)),4]},
 {id:"comm",txt:()=>"Buy a community stock",r:250,ok:p=>todays(p).some(e=>e.k==="b"&&S.customs[e.s])},
 {id:"order",txt:()=>"Place a limit or stop order",r:200,ok:p=>(p.ol||0)>=today()*DAY},
 {id:"big",txt:()=>"Invest $2,000+ in a single order",r:300,ok:p=>todays(p).some(e=>e.k==="b"&&e.q*e.p>=2000)},
 {id:"dip",txt:()=>"Buy the dip: buy a stock that's down today",r:250,ok:p=>todays(p).some(e=>e.k==="b"&&e.dn)},
 {id:"divb",txt:()=>"Buy a stock that pays a dividend",r:200,ok:p=>todays(p).some(e=>e.k==="b"&&SEEDED[e.s]&&SEEDED[e.s].div>0)},
 {id:"watch",txt:()=>"Add a stock to your watchlist",r:150,ok:p=>(p.wl||0)>=today()*DAY}
];
function todaysChallenges(){const d=today();return CH_POOL.map((c,i)=>[c,rnd(d,i+1)]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0])}
const claimedToday=p=>(p.dc&&p.dc[today()])||[];
function claimable(p){if(!p)return 0;const d=today(),c=claimedToday(p);let n=todaysChallenges().filter(x=>!c.includes(x.id)&&x.ok(p,d)).length;if(c.length>=3&&!c.includes("all"))n++;return n}
function claim(id){
  const me=S.me;if(!me)return;const d=today(),c=claimedToday(me).slice();if(c.includes(id))return;
  let r,label;
  if(id==="all"){if(c.length<3)return;r=500;label="Daily sweep bonus"}
  else{const ch=todaysChallenges().find(x=>x.id===id);if(!ch||!ch.ok(me,d))return;r=ch.r;label="Challenge: "+ch.txt(d);me.stats.ch=(me.stats.ch||0)+1;addXP(50)}
  c.push(id);me.dc={[d]:c};me.cash=r2(me.cash+r);
  me.tr.unshift({t:now(),s:"",k:"r",q:0,p:0,a:r,n:label});if(me.tr.length>MAX_TR)me.tr.length=MAX_TR;
  saveMe();refresh();toast(`+${money(r,0)}! ${label}`);
}
function dailyUpkeep(){
  const me=S.me;if(!me||S.mode==="connecting")return;let changed=false;const d=today();
  if(me.ld!==d){
    me.streak=me.ld===d-1?(me.streak||0)+1:1;me.ld=d;const bonus=Math.min(me.streak,7)*50;
    me.cash=r2(me.cash+bonus);me.tr.unshift({t:now(),s:"",k:"r",q:0,p:0,a:bonus,n:`Day ${me.streak} login bonus`});
    changed=true;toast(`🔥 Day ${me.streak} streak! +${money(bonus,0)} login bonus`);
  }
  const last=me.dv||me.joined||now();const days=Math.floor((now()-last)/DAY);
  if(days>=1){
    let pay=0;for(const [s,x] of Object.entries(me.h)){const st=SEEDED[s];if(st&&st.div>0)pay+=x[0]*price(st)*st.div/100/52*Math.min(days,7)}
    pay=r2(pay);me.dv=last+days*DAY;changed=true;
    if(pay>0){me.cash=r2(me.cash+pay);me.stats.div=r2((me.stats.div||0)+pay);me.tr.unshift({t:now(),s:"",k:"d",q:0,p:0,a:pay,n:"Dividends"});toast(`💸 Dividends paid: +${money(pay)}`)}
  }
  if(me.tr.length>MAX_TR)me.tr.length=MAX_TR;
  if(changed)saveMe();
}

/* ---------- persistence ---------- */
const LS="stockforge-solo-v2";
function loadSolo(){try{return JSON.parse(localStorage.getItem(LS)||"null")}catch(e){return null}}
function rawCustom(st){return {sym:st.sym,name:st.name,sec:st.sec,base:st.base,created:st.created,owner:st.owner,desc:st.desc,tech:st.tech,biz:st.biz,ev:st.ev}}
function saveSolo(){try{localStorage.setItem(LS,JSON.stringify({me:S.me,customs:Object.fromEntries(Object.entries(S.customs).map(([k,v])=>[k,rawCustom(v)]))}))}catch(e){}}
let wq=Promise.resolve();
function saveMe(){
  if(!S.me)return;
  S.me.v=(S.me.v||0)+1;
  if(S.mode!=="online"){saveSolo();return}
  const data=JSON.parse(JSON.stringify(S.me));
  wq=wq.then(()=>S.db.doc("players/"+S.uid).set(data)).catch(e=>toast("Couldn't save your account: "+(e.message||e.code)));
}
function saveStock(st){
  if(S.mode!=="online"){saveSolo();return Promise.resolve()}
  return S.db.doc("stocks/"+st.sym).set(rawCustom(st)).catch(e=>toast("Couldn't update "+st.sym+": "+(e.message||e.code)));
}
function pushEv(st,delta,shares){
  const ev=st.ev.slice();const last=ev.length?ev[ev.length-1][1]:0;
  ev.push([Math.round(now()*1000)/1000,last+delta,shares||0]);
  while(ev.length>300)ev.shift();
  st.ev=ev;
}

/* ---------- actions ---------- */
async function trade(sym,side,q,opt={}){
  const st=getSt(sym);if(!st||!S.me)return "Join the market first.";
  if(!(q>0)||q>1e7)return "Enter a valid number of shares.";
  q=r2q(q);if(q<=0)return "Enter at least 0.001 shares.";
  if(st.custom&&S.mode==="online"){
    try{const snap=await S.db.doc("stocks/"+sym).get();if(snap.exists)S.customs[sym]=toCustom(snap.data())}catch(e){}
  }
  const s2=getSt(sym);
  let p=price(s2);const down=S.Q[sym]?S.Q[sym].ch<0:false;
  if(s2.custom){const x=q/FLOAT;p=side==="buy"?p*(Math.exp(x)-1)/x:p*(1-Math.exp(-x))/x}
  p=r2(p);const total=r2(p*q);
  const me=S.me;const cur=me.h[sym]||[0,0];
  const e={t:now(),s:sym,k:side==="buy"?"b":"s",q,p,a:side==="buy"?-total:total};
  if(side==="buy"){
    if(me.cash+1e-6<total)return `That costs ${money(total)} but you have ${money(me.cash)} in cash.`;
    me.cash=r2(me.cash-total);me.h[sym]=[r2q(cur[0]+q),(cur[0]*cur[1]+total)/(cur[0]+q)];
    if(down)e.dn=1;
  }else{
    if(cur[0]+1e-9<q)return `You own ${qty(cur[0])} ${sym}, so you can't sell ${qty(q)}.`;
    me.cash=r2(me.cash+total);const left=r2q(cur[0]-q);e.pl=r2((p-cur[1])*q);
    if(left<1e-6)delete me.h[sym];else me.h[sym]=[left,cur[1]];
  }
  if(opt.lim){e.lim=1;me.stats.lim=(me.stats.lim||0)+1}
  me.tr.unshift(e);if(me.tr.length>MAX_TR)me.tr.length=MAX_TR;
  me.stats.n=(me.stats.n||0)+1;me.stats.big=Math.max(me.stats.big||0,total);
  addXP(10);
  if(s2.custom){pushEv(s2,(side==="buy"?1:-1)*q/FLOAT,q);await saveStock(s2)}
  saveMe();refresh();
  if(!opt.quiet)toast(side==="buy"?`Cha-ching! Bought ${qty(q)} ${sym} at ${money(p)}`:`Cashed out ${qty(q)} ${sym} at ${money(p)}`+(e.pl?` (${sgnMoney(e.pl)})`:""));
  return null;
}

/* limit and stop orders: checked every couple of seconds while the player has the game open */
function placeOrder(sym,side,type,q,px){
  const me=S.me;if(!me)return "Join the market first.";
  q=r2q(q);if(!(q>0))return "Enter a valid number of shares.";
  if(!(px>0))return "Enter the price that should trigger the order.";
  const p=S.Q[sym].p;
  if(type==="limit"&&side==="buy"&&px>=p)return `A buy limit must be below the current price (${money(p)}).`;
  if(type==="limit"&&side==="sell"&&px<=p)return `A sell limit must be above the current price (${money(p)}).`;
  if(type==="stop"&&side==="sell"&&px>=p)return `A stop-loss must be below the current price (${money(p)}).`;
  if(type==="stop"&&side==="buy"&&px<=p)return `A buy stop must be above the current price (${money(p)}).`;
  if(side==="sell"&&!(me.h[sym]&&me.h[sym][0]>=q))return `You don't own ${qty(q)} ${sym} to sell.`;
  if(me.o.length>=20)return "You can have up to 20 open orders. Cancel one first.";
  me.o.push({id:Math.random().toString(36).slice(2,9),s:sym,side,type,q,px:r2(px),t:now()});
  me.ol=now();saveMe();refresh();
  toast(`Order placed: ${side} ${qty(q)} ${sym} ${type==="limit"?(side==="buy"?"at or below":"at or above"):(side==="buy"?"if it rises to":"if it falls to")} ${money(px)}`);
  return null;
}
function cancelOrder(id){const me=S.me;if(!me)return;me.o=me.o.filter(o=>o.id!==id);saveMe();refresh();toast("Order cancelled.")}
let ordersBusy=false;
async function checkOrders(){
  const me=S.me;if(!me||!me.o.length||ordersBusy||S.mode==="connecting")return;
  ordersBusy=true;
  try{
    for(const o of me.o.slice()){
      const q=S.Q[o.s];if(!q)continue;const p=q.p;
      const hit=o.type==="limit"?(o.side==="buy"?p<=o.px:p>=o.px):(o.side==="buy"?p>=o.px:p<=o.px);
      if(!hit)continue;
      me.o=me.o.filter(x=>x.id!==o.id);
      const err=await trade(o.s,o.side,o.q,{lim:true,quiet:true});
      if(err){saveMe();toast(`Your ${o.type} order for ${o.s} couldn't fill: ${err}`)}
      else toast(`⚡ ${o.type==="limit"?"Limit":"Stop"} order filled: ${o.side==="buy"?"bought":"sold"} ${qty(o.q)} ${o.s}`);
    }
  }finally{ordersBusy=false}
}

async function launchStock(f){
  const sym=f.sym.trim().toUpperCase(),name=f.name.trim(),base=+f.price,desc=f.desc.trim().slice(0,200);
  if(!S.me)return "Join the market first.";
  if(!/^[A-Z][A-Z0-9]{1,5}$/.test(sym))return "Ticker must be 2–6 letters or numbers and start with a letter.";
  if(name.length<3||name.length>32)return "Company name must be 3–32 characters.";
  if(!(base>=1&&base<=1000))return "Starting price must be between $1 and $1,000.";
  if(SEEDED[sym]||S.customs[sym])return `${sym} is already listed. Pick another ticker.`;
  if(S.me.cash<LIST_FEE)return `The listing fee is ${money(LIST_FEE)}.`;
  const d={sym,name,sec:f.sec,base,created:now(),owner:myId(),desc,
    tech:f.type==="tech"?{cores:1,cooling:1,power:1}:null,biz:f.type==="tech"?null:{marketing:1,staff:1,factory:1},ev:[]};
  if(S.mode==="online"){
    try{const ex=await S.db.doc("stocks/"+sym).get();if(ex.exists)return `${sym} was just taken by another player.`;
      await S.db.doc("stocks/"+sym).set(d)}catch(e){return "Couldn't list the stock: "+(e.message||e.code)}
  }
  S.customs[sym]=toCustom(d);
  S.me.cash=r2(S.me.cash-LIST_FEE);
  S.me.tr.unshift({t:now(),s:sym,k:"f",q:0,p:0,a:-LIST_FEE,n:"Listing fee"});
  addXP(75);saveMe();computeQuotes();
  return null;
}
async function upgrade(sym,type){
  const st=getSt(sym);if(!st||!st.custom||st.owner!==myId())return;
  const lv=upLevels(st);if(!(type in lv))return;
  const l=lv[type];if(l>=10){toast("Already at max level.");return}
  const cost=upCost(l);if(S.me.cash<cost){toast(`You need ${money(cost,0)} for this upgrade.`);return}
  if(S.mode==="online"){try{const s=await S.db.doc("stocks/"+sym).get();if(s.exists)S.customs[sym]=toCustom(s.data())}catch(e){}}
  const s2=getSt(sym);const key=s2.tech?"tech":"biz";
  s2[key]=Object.assign({},s2[key],{[type]:s2[key][type]+1});
  const rating=Object.entries(s2[key]).reduce((a,[k,v])=>a+v*(UPW[k]||1),0);
  pushEv(s2,Math.log(1+.008+rating*.0004),0);
  await saveStock(s2);S.customs[sym]=toCustom(rawCustom(s2));
  S.me.cash=r2(S.me.cash-cost);
  const nm=(UPG.tech[type]||UPG.biz[type])[0];
  S.me.tr.unshift({t:now(),s:sym,k:"f",q:0,p:0,a:-cost,n:nm+" upgrade"});
  addXP(25);saveMe();refresh();toast(`${nm} upgraded to level ${l+1}`);
}

/* battles */
async function sendBattle(opp,mine,theirs,dur){
  if(S.mode!=="online")return "Battles need an account on the shared market.";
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
function resetAccount(){
  if(!S.me)return;const old=S.me;
  const p=newPlayer(old.handle);p.xp=old.xp;p.ach=old.ach;p.stats=Object.assign({},old.stats);p.ld=old.ld;p.streak=old.streak;p.v=old.v;p.dc=old.dc;
  S.me=p;saveMe();refresh();toast("Fresh start! You've got $10,000 again.");
}

/* ---------- charts ---------- */
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()}
function drawChart(wrap,pts,opts={}){
  let cv=wrap.querySelector("canvas");
  if(!cv){cv=document.createElement("canvas");wrap.appendChild(cv);const tip=document.createElement("div");tip.className="tip";tip.hidden=true;wrap.appendChild(tip);
    const off=()=>{wrap.querySelector(".tip").hidden=true;wrap._hx=null;paint(wrap)};
    cv.addEventListener("mousemove",e=>hover(wrap,e));cv.addEventListener("mouseleave",off);
    cv.addEventListener("touchmove",e=>hover(wrap,e.touches[0]),{passive:true});cv.addEventListener("touchend",off)}
  wrap._pts=pts;wrap._opts=opts;paint(wrap);
}
function paint(wrap){
  const cv=wrap.querySelector("canvas"),pts=wrap._pts,o=wrap._opts||{};if(!cv||!pts||pts.length<2)return;
  const C=o.ohlc,dpr=window.devicePixelRatio||1,W=wrap.clientWidth,H=wrap.clientHeight;
  cv.width=W*dpr;cv.height=H*dpr;const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  const padL=8,padR=62,padT=10,padB=22,volH=o.vols?(H-padT-padB)*.18:0,plotB=H-padB-volH-(volH?4:0);
  let mn=1/0,mx=-1/0;const see=v=>{if(v<mn)mn=v;if(v>mx)mx=v};
  if(C)C.forEach(k=>{see(k[1]);see(k[2])});else pts.forEach(p=>see(p[1]));
  if(o.base!==undefined)see(o.base);if(o.cmp)o.cmp.forEach(p=>see(p[1]));
  const pad=(mx-mn)*.08||mx*.01||1;mn-=pad;mx+=pad;
  const N=pts.length,x=i=>padL+(W-padL-padR)*(C?(i+.5)/N:i/(N-1)),y=v=>padT+(plotB-padT)*(1-(v-mn)/(mx-mn));
  wrap._x=x;wrap._geom={padL,padR,W,C:!!C};
  const up=pts[N-1][1]>=(C?C[0][0]:pts[0][1]),upc=css("--up"),dnc=css("--down"),col=up?upc:dnc,line=css("--line"),muted=css("--muted");
  c.font="11px "+css("--f-mono");c.fillStyle=muted;c.strokeStyle=line;c.lineWidth=1;
  for(let i=0;i<=4;i++){const v=mn+(mx-mn)*i/4,yy=Math.round(y(v))+.5;c.beginPath();c.moveTo(padL,yy);c.lineTo(W-padR,yy);c.stroke();c.fillText(o.fmt?o.fmt(v):v.toFixed(2),W-padR+6,yy+4)}
  const span=pts[N-1][0]-pts[0][0];
  for(let i=0;i<=4;i++){const idx=Math.round((N-1)*i/4),d=new Date(pts[idx][0]*1000);
    const lab=span<=DAY*1.01?d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"}):span<=DAY*40?d.toLocaleDateString([], {month:"short",day:"numeric"}):d.toLocaleDateString([], {month:"short",year:"2-digit"});
    const tw=c.measureText(lab).width;let xx=x(idx)-tw/2;xx=Math.max(padL,Math.min(W-padR-tw,xx));c.fillText(lab,xx,H-6)}
  if(o.base!==undefined&&!C){c.setLineDash([4,4]);c.strokeStyle=muted;const yy=y(o.base);c.beginPath();c.moveTo(padL,yy);c.lineTo(W-padR,yy);c.stroke();c.setLineDash([])}
  if(o.vols){const vm=Math.max(...o.vols)||1,bw=Math.max(1,(W-padL-padR)/N*.7);
    o.vols.forEach((v,i)=>{const h=v/vm*volH,green=C?C[i][3]>=C[i][0]:(i===0||pts[i][1]>=pts[i-1][1]);c.fillStyle=(green?upc:dnc)+"55";c.fillRect(x(i)-bw/2,H-padB-h,bw,h)})}
  if(C){
    const cw=Math.max(1.5,(W-padL-padR)/N*.62);
    C.forEach((k,i)=>{const g=k[3]>=k[0],cc=g?upc:dnc,xx=x(i);c.strokeStyle=cc;c.fillStyle=cc;c.lineWidth=1;
      c.beginPath();c.moveTo(Math.round(xx)+.5,y(k[1]));c.lineTo(Math.round(xx)+.5,y(k[2]));c.stroke();
      const top=y(Math.max(k[0],k[3])),bot=y(Math.min(k[0],k[3]));c.fillRect(xx-cw/2,top,cw,Math.max(1,bot-top))});
  }else{
    const g=c.createLinearGradient(0,padT,0,plotB);g.addColorStop(0,col+"44");g.addColorStop(1,col+"00");
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(x(i),y(p[1])):c.moveTo(x(i),y(p[1])));
    c.lineTo(x(N-1),plotB);c.lineTo(x(0),plotB);c.closePath();c.fillStyle=g;c.fill();
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(x(i),y(p[1])):c.moveTo(x(i),y(p[1])));c.strokeStyle=col;c.lineWidth=2;c.lineJoin="round";c.stroke();
    c.fillStyle=col;c.beginPath();c.arc(x(N-1),y(pts[N-1][1]),3.5,0,7);c.fill();
  }
  if(o.ma){const k=Math.max(3,Math.round(N/12));c.strokeStyle=css("--warn");c.lineWidth=1.6;c.beginPath();let st=false;
    for(let i=k-1;i<N;i++){let s=0;for(let j=i-k+1;j<=i;j++)s+=pts[j][1];const v=s/k;if(!st){c.moveTo(x(i),y(v));st=true}else c.lineTo(x(i),y(v))}c.stroke()}
  if(o.cmp){c.strokeStyle=css("--ink")+"99";c.setLineDash([5,4]);c.lineWidth=1.4;c.beginPath();o.cmp.forEach((p,i)=>i?c.lineTo(x(i),y(p[1])):c.moveTo(x(i),y(p[1])));c.stroke();c.setLineDash([])}
  if(wrap._hx!=null){const i=wrap._hx;c.strokeStyle=muted;c.lineWidth=1;c.setLineDash([3,3]);c.beginPath();c.moveTo(x(i),padT);c.lineTo(x(i),plotB);c.stroke();c.setLineDash([]);
    if(!C){c.fillStyle=col;c.beginPath();c.arc(x(i),y(pts[i][1]),4,0,7);c.fill()}}
}
function hover(wrap,e){
  const cv=wrap.querySelector("canvas"),r=cv.getBoundingClientRect(),pts=wrap._pts;if(!pts)return;
  const {padL,padR,W,C}=wrap._geom,N=pts.length;
  let i=C?Math.floor((e.clientX-r.left-padL)/(W-padL-padR)*N):Math.round((e.clientX-r.left-padL)/(W-padL-padR)*(N-1));
  i=Math.max(0,Math.min(N-1,i));
  wrap._hx=i;paint(wrap);const tip=wrap.querySelector(".tip");const p=pts[i],d=new Date(p[0]*1000),o=wrap._opts;
  const f=o.fmt||(v=>money(v));const when=d.toLocaleString([], {month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
  if(o.ohlc){const k=o.ohlc[i];tip.textContent=`O ${f(k[0])}  H ${f(k[1])}  L ${f(k[2])}  C ${f(k[3])} · ${when}`}
  else tip.textContent=f(p[1])+(o.cmp?`  ·  SF100 ${pct(o.cmp[i][1]/o.cmp[0][1]-1)}`:"")+"  ·  "+when;
  tip.hidden=false;tip.style.left=Math.max(120,Math.min(W-120,wrap._x(i)))+"px";tip.style.top="18px";
}
const RANGES={"1H":[3600,120],"1D":[86400,144],"1W":[604800,168],"1M":[2592000,180],"3M":[7776000,180],"1Y":[31536000,220]};
function series(fn,range,minT){const [span,n]=RANGES[range];const t1=now();let t0=t1-span;if(minT&&t0<minT)t0=minT;const out=[];for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;out.push([t,fn(t)])}return out}
function candles(st,range,minT){
  const [span]=RANGES[range];const n=range==="1H"?30:60;const t1=now();let t0=t1-span;if(minT&&t0<minT)t0=minT;
  const dt=(t1-t0)/n,pts=[],C=[],vols=[];
  for(let i=0;i<n;i++){let o=price(st,t0+i*dt),h=o,l=o,c=o;
    for(let j=1;j<=6;j++){const v=price(st,t0+i*dt+dt*j/6);if(v>h)h=v;if(v<l)l=v;c=v}
    pts.push([t0+(i+1)*dt,c]);C.push([o,h,l,c]);vols.push(Math.abs(c-o)/o*80+.4+rnd(st.seed+i,Math.floor(t0/dt))*.6)}
  return {pts,C,vols};
}
function lineVols(st,pts){return pts.map((p,i)=>i?Math.abs(p[1]-pts[i-1][1])/p[1]*200+.4+rnd(st.seed,i+Math.floor(pts[0][0]/600))*.6:1)}
function rangeBtns(cur,attr){return `<div class="ranges" role="group" aria-label="Chart range">${Object.keys(RANGES).map(r=>`<button data-${attr}="${r}" aria-pressed="${r===cur}">${r}</button>`).join("")}</div>`}

/* ---------- headlines ---------- */
const NEWS_UP=["{n} jumps as analysts lift price targets","{n} rallies on upbeat guidance","Buyers pile into {n}","{n} climbs after landing a major contract","{n} gains as momentum builds"];
const NEWS_DN=["{n} slides after a cautious outlook","{n} falls as a key customer delays orders","Sellers hit {n} after an analyst downgrade","{n} drops on rising cost concerns","{n} under pressure as rivals cut prices"];
const NEWS_FLAT=["{n} trades sideways ahead of its investor day","{n} holds steady as volume thins out","{n} names a new board member","Options traders eye {n} into next week"];
function stockNews(st,count=5){
  const out=[];const t=now();
  for(let d=0;d<count;d++){
    const t1=t-d*DAY*.9-3600*(rnd(st.seed,d)*6),t0=t1-DAY;
    if(st.custom&&t0<st.created)break;
    const ch=price(st,t1)/price(st,t0)-1;
    const pool=ch>.012?NEWS_UP:ch<-.012?NEWS_DN:NEWS_FLAT;
    out.push({t:t1,txt:pool[Math.floor(rnd(st.seed+d,Math.floor(t1/DAY))*pool.length)].replace("{n}",st.name),ch,sym:st.sym});
  }
  if(!st.custom){const e=lastEarn(st,t);if(e&&t-e.t<20*DAY)out.push({t:e.t,txt:`${st.name} ${e.j>=0?"beats":"misses"} earnings expectations`,ch:Math.exp(e.j)-1,sym:st.sym,earn:1})}
  return out.sort((a,b)=>b.t-a.t);
}
function recentEarnings(days){const t=now(),out=[];for(const st of SEEDED_LIST){const e=lastEarn(st,t);if(e&&t-e.t<days*DAY)out.push({st,e})}return out.sort((a,b)=>b.e.t-a.e.t)}
function upcomingEarnings(days){const t=now(),out=[];for(const st of SEEDED_LIST){const e=nextEarn(st,t);if(e.t>t&&e.t-t<days*DAY)out.push({st,e})}return out.sort((a,b)=>a.e.t-b.e.t)}
function evImpact(e){const t1=Math.min(now(),e.ts+3*3600);let a=0,b=0;for(const s of SEEDED_LIST)if(s.sec===e.sec){a+=s.sh*price(s,t1);b+=s.sh*price(s,e.ts-60)}return a/b-1}

/* ---------- views ---------- */
const TABS=[["dashboard","Dashboard"],["markets","Markets"],["news","News"],["heatmap","Heatmap"],["stock","Trade"],["portfolio","Portfolio"],["goals","Challenges"],["launch","Launch a stock"],["battles","Battles"],["leaders","Leaderboard"],["help","How to play"]];
function renderTabs(){
  const pending=Object.values(S.battles).some(b=>b.status==="pending"&&b.b===S.uid);
  const dot=k=>(k==="battles"&&pending)||(k==="goals"&&claimable(S.me)>0)?'<span class="dot" aria-label="Something waiting"></span>':"";
  $("tabs").innerHTML=TABS.map(([k,l])=>`<button class="tab" data-go="${k}" aria-current="${S.view===k?"page":"false"}">${l}${dot(k)}</button>`).join("");
}
function go(v,arg){
  if(v==="stock"&&arg)S.sel=arg;
  if(v==="trader"&&arg)S.prof=arg;
  if(!V[v])v="dashboard";
  S.view=v;
  const h=v==="stock"?"s-"+S.sel:v==="trader"?"t-"+S.prof:v;
  if(location.hash.slice(1)!==h)history.replaceState(null,"","#"+h);
  renderTabs();$("main").innerHTML=V[v].html();V[v].after&&V[v].after();V[v].tick();
  window.scrollTo({top:0});
}
function fromHash(){
  const h=location.hash.slice(1);
  if(h.startsWith("s-")){const s=h.slice(2).toUpperCase();if(getSt(s)||!S.customsLoaded){S.sel=s;return "stock"}}
  if(h.startsWith("t-")){S.prof=h.slice(2);return "trader"}
  return V[h]&&h!=="trader"?h:"dashboard";
}
function refresh(){computeQuotes();header();renderTabs();V[S.view].tick()}

function header(){
  const t=now(),iv=indexAt(t),ip=indexAt(t-DAY),ch=iv/ip-1;
  $("h-idx").innerHTML=`${iv.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})} <span style="color:${ch>=0?"#20d99a":"#ff647c"}">${pct(ch)}</span>`;
  const m=$("mode");m.className="pill "+(S.mode==="online"?"live":S.mode==="solo"?"solo":"");
  m.querySelector("span").textContent=S.mode==="online"?"Live multiplayer":S.mode==="solo"?"Solo mode":"Connecting";
  const n=$("h-name");
  if(S.me){const l=levelOf(S.me.xp);n.textContent=`${S.me.handle} · Lv ${l}`;n.dataset.prof=myId();n.title="Your profile";$("h-nw").textContent=money(netWorth(S.me))}
  else{n.textContent="Not trading yet";delete n.dataset.prof;$("h-nw").textContent="—"}
  const list=Object.values(ALL()).sort((a,b)=>(S.Q[b.sym]?S.Q[b.sym].cap:0)-(S.Q[a.sym]?S.Q[a.sym].cap:0)).slice(0,40);
  const html=list.map(st=>{const q=S.Q[st.sym];return `<span data-sym="${esc(st.sym)}"><b>${esc(st.sym)}</b>${q.p.toFixed(2)} <span class="${cls(q.ch)}">${q.ch>=0?"▲":"▼"}${Math.abs(q.ch*100).toFixed(2)}%</span></span>`}).join("");
  const tape=$("tape");if(tape._h!==html){tape._h=html;tape.innerHTML=html+html}
}
function joinCard(){
  if(S.me)return "";
  if(S.mode==="connecting")return `<div class="banner">Warming up the money printer…</div>`;
  return `<div class="banner">You're just window shopping right now. <button class="btn sm" data-act="join">Grab your free $10,000</button></div>`;
}
const kv=(a,b)=>`<div class="kv"><span>${a}</span><span>${b}</span></div>`;
const statCards=arr=>arr.map(([l,v,s])=>`<div class="panel stat"><div class="eyebrow">${l}</div><div class="v">${v}</div><div class="s">${s}</div></div>`).join("");
function breakingHtml(){
  const e=pastEvents(1)[0];if(!e||now()-e.ts>8*3600)return "";
  const imp=evImpact(e);
  return `<div class="breaking ${e.up?"good":"bad"}"><span class="tag">Breaking</span><b>${esc(e.txt)}</b><span class="muted">${SECT[e.sec][0]} · ${ago(e.ts)}</span><span class="num ${cls(imp)}">${pct(imp,1)}</span><button class="btn ghost sm" data-go="news">All news</button></div>`;
}
function liStock(st,right){return `<div class="li click" data-sym="${esc(st.sym)}">${logoTile(st)}<div class="grow"><b>${esc(st.sym)}</b><small>${esc(st.name)}</small></div><div style="text-align:right">${right}</div></div>`}

const V={};
/* dashboard */
V.dashboard={
  html:()=>`${joinCard()}<div id="d-break"></div>
  <div class="grid g-4" id="d-stats"></div>
  <div class="grid g-main" style="margin-top:16px">
    <div class="stack">
      <section class="panel"><div class="ph"><div><div class="eyebrow">SF100 · all 110 listed companies</div><h2 id="d-idx">Market index</h2></div>${rangeBtns(S.dashRange,"drange")}</div><div class="chart" id="d-chart"></div></section>
      <div class="grid g-3">
        <section class="panel"><div class="ph"><h3>Top gainers</h3><span class="eyebrow">24h</span></div><div class="list" id="d-gain"></div></section>
        <section class="panel"><div class="ph"><h3>Top losers</h3><span class="eyebrow">24h</span></div><div class="list" id="d-lose"></div></section>
        <section class="panel"><div class="ph"><h3>Most active</h3><span class="eyebrow">volume</span></div><div class="list" id="d-act"></div></section>
      </div>
      <section class="panel"><div class="ph"><h2>Your positions</h2><button class="btn ghost sm" data-go="portfolio">Open portfolio</button></div><div id="d-hold"></div></section>
    </div>
    <div class="stack">
      <section class="panel" id="d-goals"></section>
      <section class="panel"><div class="ph"><h2>Sectors</h2><span class="eyebrow">24h change</span></div><div id="d-sec"></div></section>
      <section class="panel"><div class="ph"><h2>Watchlist</h2></div><div class="list" id="d-watch"></div></section>
      <section class="panel"><div class="ph"><h2>Earnings this week</h2><button class="btn ghost sm" data-go="news">Calendar</button></div><div class="list" id="d-earn"></div></section>
      <section class="panel"><div class="ph"><h2>Trading floor</h2><span class="eyebrow">${S.mode==="online"?"all players":"your trades"}</span></div><div class="list" id="d-feed"></div></section>
    </div>
  </div>`,
  tick(){
    const me=S.me,t=now();
    $("d-break").innerHTML=breakingHtml();
    if(me){
      const nw=netWorth(me);let inv=0;for(const [s,x] of Object.entries(me.h))if(S.Q[s])inv+=x[0]*S.Q[s].p;
      const d1=valueHistory(me,t-DAY,t,1)[0][1];
      $("d-stats").innerHTML=statCards([["Net worth",money(nw),`<span class="${cls(nw-START_CASH)}">${sgnMoney(nw-START_CASH)} all time</span>`],
        ["Cash",money(me.cash),`<span class="muted">Buying power</span>`],["Invested",money(inv),`<span class="muted">${Object.keys(me.h).length} positions · ${me.o.length} open orders</span>`],
        ["Today",sgnMoney(nw-d1),`<span class="${cls(nw-d1)}">${pct(nw/d1-1)} in 24h</span>`]]);
    }else $("d-stats").innerHTML="";
    const iv=indexAt(t),pts=series(x=>indexAt(x),S.dashRange);
    $("d-idx").innerHTML=`${iv.toFixed(2)} <span class="${cls(iv/pts[0][1]-1)}" style="font-size:15px">${pct(iv/pts[0][1]-1)}</span>`;
    drawChart($("d-chart"),pts,{fmt:v=>v.toFixed(0),base:pts[0][1]});
    const all=Object.values(ALL()).map(s=>({st:s,q:S.Q[s.sym]}));
    const by=f=>all.slice().sort(f).slice(0,5);
    const right=o=>`<div class="num">${money(o.q.p)}</div><small class="num ${cls(o.q.ch)}">${pct(o.q.ch)}</small>`;
    $("d-gain").innerHTML=by((a,b)=>b.q.ch-a.q.ch).map(o=>liStock(o.st,right(o))).join("");
    $("d-lose").innerHTML=by((a,b)=>a.q.ch-b.q.ch).map(o=>liStock(o.st,right(o))).join("");
    $("d-act").innerHTML=by((a,b)=>b.q.vol*b.q.p-a.q.vol*a.q.p).map(o=>liStock(o.st,`<div class="num">${money(o.q.p)}</div><small class="num muted">${big(o.q.vol)} sh</small>`)).join("");
    $("d-goals").innerHTML=goalsMini();
    const secs=SECS.map(k=>{let a=0,b=0;for(const s of SEEDED_LIST)if(s.sec===k){a+=S.Q[s.sym].p*s.sh;b+=S.Q[s.sym].prev*s.sh}return [k,a/b-1]}).sort((a,b)=>b[1]-a[1]);
    const mx=Math.max(.005,...secs.map(s=>Math.abs(s[1])));
    $("d-sec").innerHTML=secs.map(([k,c])=>{const w=Math.abs(c)/mx*50;return `<div class="secbar"><span>${SECT[k][0]}</span><span class="track"><i style="left:${c>=0?50:50-w}%;width:${w}%;background:var(${c>=0?"--up":"--down"})"></i></span><span class="num ${cls(c)}" style="text-align:right">${pct(c)}</span></div>`}).join("");
    const w=(me?me.w:["FRGE","SYNA","RIDE"]).filter(getSt);
    $("d-watch").innerHTML=w.length?w.map(s=>{const st=getSt(s),q=S.Q[s];return `<div class="li click" data-sym="${esc(s)}">${logoTile(st)}<div class="grow"><b>${esc(s)}</b><small>${esc(st.name)}</small></div>${sparkSvg(S.spark[s],64,22)}<div style="text-align:right;min-width:80px"><div class="num">${money(q.p)}</div><small class="num ${cls(q.ch)}">${pct(q.ch)}</small></div></div>`}).join(""):`<div class="empty">Star stocks in Markets to watch them here.</div>`;
    const up=upcomingEarnings(7).slice(0,5);
    $("d-earn").innerHTML=up.length?up.map(({st,e})=>liStock(st,`<div class="num">${dateStr(e.t)}</div><small class="muted">${until(e.t)}</small>`)).join(""):`<div class="empty">No earnings in the next week.</div>`;
    $("d-feed").innerHTML=feedHtml(8);
    $("d-hold").innerHTML=holdTable(me,5);
  }
};
function goalsMini(){
  const me=S.me;if(!me)return `<h2>Daily challenges</h2><div class="empty">Join to get 3 new challenges every day.</div>`;
  const d=today(),c=claimedToday(me),l=levelOf(me.xp);
  return `<div class="ph"><h2>Daily challenges</h2><button class="btn ghost sm" data-go="goals">All goals</button></div>
    <div class="lvl"><span class="lvb">Lv ${l}</span><div class="grow"><b>${titleOf(l)}</b><div class="xpbar"><i style="width:${((me.xp-xpFor(l))/(xpFor(l+1)-xpFor(l))*100).toFixed(1)}%"></i></div></div><span class="muted num" style="font-size:12px">🔥 ${me.streak||0}d</span></div>
    ${todaysChallenges().map(ch=>{const done=ch.ok(me,d),got=c.includes(ch.id);return `<div class="li"><span class="chk ${got?"got":done?"done":""}">${got?"✓":done?"!":""}</span><div class="grow" style="font-size:13.5px">${esc(ch.txt(d))}</div>${got?`<small class="muted">Claimed</small>`:done?`<button class="btn sm" data-claim="${ch.id}">+${money(ch.r,0)}</button>`:`<small class="num muted">+${money(ch.r,0)}</small>`}</div>`}).join("")}`;
}
function feedHtml(n,sym){
  const rows=[];
  const src=S.mode==="online"?Object.entries(S.players):S.me?[[myId(),S.me]]:[];
  for(const [uid,p] of src)for(const e of (p.tr||[]).slice(0,40))if((e.k==="b"||e.k==="s")&&(!sym||e.s===sym))rows.push({...e,uid});
  rows.sort((a,b)=>b.t-a.t);
  if(!rows.length)return `<div class="empty">${sym?"No player trades in "+esc(sym)+" yet.":"Dead quiet in here. Make the first trade."}</div>`;
  return rows.slice(0,n).map(e=>`<div class="li ${sym?"":"click"}" ${sym?"":`data-sym="${esc(e.s)}"`}><span class="tag" style="color:var(${e.k==="b"?"--up":"--down"})">${e.k==="b"?"BUY":"SELL"}</span><div class="grow"><b>${sym?profLink(e.uid):esc(e.s)}</b><small>${sym?"":profLink(e.uid)+" · "}${qty(e.q)} sh @ ${money(e.p)}${e.lim?" · auto order":""}</small></div><small class="muted num">${ago(e.t)}</small></div>`).join("");
}
function holdTable(p,limit){
  if(!p)return `<div class="empty">Join the market to start building a portfolio.</div>`;
  const rows=Object.entries(p.h||{}).filter(([s])=>getSt(s)&&S.Q[s]).map(([s,x])=>{const q=S.Q[s];return {s,st:getSt(s),q:x[0],avg:x[1],p:q.p,v:x[0]*q.p,pl:(q.p-x[1])*x[0],ch:q.ch}}).sort((a,b)=>b.v-a.v);
  if(!rows.length)return `<div class="empty">Nothing here yet. Go find a stock you like the look of in Markets.</div>`;
  const tot=rows.reduce((a,r)=>a+r.v,0);
  return `<div class="tw"><table><thead><tr><th class="l">Stock</th><th>Shares</th><th>Avg cost</th><th>Price</th><th>Today</th><th>Value</th><th>P/L</th><th class="l">Weight</th></tr></thead><tbody>${
    rows.slice(0,limit||999).map(r=>`<tr class="row" data-sym="${esc(r.s)}"><td class="l"><div class="tk">${logoTile(r.st)}<span><b>${esc(r.s)}</b><small>${esc(r.st.name)}</small></span></div></td><td>${qty(r.q)}</td><td>${money(r.avg)}</td><td>${money(r.p)}</td><td class="${cls(r.ch)}">${pct(r.ch)}</td><td>${money(r.v)}</td><td class="${cls(r.pl)}">${sgnMoney(r.pl)}<br><small>${pct(r.p/r.avg-1)}</small></td><td class="l"><div class="alloc"><i style="width:${(r.v/tot*100).toFixed(1)}%"></i></div><small class="muted">${(r.v/tot*100).toFixed(1)}%</small></td></tr>`).join("")
  }</tbody></table></div>`;
}
function ordersHtml(sym){
  const me=S.me;if(!me)return "";
  const os=me.o.filter(o=>!sym||o.s===sym);
  if(!os.length)return `<div class="empty">No open orders${sym?" for "+esc(sym):""}. Pick Limit or Stop on the trade ticket to set one up.</div>`;
  return os.map(o=>{const q=S.Q[o.s];const gap=q?(o.px/q.p-1):0;return `<div class="li"><span class="tag" style="color:var(${o.side==="buy"?"--up":"--down"})">${o.type==="limit"?"LIMIT":"STOP"}</span><div class="grow"><b>${o.side==="buy"?"Buy":"Sell"} ${qty(o.q)} ${esc(o.s)}</b><small>${o.type==="limit"?(o.side==="buy"?"when it drops to":"when it rises to"):(o.side==="buy"?"if it climbs to":"if it falls to")} ${money(o.px)} · ${pct(gap,1)} away</small></div><button class="btn ghost sm" data-cancel="${esc(o.id)}">Cancel</button></div>`}).join("");
}

/* markets */
V.markets={
  html:()=>`${joinCard()}<div class="ph"><div><div class="eyebrow">Forge Exchange · ${Object.keys(ALL()).length} listed</div><h1>Markets</h1></div>
    <input class="in" id="m-q" type="search" placeholder="Search ticker or company" value="${esc(S.q)}" style="max-width:300px" aria-label="Search stocks"></div>
    <div class="chips" style="margin-bottom:12px" id="m-chips"></div>
    <section class="panel" style="padding:6px 6px 0"><div class="tw" id="m-table"></div></section>`,
  after(){$("m-q").addEventListener("input",e=>{S.q=e.target.value;V.markets.tick()})},
  tick(){
    const chips=[["ALL","All"],["WATCH","★ Watchlist"],["OWNED","I own"],["COMMUNITY","Community"],["DIV","Pays dividends"],["EARN","Earnings soon"]].concat(SECS.map(k=>[k,SECT[k][0]]));
    $("m-chips").innerHTML=chips.map(([k,l])=>`<button class="chip" data-filter="${k}" aria-pressed="${S.filter===k}">${l}</button>`).join("");
    const q=S.q.trim().toLowerCase();const w=S.me?S.me.w:[],own=S.me?S.me.h:{},t=now();
    let list=Object.values(ALL()).filter(st=>{
      const f=S.filter;
      if(f==="WATCH"&&!w.includes(st.sym))return false;
      if(f==="OWNED"&&!own[st.sym])return false;
      if(f==="COMMUNITY"&&!st.custom)return false;
      if(f==="DIV"&&!(st.div>0))return false;
      if(f==="EARN"&&(st.custom||nextEarn(st,t).t-t>7*DAY))return false;
      if(SECT[f]&&(st.sec!==f||st.custom))return false;
      return !q||st.sym.toLowerCase().includes(q)||st.name.toLowerCase().includes(q);
    });
    const [k,d]=S.sort;const val=st=>{const x=S.Q[st.sym];return k==="sym"?st.sym:k==="p"?x.p:k==="ch"?x.ch:k==="vol"?x.vol:k==="pe"?(st.pe||1e9):k==="div"?st.div:x.cap};
    list.sort((a,b)=>{const A=val(a),B=val(b);return (A>B?1:A<B?-1:0)*d});
    const th=(key,l,c="")=>`<th class="sort ${c}" data-sort="${key}">${l}${S.sort[0]===key?(S.sort[1]>0?" ▲":" ▼"):""}</th>`;
    $("m-table").innerHTML=list.length?`<table><thead><tr>${th("sym","Company","l")}${th("p","Price")}${th("ch","24h")}<th>Last 24h</th>${th("vol","Volume")}${th("cap","Mkt cap")}${th("pe","P/E")}${th("div","Yield")}<th>Earnings</th><th></th></tr></thead><tbody>${
      list.map(st=>{const x=S.Q[st.sym];const ne=st.custom?null:nextEarn(st,t);return `<tr class="row" data-sym="${esc(st.sym)}"><td class="l"><div class="tk">${logoTile(st)}<span><b>${esc(st.sym)}${own[st.sym]?' <span class="tag ember">owned</span>':""}</b><small>${esc(st.name)}${st.custom?' · <span class="tag ember">community</span>':""}</small></span></div></td><td>${money(x.p)}</td><td><span class="chg ${cls(x.ch)}">${pct(x.ch)}</span></td><td>${sparkSvg(S.spark[st.sym])}</td><td>${big(x.vol)}</td><td>${big(x.cap)}</td><td>${st.pe?st.pe.toFixed(1):"—"}</td><td>${st.div?st.div.toFixed(2)+"%":"—"}</td><td class="muted">${ne?until(ne.t):"—"}</td><td><button class="star" data-star="${esc(st.sym)}" aria-pressed="${w.includes(st.sym)}" aria-label="Watch ${esc(st.sym)}">★</button></td></tr>`}).join("")
    }</tbody></table>`:`<div class="empty" style="padding:20px">No stocks match. Try another search or filter.</div>`;
  }
};

/* news */
V.news={
  html:()=>`<div class="ph"><div><div class="eyebrow">What's moving the market</div><h1>News</h1></div></div>
    <div class="grid g-main"><div class="stack">
      <section class="panel"><div class="ph"><h2>Breaking news</h2><span class="eyebrow">moves whole sectors</span></div><div class="list news" id="n-ev"></div></section>
      <section class="panel"><div class="ph"><h2>Headlines</h2></div><div class="list news" id="n-head"></div></section>
    </div><div class="stack">
      <section class="panel"><div class="ph"><h2>Earnings reports</h2><span class="eyebrow">last 5 days</span></div><div class="list" id="n-rep"></div></section>
      <section class="panel"><div class="ph"><h2>Earnings calendar</h2><span class="eyebrow">next 7 days</span></div><div class="list" id="n-cal"></div></section>
    </div></div>`,
  tick(){
    $("n-ev").innerHTML=pastEvents(14).map(e=>{const imp=evImpact(e);return `<div class="li"><time>${ago(e.ts)}</time><div class="grow"><b style="font-family:var(--f-body);font-size:14px">${esc(e.txt)}</b><small>${SECT[e.sec][0]} sector</small></div><span class="chg ${cls(imp)} num">${pct(imp,1)}</span></div>`}).join("")||`<div class="empty">Quiet day so far.</div>`;
    const all=SEEDED_LIST.concat(Object.values(S.customs)).map(s=>({st:s,q:S.Q[s.sym]})).sort((a,b)=>Math.abs(b.q.ch)-Math.abs(a.q.ch)).slice(0,12);
    $("n-head").innerHTML=all.flatMap(o=>stockNews(o.st,1)).sort((a,b)=>b.t-a.t).map(n=>`<div class="li click" data-sym="${esc(n.sym)}"><time>${ago(n.t)}</time><div class="grow" style="font-size:14px">${esc(n.txt)}</div><span class="num ${cls(n.ch)}" style="font-size:12.5px">${pct(n.ch,1)}</span></div>`).join("");
    const rep=recentEarnings(5);
    $("n-rep").innerHTML=rep.length?rep.slice(0,12).map(({st,e})=>liStock(st,`<span class="tag ${e.j>=0?"ember":""}" style="${e.j<0?"color:var(--down)":""}">${e.j>=0?"Beat":"Missed"}</span><small class="num ${cls(e.j)}" style="display:block;margin-top:3px">${pct(Math.exp(e.j)-1,1)}</small>`)).join(""):`<div class="empty">No reports in the last few days.</div>`;
    const up=upcomingEarnings(7);
    $("n-cal").innerHTML=up.length?up.map(({st,e})=>liStock(st,`<div class="num">${dateStr(e.t)}</div><small class="muted">${until(e.t)}</small>`)).join(""):`<div class="empty">Nothing scheduled.</div>`;
  }
};

/* heatmap */
V.heatmap={
  html:()=>`<div class="ph"><div><div class="eyebrow">24h change, sized by market cap</div><h1>Heatmap</h1></div></div><div class="heat" id="hm"></div>`,
  tick(){
    const groups=SECS.map(k=>[k,SEEDED_LIST.filter(s=>s.sec===k)]);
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
    const mine=st.custom&&st.owner===myId();const tog=(k,l)=>`<button class="chip" data-ctog="${k}" aria-pressed="${!!S[k]}">${l}</button>`;
    return `${joinCard()}<div class="grid g-main">
    <div class="stack">
      <section class="panel">
        <div class="hero"><div class="tk">${logoTile(st)}<span><h1 style="font-size:24px">${esc(st.name)}</h1><small class="muted">${esc(st.sym)} · ${st.custom?"Community listing · founded by "+profLink(st.owner):SECT[st.sec][0]}</small></span></div>
        <button class="star" data-star="${esc(st.sym)}" aria-pressed="${!!(S.me&&S.me.w.includes(st.sym))}" aria-label="Watch">★ Watch</button></div>
        <div style="display:flex;align-items:baseline;gap:12px;margin:14px 0 6px;flex-wrap:wrap"><span class="bigp" id="s-p">—</span><span class="num" id="s-ch"></span></div>
        <div class="ph" style="margin-bottom:6px"><span class="muted" style="font-size:13px" id="s-rl"></span>${rangeBtns(S.range,"range")}</div>
        <div class="chart" id="s-chart"></div>
        <div class="chips" style="margin-top:10px"><div class="seg" role="group" aria-label="Chart type" style="width:auto"><button data-cmode="line" aria-pressed="${S.cmode==="line"}">Line</button><button data-cmode="candle" aria-pressed="${S.cmode==="candle"}">Candles</button></div>${tog("vol","Volume")}${tog("ma","Moving average")}${tog("cmp","vs SF100")}</div>
      </section>
      <div class="grid g-2">
        <section class="panel"><h2 style="margin-bottom:8px">Key stats</h2><div id="s-stats"></div></section>
        <section class="panel"><h2 style="margin-bottom:8px">Company</h2><p style="margin:0 0 10px">${esc(st.custom?(st.desc||"A player-founded company listed on the community board."):st.blurb+".")}</p><div id="s-about"></div></section>
      </div>
      ${st.custom?`<section class="panel"><div class="ph"><div><div class="eyebrow">${mine?"You own this company":"Founder upgrades"}</div><h2>${st.tech?"Hardware":"Business"} upgrades</h2></div><span class="tag ember" id="s-rating"></span></div><p class="muted" style="margin-top:0">${mine?"Each upgrade lifts the share price a little and makes your company steadier.":"Only the founder can buy upgrades. Higher levels mean a steadier, stronger company."}</p><div class="upg" id="s-upg"></div></section>`:
        `<section class="panel"><div class="ph"><h2>Earnings</h2><span class="eyebrow">reports every 30 days</span></div><div class="grid g-2" id="s-earn"></div></section>`}
      <section class="panel news"><h2 style="margin-bottom:6px">Headlines</h2><div class="list" id="s-news"></div></section>
    </div>
    <div class="stack">
      <section class="panel ticket"><div class="ph"><h2>Trade ${esc(st.sym)}</h2></div>
        <div class="seg side" role="group" aria-label="Side"><button data-side="buy" aria-pressed="${S.side==="buy"}">Buy</button><button data-side="sell" aria-pressed="${S.side==="sell"}">Sell</button></div>
        <label class="f">Order type</label>
        <div class="seg" role="group" aria-label="Order type"><button data-otype="market" aria-pressed="${S.otype==="market"}">Market</button><button data-otype="limit" aria-pressed="${S.otype==="limit"}">Limit</button><button data-otype="stop" aria-pressed="${S.otype==="stop"}">Stop</button></div>
        <p class="muted" id="t-help" style="font-size:12.5px;margin:6px 0 0"></p>
        <div id="t-pxw" ${S.otype==="market"?"hidden":""}><label class="f" for="t-px">Trigger price</label><input class="in num" id="t-px" type="number" min="0" step="0.01" inputmode="decimal"></div>
        <label class="f" for="t-q">Amount</label>
        <div style="display:flex;gap:8px"><input class="in num" id="t-q" type="number" min="0" step="any" inputmode="decimal" value="${S.qmode==="shares"?1:100}"><div class="seg" role="group" aria-label="Order in" style="flex:none"><button data-qmode="shares" aria-pressed="${S.qmode==="shares"}">Shares</button><button data-qmode="dollars" aria-pressed="${S.qmode==="dollars"}">Dollars</button></div></div>
        <div class="chips" style="margin-top:8px" id="t-quick"></div>
        <div style="margin-top:12px"><div class="kv"><span>Price</span><span id="t-p"></span></div><div class="kv"><span id="t-el">Estimated cost</span><span id="t-tot"></span></div><div class="kv"><span>Cash after</span><span id="t-after"></span></div></div>
        ${st.custom?`<p class="muted" style="font-size:12.5px;margin:8px 0 0">Community stocks move when people trade them. Big orders shift the price as they fill.</p>`:""}
        <button class="btn full" id="t-go" style="margin-top:12px"></button>
        <div class="msg" id="t-msg" role="status"></div>
        <div class="pos" id="t-pos"></div>
      </section>
      <section class="panel"><div class="ph"><h2>Your open orders</h2></div><div class="list" id="s-orders"></div></section>
      <section class="panel"><div class="ph"><h2>Order book</h2><span class="eyebrow">simulated depth</span></div><div id="s-book"></div></section>
      <section class="panel"><div class="ph"><h2>Player trades</h2></div><div class="list" id="s-trades"></div></section>
    </div></div>`;
  },
  after(){
    const q=$("t-q");if(!q)return;q.addEventListener("input",()=>V.stock.ticket());
    const px=$("t-px"),p0=S.Q[S.sel]?S.Q[S.sel].p:0;
    px.value=(S.otype==="market"?p0:(S.otype==="limit")===(S.side==="buy")?p0*.97:p0*1.03).toFixed(2);px.addEventListener("input",()=>V.stock.ticket());
    $("t-go").addEventListener("click",async()=>{
      const b=$("t-go");b.disabled=true;const p=S.Q[S.sel].p;let n=parseFloat($("t-q").value);
      const trig=parseFloat($("t-px").value);
      if(S.qmode==="dollars")n=n/(S.otype==="market"?p:(trig||p));
      const err=S.otype==="market"?await trade(S.sel,S.side,n):placeOrder(S.sel,S.side,S.otype,n,trig);
      b.disabled=false;
      const m=$("t-msg");if(m){m.className="msg "+(err?"err":"ok");m.textContent=err||(S.otype!=="market"?"Order saved. It fills automatically while you have StockForge open.":S.side==="buy"?"Order filled. To the moon?":"Order filled. Profits secured (hopefully).")}
    });
  },
  ticket(){
    const st=getSt(S.sel);if(!st||!$("t-q"))return;const q=S.Q[S.sel],me=S.me;
    const trig=parseFloat($("t-px").value)||q.p,ref=S.otype==="market"?q.p:trig;
    let n=parseFloat($("t-q").value)||0;let sh=S.qmode==="dollars"?n/ref:n;
    let ep=ref;if(st.custom&&sh>0&&S.otype==="market"){const x=sh/FLOAT;ep=S.side==="buy"?q.p*(Math.exp(x)-1)/x:q.p*(1-Math.exp(-x))/x}
    const tot=ep*sh;
    $("t-pxw").hidden=S.otype==="market";
    $("t-help").textContent=S.otype==="market"?"Fills right now at the current price.":
      S.otype==="limit"?(S.side==="buy"?"Buys automatically if the price drops to your trigger or lower.":"Sells automatically if the price rises to your trigger or higher."):
      (S.side==="buy"?"Buys automatically if the price climbs to your trigger (catch a breakout).":"Stop-loss: sells automatically if the price falls to your trigger, so a drop can't hurt you more.");
    $("t-p").textContent=money(q.p);$("t-el").textContent=(S.side==="buy"?"Estimated cost":"Estimated proceeds")+` (${qty(sh)} sh)`;
    $("t-tot").textContent=money(tot);
    $("t-after").textContent=me?money(me.cash+(S.side==="buy"?-tot:tot)):"—";
    const b=$("t-go");b.className="btn full "+(S.side==="buy"?"buy":"sell");
    b.textContent=!me?"Join the market to trade":S.otype==="market"?`${S.side==="buy"?"Buy":"Sell"} ${S.sel}`:`Place ${S.otype} order`;b.disabled=!me;
    const h=me&&me.h[S.sel];
    $("t-pos").innerHTML=h?`<b>Your position</b>${kv("Shares",qty(h[0]))}${kv("Avg cost",money(h[1]))}${kv("Value",money(h[0]*q.p))}${kv("Return",`<span class="${cls(q.p-h[1])}">${sgnMoney((q.p-h[1])*h[0])} (${pct(q.p/h[1]-1)})</span>`)}`:`<span class="muted">You don't own ${esc(S.sel)} yet.</span>`;
    const quick=S.side==="buy"?(S.qmode==="shares"?[1,5,10,25]:[100,500,1000,"Max"]):["25%","50%","All"];
    const qh=quick.join();if($("t-quick")._k!==qh){$("t-quick")._k=qh;$("t-quick").innerHTML=quick.map(v=>`<button class="chip" data-quick="${v}">${S.qmode==="dollars"&&typeof v==="number"?"$"+v:v}</button>`).join("")}
  },
  tick(){
    const st=getSt(S.sel);if(!st||!$("s-p"))return;const q=S.Q[S.sel],t=now();
    const minT=st.custom?st.created:0;let pts,opts={base:undefined};
    if(S.cmode==="candle"){const c=candles(st,S.range,minT);pts=c.pts;opts.ohlc=c.C;if(S.vol)opts.vols=c.vols}
    else{pts=series(x=>price(st,x),S.range,minT);opts.base=pts[0][1];if(S.vol)opts.vols=lineVols(st,pts)}
    if(S.ma)opts.ma=true;
    if(S.cmp){const i0=indexAt(pts[0][0]);opts.cmp=pts.map(p=>[p[0],indexAt(p[0])/i0*(opts.ohlc?opts.ohlc[0][0]:pts[0][1])])}
    const start=opts.ohlc?opts.ohlc[0][0]:pts[0][1],rc=q.p/start-1;
    $("s-p").textContent=money(q.p);$("s-ch").innerHTML=`<span class="${cls(rc)}">${sgnMoney(q.p-start)} (${pct(rc)})</span>`;
    $("s-rl").textContent=`Change over ${S.range}`+(st.custom&&pts[0][0]<=st.created+600?" (since listing)":"")+(S.cmp?" · dashed line = SF100":"")+(S.ma?" · yellow line = moving average":"");
    drawChart($("s-chart"),pts,opts);
    const y=[];for(let i=0;i<=52;i++)y.push(price(st,Math.max(st.created||0,t-i*604800)));
    const f=facts(st);
    $("s-stats").innerHTML=kv("Previous (24h)",money(q.prev))+kv("Day range",`${money(q.lo)} – ${money(q.hi)}`)+kv("52-week range",`${money(Math.min(...y,q.lo))} – ${money(Math.max(...y,q.hi))}`)+kv("Volume (24h)",big(q.vol))+kv("Market cap",big(q.cap))+kv("P/E ratio",st.pe?st.pe.toFixed(1):"—")+kv("EPS",f.eps?money(f.eps):"—")+kv("Dividend yield",st.div?st.div.toFixed(2)+"%":"—")+kv("Beta",f.beta.toFixed(2))+kv("Volatility",st.vol>3?"High":st.vol>1.8?"Medium":"Low");
    $("s-about").innerHTML=st.custom?kv("Founder",profLink(st.owner))+kv("IPO price",money(st.base))+kv("Since IPO",`<span class="${cls(q.p/st.base-1)}">${pct(q.p/st.base-1)}</span>`)+kv("Listed",new Date(st.created*1000).toLocaleDateString())+kv("Sector",SECT[st.sec][0])+kv("Type",st.tech?"Technology company":"General company")+kv("Employees",f.emp.toLocaleString())
      :kv("CEO",f.ceo)+kv("Headquarters",f.hq)+kv("Founded",f.founded)+kv("Employees",f.emp.toLocaleString())+kv("Revenue (yearly)","$"+big(f.rev))+kv("Analyst rating",`<span class="tag ${/buy/i.test(f.rating)?"ember":""}" style="${f.rating==="Sell"?"color:var(--down)":""}">${f.rating}</span>`)+kv("Price target",money(f.target))+kv("Sector",SECT[st.sec][0]);
    if($("s-earn")){const le=lastEarn(st,t),ne=nextEarn(st,t);
      $("s-earn").innerHTML=`<div class="card2"><div class="eyebrow">Last report</div>${le?`<div class="v ${cls(le.j)}">${le.j>=0?"Beat":"Missed"} ${pct(Math.exp(le.j)-1,1)}</div><small class="muted">${dateStr(le.t)} · ${ago(le.t)}</small>`:`<div class="v">—</div>`}</div>
        <div class="card2"><div class="eyebrow">Next report</div><div class="v">${dateStr(ne.t)}</div><small class="muted">${until(ne.t)}. Prices can jump either way.</small></div>`}
    $("s-news").innerHTML=stockNews(st,5).map(n=>`<div class="li"><time>${ago(n.t)}</time><div class="grow" style="font-size:14px">${n.earn?'<span class="tag ember">Earnings</span> ':""}${esc(n.txt)}</div><span class="num ${cls(n.ch)}" style="font-size:12.5px">${pct(n.ch,1)}</span></div>`).join("")||`<div class="empty">No headlines yet.</div>`;
    const sp=q.p*.0006+.01;let rows="";
    for(let i=5;i>=1;i--){const s=Math.round(200+rnd(st.seed+i,Math.floor(t/4))*4000);rows+=`<div class="kv"><span class="down num">${money(q.p+sp*i)}</span><span>${s.toLocaleString()}</span></div>`}
    rows+=`<div class="kv" style="border-bottom:1px solid var(--line)"><span><b>Spread</b></span><span>${money(sp*2)}</span></div>`;
    for(let i=1;i<=5;i++){const s=Math.round(200+rnd(st.seed+50+i,Math.floor(t/4))*4000);rows+=`<div class="kv"><span class="up num">${money(q.p-sp*i)}</span><span>${s.toLocaleString()}</span></div>`}
    $("s-book").innerHTML=rows;
    $("s-trades").innerHTML=feedHtml(8,S.sel);
    $("s-orders").innerHTML=S.me?ordersHtml(S.sel):`<div class="empty">Join to set limit and stop orders.</div>`;
    if($("s-upg")){
      const lv=upLevels(st),set=st.tech?UPG.tech:UPG.biz,mine=st.owner===myId();
      $("s-rating").textContent=(st.tech?"Tech":"Business")+" rating "+st.rating.toFixed(1);
      $("s-upg").innerHTML=Object.entries(set).map(([k,[n,d]])=>{const l=lv[k]||1;return `<div class="card"><h3>${n}</h3><div class="lv">${Array.from({length:10},(_,i)=>`<i class="${i<l?"on":""}"></i>`).join("")}</div><small class="muted">Level ${l} of 10. ${d}</small>${mine?`<button class="btn sm full" style="margin-top:10px" data-upg="${k}" ${l>=10?"disabled":""}>${l>=10?"Maxed out":"Upgrade · "+money(upCost(l),0)}</button>`:""}</div>`}).join("");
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
      <section class="panel"><div class="ph"><h2>Open orders</h2></div><div class="list" id="p-orders"></div></section>
      <section class="panel"><div class="ph"><h2>Allocation by sector</h2></div><div id="p-alloc"></div></section>
    </div>
    <section class="panel" style="margin-top:16px"><div class="ph"><h2>Account history</h2><span class="eyebrow">trades, dividends, rewards and fees</span></div><div class="list" id="p-hist"></div></section>`,
  tick(){
    const me=S.me;if(!me){$("p-stats").innerHTML="";$("p-hold").innerHTML=holdTable(null);return}
    const nw=netWorth(me);let inv=0,cost=0;for(const [s,x] of Object.entries(me.h)){if(!S.Q[s])continue;inv+=x[0]*S.Q[s].p;cost+=x[0]*x[1]}
    const rz=realized(me);
    $("p-stats").innerHTML=statCards([["Net worth",money(nw),`<span class="${cls(nw-START_CASH)}">${pct(nw/START_CASH-1)} total return</span>`],["Cash",money(me.cash),`<span class="muted">${(me.cash/nw*100).toFixed(1)}% of account</span>`],["Unrealized P/L",sgnMoney(inv-cost),`<span class="${cls(inv-cost)}">${cost?pct(inv/cost-1):"—"} on ${money(cost,0)} invested</span>`],["Realized P/L",sgnMoney(rz),`<span class="muted">Dividends earned ${money(me.stats.div||0)}</span>`]]);
    const [span]=RANGES[S.pRange];const t=now();
    const pts=valueHistory(me,Math.min(Math.max(me.joined||t-span,t-span),t-3600),t,120);
    drawChart($("p-chart"),pts,{base:START_CASH,fmt:v=>"$"+big(v)});
    $("p-hold").innerHTML=holdTable(me);
    $("p-orders").innerHTML=ordersHtml();
    const by={};for(const [s,x] of Object.entries(me.h)){const st=getSt(s);if(!st||!S.Q[s])continue;const k=st.custom?"Community":SECT[st.sec][0];by[k]=(by[k]||0)+x[0]*S.Q[s].p}
    by.Cash=me.cash;const tot=Object.values(by).reduce((a,b)=>a+b,0);
    $("p-alloc").innerHTML=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="secbar"><span>${k}</span><span class="alloc" style="height:8px"><i style="width:${(v/tot*100).toFixed(1)}%"></i></span><span class="num" style="text-align:right">${(v/tot*100).toFixed(1)}%</span></div>`).join("");
    const TAG={f:["FEE","--muted"],d:["DIVIDEND","--up"],r:["BONUS","--warn"]};
    $("p-hist").innerHTML=me.tr.length?me.tr.slice(0,40).map(e=>TAG[e.k]?`<div class="li"><span class="tag" style="color:var(${TAG[e.k][1]})">${TAG[e.k][0]}</span><div class="grow"><b style="font-family:var(--f-body)">${esc(e.n||"")}</b><small>${e.s?esc(e.s):""}</small></div><div style="text-align:right"><div class="num ${cls(e.a)}">${sgnMoney(e.a)}</div><small class="muted">${ago(e.t)}</small></div></div>`
      :`<div class="li click" data-sym="${esc(e.s)}"><span class="tag" style="color:var(${e.k==="b"?"--up":"--down"})">${e.k==="b"?"BUY":"SELL"}</span><div class="grow"><b>${esc(e.s)}</b><small>${qty(e.q)} sh @ ${money(e.p)}${e.lim?" · auto order":""}${e.k==="s"&&e.pl!=null?` · <span class="${cls(e.pl)}">${sgnMoney(e.pl)} profit</span>`:""}</small></div><div style="text-align:right"><div class="num">${sgnMoney(e.a)}</div><small class="muted">${ago(e.t)}</small></div></div>`).join(""):`<div class="empty">No activity yet.</div>`;
  }
};

/* challenges, levels and achievements */
V.goals={
  html:()=>`${joinCard()}<div class="ph"><div><div class="eyebrow">Earn cash and XP</div><h1>Challenges</h1></div></div>
    <div class="grid g-main"><div class="stack">
      <section class="panel" id="g-daily"></section>
      <section class="panel"><div class="ph"><h2>Achievements</h2><span class="eyebrow" id="g-count"></span></div><div class="badges" id="g-ach"></div></section>
    </div><div class="stack">
      <section class="panel" id="g-level"></section>
      <section class="panel"><h2 style="margin-bottom:8px">Ways to earn</h2>
        ${kv("Each trade","+10 XP")}${kv("Each daily challenge","+50 XP and cash")}${kv("All 3 challenges","+$500 bonus")}${kv("Each achievement","+100 XP")}${kv("Launch a stock","+75 XP")}${kv("Upgrade a company","+25 XP")}${kv("Log in each day","+$50 per streak day, up to $350")}${kv("Own dividend stocks","Cash paid daily")}
      </section>
    </div></div>`,
  tick(){
    const me=S.me;
    if(!me){$("g-daily").innerHTML=`<h2>Daily challenges</h2><div class="empty">Join the market to unlock challenges.</div>`;$("g-level").innerHTML="";$("g-ach").innerHTML=ACH.map(a=>`<div class="badge"><span class="bi">🔒</span><b>${a[1]}</b><small>${a[2]}</small></div>`).join("");return}
    const d=today(),c=claimedToday(me),chs=todaysChallenges(),left=DAY-(now()%DAY);
    $("g-daily").innerHTML=`<div class="ph"><h2>Today's challenges</h2><span class="eyebrow">new ones in ${Math.floor(left/3600)}h ${Math.floor(left%3600/60)}m</span></div>`+
      chs.map(ch=>{const done=ch.ok(me,d),got=c.includes(ch.id),pr=ch.prog?ch.prog(me):null;return `<div class="chal ${got?"got":""}"><span class="chk ${got?"got":done?"done":""}">${got?"✓":done?"!":""}</span><div class="grow"><b>${esc(ch.txt(d))}</b>${pr?`<div class="xpbar" style="margin-top:6px"><i style="width:${pr[0]/pr[1]*100}%"></i></div><small class="muted">${pr[0]} of ${pr[1]}</small>`:""}</div>${got?`<span class="tag">Claimed</span>`:done?`<button class="btn sm" data-claim="${ch.id}">Claim +${money(ch.r,0)}</button>`:`<span class="num muted">+${money(ch.r,0)}</span>`}</div>`}).join("")+
      `<div class="chal"><span class="chk ${c.includes("all")?"got":c.length>=3?"done":""}">${c.includes("all")?"✓":"★"}</span><div class="grow"><b>Daily sweep</b><small class="muted" style="display:block">Claim all 3 challenges for a bonus</small></div>${c.includes("all")?`<span class="tag">Claimed</span>`:c.length>=3?`<button class="btn sm" data-claim="all">Claim +$500</button>`:`<span class="num muted">+$500</span>`}</div>`;
    const l=levelOf(me.xp),a=xpFor(l),b=xpFor(l+1);
    $("g-level").innerHTML=`<div class="lvl big"><span class="lvb">Lv ${l}</span><div class="grow"><div class="eyebrow">Your title</div><h2>${titleOf(l)}</h2></div></div><div class="xpbar" style="margin-top:12px"><i style="width:${((me.xp-a)/(b-a)*100).toFixed(1)}%"></i></div><small class="muted num">${me.xp-a} / ${b-a} XP to level ${l+1}${l%3===0?" (new title!)":""}</small>${kv("Total XP",me.xp.toLocaleString())}${kv("Login streak","🔥 "+(me.streak||0)+" days")}${kv("Challenges done",me.stats.ch||0)}${kv("Trades made",me.stats.n||0)}`;
    const n=Object.keys(me.ach).length;$("g-count").textContent=`${n} of ${ACH.length} unlocked`;
    $("g-ach").innerHTML=ACH.map(([id,name,desc])=>{const g=me.ach[id];return `<div class="badge ${g?"on":""}"><span class="bi">${g?"🏅":"🔒"}</span><b>${name}</b><small>${desc}</small>${g?`<small class="muted">Unlocked ${dateStr(g)}</small>`:""}</div>`}).join("");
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
      <p class="muted" style="margin:6px 0 0;font-size:14px">List a company everyone can trade. Buying pushes its price up and selling pushes it down. Listing costs ${money(LIST_FEE,0)}. Tech companies get hardware upgrades; general companies get marketing, staff and factories.</p>
      <form id="l-form">
        <label class="f" for="l-name">Company name</label><input class="in" id="l-name" maxlength="32" placeholder="Nova Robotics" required>
        <label class="f" for="l-sym">Ticker</label><input class="in mono" id="l-sym" maxlength="6" placeholder="NOVA" required style="text-transform:uppercase">
        <label class="f" for="l-sec">Sector</label><select class="in" id="l-sec">${SECS.map(k=>`<option value="${k}">${SECT[k][0]}</option>`).join("")}</select>
        <label class="f" for="l-type">Company type</label><select class="in" id="l-type"><option value="general">General company (marketing, staff, factories)</option><option value="tech">Technology company (cores, cooling, power)</option></select>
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
    const row=st=>{const q=S.Q[st.sym];if(!q)return "";return `<tr class="row" data-sym="${esc(st.sym)}"><td class="l"><div class="tk">${logoTile(st)}<span><b>${esc(st.sym)}</b><small>${esc(st.name)}</small></span></div></td><td class="l" style="font-family:var(--f-body)">${profLink(st.owner)}</td><td>${money(st.base)}</td><td>${money(q.p)}</td><td class="${cls(q.p/st.base-1)}">${pct(q.p/st.base-1)}</td><td>${st.tech?"Tech":"General"} ${st.rating.toFixed(1)}</td></tr>`};
    const head=`<thead><tr><th class="l">Company</th><th class="l">Founder</th><th>IPO</th><th>Price</th><th>Since IPO</th><th>Rating</th></tr></thead>`;
    $("l-list").innerHTML=c.length?`<div class="tw"><table>${head}<tbody>${c.map(row).join("")}</tbody></table></div>`:`<div class="empty">No player stocks yet. Be the first founder!</div>`;
    const mine=c.filter(s=>s.owner===myId());
    $("l-mine").innerHTML=mine.length?`<div class="tw"><table>${head}<tbody>${mine.map(row).join("")}</tbody></table></div>`:`<div class="empty">You haven't founded a company yet.</div>`;
  }
};

/* battles */
V.battles={
  html(){
    if(S.mode!=="online")return `<div class="panel"><h2>Battles need an account</h2><p class="muted">Stock battles pit your community stock against another player's. Log in to a StockForge account to play on the shared market.</p></div>`;
    return `${joinCard()}<div class="grid g-main">
      <div class="stack">
        <section class="panel"><div class="ph"><h2>Your battles</h2><span class="eyebrow" id="b-rec"></span></div><div class="stack" id="b-list"></div></section>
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
          ${kv("1. Challenge","Pick your stock and theirs")}${kv("2. Accept","The clock starts when they accept")}${kv("3. Race","Bigger % move wins")}${kv("4. Payout","Winner +5%, loser −5%")}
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
      const o=$("b-opp").value;
      $("b-theirs").innerHTML=Object.values(S.customs).filter(s=>s.owner===o).map(s=>`<option value="${esc(s.sym)}">${esc(s.sym)} · ${esc(s.name)}</option>`).join("");
    }
    const [w,l]=battleRecord(S.uid);$("b-rec").textContent=`Record: ${w} W · ${l} L`;
    const t=now();
    const list=Object.entries(S.battles).filter(([,b])=>b.a===S.uid||b.b===S.uid).sort((x,y)=>(y[1].created||0)-(x[1].created||0)).slice(0,20);
    $("b-list").innerHTML=list.length?list.map(([id,b])=>{
      const A=getSt(b.as),B=getSt(b.bs);if(!A||!B)return "";
      let ar=0,br=0,status="",bar="";
      if(b.status==="active"){const tt=Math.min(t,b.end);ar=price(A,tt)/b.ap-1;br=price(B,tt)/b.bp-1;const left=Math.max(0,b.end-t);status=left>0?`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,"0")} left`:"Settling…";bar=`<div class="meter"><i style="width:${Math.min(100,(t-b.start)/b.dur*100)}%"></i></div>`}
      else if(b.status==="done"){ar=b.ar;br=b.br;status=b.win==="tie"?"Dead heat":(b.win===S.uid?"You won! 🏆":"You lost. Ouch.")}
      else if(b.status==="pending")status=b.b===S.uid?"Challenge for you":"Waiting for "+esc(handleOf(b.b));
      else status="Declined";
      const side=(st,uid,r,win)=>`<div class="side ${win?"win":""}"><div class="eyebrow">${esc(handleOf(uid))}</div><b class="num">${esc(st.sym)}</b><div class="num ${cls(r)}">${b.status==="pending"||b.status==="declined"?"—":pct(r)}</div></div>`;
      const acts=b.status==="pending"&&b.b===S.uid?`<div style="display:flex;gap:8px;margin-top:10px"><button class="btn sm" data-accept="${esc(id)}">Accept</button><button class="btn ghost sm" data-decline="${esc(id)}">Decline</button></div>`:"";
      return `<div style="border:1px solid var(--line);border-radius:18px;padding:14px"><div class="ph" style="margin-bottom:8px"><span class="tag ${b.status==="active"||(b.status==="pending"&&b.b===S.uid)?"ember":""}">${status}</span><small class="muted">${Math.round(b.dur/60)||1} min duel</small></div>
        <div class="vs">${side(A,b.a,ar,b.status==="done"&&b.win===b.a)}<b class="muted">VS</b>${side(B,b.b,br,b.status==="done"&&b.win===b.b)}</div>${bar}${acts}</div>`;
    }).join(""):`<div class="empty">No battles yet. Launch a stock, then challenge another founder.</div>`;
  }
};

/* leaderboard */
const LB=[["nw","Net worth"],["day","Today"],["lvl","Level"],["trades","Most trades"],["ach","Achievements"],["stocks","Community stocks"]];
V.leaders={
  html:()=>`<div class="ph"><div><div class="eyebrow">${S.mode==="online"?"Everyone on this market":"Playing solo shows only you"}</div><h1>Who's winning?</h1></div></div>
    <div class="chips" id="lb-tabs" style="margin-bottom:12px"></div><section class="panel"><div class="list" id="lb"></div></section>`,
  tick(){
    $("lb-tabs").innerHTML=LB.map(([k,l])=>`<button class="chip" data-lb="${k}" aria-pressed="${S.lb===k}">${l}</button>`).join("");
    const t=now();
    if(S.lb==="stocks"){
      const s=Object.values(S.customs).filter(st=>S.Q[st.sym]).map(st=>({st,r:S.Q[st.sym].p/st.base-1})).sort((a,b)=>b.r-a.r).slice(0,30);
      $("lb").innerHTML=s.length?s.map((x,i)=>`<div class="li click" data-sym="${esc(x.st.sym)}"><span class="rank ${i<3?"top":""}">${i+1}</span>${logoTile(x.st)}<div class="grow"><b>${esc(x.st.sym)}</b><small>${esc(x.st.name)} · ${profLink(x.st.owner)}</small></div><div style="text-align:right"><div class="num">${money(S.Q[x.st.sym].p)}</div><small class="num ${cls(x.r)}">${pct(x.r)} since IPO</small></div></div>`).join(""):`<div class="empty">No community stocks yet.</div>`;
      return;
    }
    const src=S.mode==="online"?Object.entries(S.players):S.me?[[myId(),S.me]]:[];
    const rows=src.map(([id,p])=>{norm(p);const nw=netWorth(p);const r={id,p,nw};
      if(S.lb==="day"){const d1=valueHistory(p,t-DAY,t,1)[0][1];r.val=nw/d1-1;r.main=pct(r.val);r.sub=sgnMoney(nw-d1)+" today"}
      else if(S.lb==="lvl"){r.val=p.xp;r.main="Lv "+levelOf(p.xp);r.sub=titleOf(levelOf(p.xp))+" · "+p.xp+" XP"}
      else if(S.lb==="trades"){r.val=p.stats.n;r.main=p.stats.n+" trades";r.sub=money(nw,0)+" net worth"}
      else if(S.lb==="ach"){r.val=Object.keys(p.ach).length;r.main=r.val+" / "+ACH.length;r.sub="achievements"}
      else{r.val=nw;r.main=money(nw);r.sub=`<span class="${cls(nw-START_CASH)}">${pct(nw/START_CASH-1)}</span>`}
      return r}).sort((a,b)=>b.val-a.val).slice(0,30);
    $("lb").innerHTML=rows.length?rows.map((x,i)=>`<div class="li click" data-prof="${esc(x.id)}"><span class="rank ${i<3?"top":""}">${i+1}</span><span class="lvb sm">${levelOf(x.p.xp)}</span><div class="grow"><b style="font-family:var(--f-body)">${esc(x.p.handle)}${x.id===myId()?' <span class="tag ember">you</span>':""}</b><small>${titleOf(levelOf(x.p.xp))} · ${Object.keys(x.p.h||{}).length} positions</small></div><div style="text-align:right"><div class="num">${x.main}</div><small class="num">${x.sub}</small></div></div>`).join(""):`<div class="empty">No traders yet.</div>`;
  }
};

/* trader profile */
V.trader={
  html(){
    return `<div id="tp-head"></div><div class="grid g-4" id="tp-stats" style="margin-top:16px"></div>
      <div class="grid g-main" style="margin-top:16px"><div class="stack">
        <section class="panel"><div class="ph"><h2>Account value</h2><span class="eyebrow">last 30 days</span></div><div class="chart sm" id="tp-chart"></div></section>
        <section class="panel"><div class="ph"><h2>Holdings</h2></div><div id="tp-hold"></div></section>
      </div><div class="stack">
        <section class="panel"><div class="ph"><h2>Achievements</h2><span class="eyebrow" id="tp-ac"></span></div><div class="mini-badges" id="tp-ach"></div></section>
        <section class="panel"><div class="ph"><h2>Companies founded</h2></div><div class="list" id="tp-found"></div></section>
        <section class="panel"><div class="ph"><h2>Recent trades</h2></div><div class="list" id="tp-tr"></div></section>
      </div></div>`;
  },
  tick(){
    const id=S.prof;const p=id===myId()?S.me:S.players[id];
    if(!p){$("tp-head").innerHTML=`<div class="panel"><h2>Trader not found</h2><p class="muted">They may not have joined yet. <button class="btn sm" data-go="leaders">Back to the leaderboard</button></p></div>`;return}
    norm(p);const l=levelOf(p.xp),nw=netWorth(p),t=now(),[w,ls]=battleRecord(id);
    $("tp-head").innerHTML=`<div class="panel prof"><span class="lvb big">${l}</span><div class="grow"><div class="eyebrow">${titleOf(l)}${id===myId()?" · this is you":""}</div><h1>${esc(p.handle)}</h1><small class="muted">Trading since ${p.joined?new Date(p.joined*1000).toLocaleDateString():"—"} · 🔥 ${p.streak||0}-day streak · Battles ${w}W ${ls}L</small></div></div>`;
    const d1=valueHistory(p,t-DAY,t,1)[0][1];
    $("tp-stats").innerHTML=statCards([["Net worth",money(nw),`<span class="${cls(nw-START_CASH)}">${pct(nw/START_CASH-1)} all time</span>`],["Today",sgnMoney(nw-d1),`<span class="${cls(nw-d1)}">${pct(nw/d1-1)}</span>`],["Trades",(p.stats.n||0).toLocaleString(),`<span class="muted">Realized ${sgnMoney(realized(p))}</span>`],["XP",p.xp.toLocaleString(),`<span class="muted">Level ${l}</span>`]]);
    drawChart($("tp-chart"),valueHistory(p,Math.max(p.joined||t-30*DAY,t-30*DAY,t-30*DAY),t,90),{base:START_CASH,fmt:v=>"$"+big(v)});
    $("tp-hold").innerHTML=holdTable(p);
    const n=Object.keys(p.ach).length;$("tp-ac").textContent=`${n} of ${ACH.length}`;
    $("tp-ach").innerHTML=n?ACH.filter(a=>p.ach[a[0]]).map(a=>`<span class="mb" title="${esc(a[2])}">🏅 ${a[1]}</span>`).join(""):`<div class="empty">None yet.</div>`;
    const f=foundedBy(id);
    $("tp-found").innerHTML=f.length?f.map(st=>liStock(st,`<div class="num">${money(S.Q[st.sym].p)}</div><small class="num ${cls(S.Q[st.sym].p/st.base-1)}">${pct(S.Q[st.sym].p/st.base-1)}</small>`)).join(""):`<div class="empty">No companies yet.</div>`;
    const tr=tradesOf(p).slice(0,8);
    $("tp-tr").innerHTML=tr.length?tr.map(e=>`<div class="li click" data-sym="${esc(e.s)}"><span class="tag" style="color:var(${e.k==="b"?"--up":"--down"})">${e.k==="b"?"BUY":"SELL"}</span><div class="grow"><b>${esc(e.s)}</b><small>${qty(e.q)} sh @ ${money(e.p)}</small></div><small class="muted num">${ago(e.t)}</small></div>`).join(""):`<div class="empty">No trades yet.</div>`;
  }
};

/* how to play */
V.help={
  html:()=>`<div class="ph"><div><div class="eyebrow">New here? Start with this</div><h1>How to play</h1></div></div>
  <div class="grid g-2 help">
    <section class="panel"><h2>The goal</h2><p>Start with $10,000 of fake money and grow it as big as you can. Climb the leaderboard, level up, and unlock achievements.</p></section>
    <section class="panel"><h2>Buying and selling</h2><p>Open any stock and use the trade ticket. Buy when you think the price will go up, and sell later for a profit. You can trade by number of shares or by dollar amount.</p></section>
    <section class="panel"><h2>Limit and stop orders</h2><p><b>Limit buy:</b> buy automatically if the price drops to your number. <b>Limit sell:</b> sell automatically if it rises to your number. <b>Stop-loss:</b> sell automatically if it falls to your number, so a crash can't hurt you more. Orders fill while you have StockForge open.</p></section>
    <section class="panel"><h2>What moves prices</h2><p>Prices wiggle all the time. <b>Breaking news</b> can push a whole sector up or down. Every company reports <b>earnings</b> once a month and can jump either way that day, so check the earnings calendar. Community stocks also move when players buy and sell them.</p></section>
    <section class="panel"><h2>Dividends</h2><p>Some companies pay dividends. Hold them and you get cash every day you log in. Look for the yield column in Markets, or tap the "Pays dividends" filter.</p></section>
    <section class="panel"><h2>Daily challenges and levels</h2><p>You get 3 new challenges every day. Finish them for cash and XP, and claim all 3 for a $500 bonus. Log in every day to grow your streak bonus. XP raises your level and title, from Intern up to Stock Overlord.</p></section>
    <section class="panel"><h2>Launch your own stock</h2><p>Pay $250 to list a company anyone can trade. Buy upgrades to make it stronger and steadier. If other players buy in, the price goes up.</p></section>
    <section class="panel"><h2>Battles</h2><p>Challenge another founder. Each picks a community stock, and whichever stock moves more (in %) before the timer ends wins. The winner's stock gets +5% and the loser's gets −5%.</p></section>
    <section class="panel"><h2>Tips</h2><p>Don't put everything into one stock. Spread across sectors to unlock achievements and soften crashes. Use stop-losses on risky picks. And remember: it's fake money, so be bold!</p></section>
    <section class="panel"><h2>Is any of this real?</h2><p>No. Every company, price and dollar is made up. Nothing connects to a real stock exchange.</p></section>
  </div>`,
  tick(){}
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
    S.me=newPlayer(n.slice(0,20));saveMe();$("modal").innerHTML="";go(S.view);toast("Welcome, "+n+"! $10,000 is burning a hole in your pocket.");dailyUpkeep()});
}

/* ---------- events ---------- */
const SEL="[data-go],[data-sym],[data-star],[data-filter],[data-sort],[data-range],[data-drange],[data-prange],[data-side],[data-qmode],[data-otype],[data-cmode],[data-ctog],[data-quick],[data-upg],[data-accept],[data-decline],[data-act],[data-prof],[data-claim],[data-cancel],[data-lb]";
const press=b=>b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
document.addEventListener("click",e=>{
  const b=e.target.closest(SEL);if(!b)return;const d=b.dataset;
  if(d.star!==undefined){e.stopPropagation();if(!S.me){showJoin();return}const w=S.me.w,i=w.indexOf(d.star);if(i>=0)w.splice(i,1);else{w.push(d.star);S.me.wl=now()}saveMe();b.setAttribute("aria-pressed",String(i<0));if(S.view!=="stock")V[S.view].tick();return}
  if(d.prof!==undefined){go("trader",d.prof);return}
  if(d.go){go(d.go);return}
  if(d.sym){go("stock",d.sym);return}
  if(d.filter){S.filter=d.filter;V.markets.tick();return}
  if(d.lb){S.lb=d.lb;V.leaders.tick();return}
  if(d.sort){S.sort=S.sort[0]===d.sort?[d.sort,-S.sort[1]]:[d.sort,d.sort==="sym"?1:-1];V.markets.tick();return}
  if(d.range){S.range=d.range;press(b);V.stock.tick();return}
  if(d.drange){S.dashRange=d.drange;press(b);V.dashboard.tick();return}
  if(d.prange){S.pRange=d.prange;press(b);V.portfolio.tick();return}
  if(d.cmode){S.cmode=d.cmode;press(b);V.stock.tick();return}
  if(d.ctog){S[d.ctog]=!S[d.ctog];b.setAttribute("aria-pressed",String(S[d.ctog]));V.stock.tick();return}
  if(d.side){S.side=d.side;press(b);if(S.otype!=="market"){const p=S.Q[S.sel].p;$("t-px").value=((S.otype==="limit")===(S.side==="buy")?p*.97:p*1.03).toFixed(2)}V.stock.ticket();return}
  if(d.otype){S.otype=d.otype;press(b);const p=S.Q[S.sel].p;$("t-px").value=(S.otype==="market"?p:(S.otype==="limit")===(S.side==="buy")?p*.97:p*1.03).toFixed(2);V.stock.ticket();return}
  if(d.qmode){const old=S.qmode;S.qmode=d.qmode;press(b);
    const p=S.Q[S.sel].p,i=$("t-q");const v=parseFloat(i.value)||0;if(old!==S.qmode)i.value=S.qmode==="dollars"?(v*p).toFixed(2):(v/p).toFixed(3);V.stock.ticket();return}
  if(d.quick){const i=$("t-q"),p=S.Q[S.sel].p,me=S.me;const v=d.quick;
    if(v==="Max"){if(me)i.value=S.qmode==="dollars"?Math.floor(me.cash*100)/100:(Math.floor(me.cash/p*1000)/1000)}
    else if(v.endsWith("%")||v==="All"){const f=v==="All"?1:parseFloat(v)/100;const h=me&&me.h[S.sel]?me.h[S.sel][0]:0;i.value=S.qmode==="dollars"?(h*f*p).toFixed(2):(Math.floor(h*f*1000)/1000)}
    else i.value=v;V.stock.ticket();return}
  if(d.upg){upgrade(S.sel,d.upg);return}
  if(d.claim){claim(d.claim);return}
  if(d.cancel){cancelOrder(d.cancel);return}
  if(d.accept){respondBattle(d.accept,true);return}
  if(d.decline){respondBattle(d.decline,false);return}
  if(d.act==="join"){showJoin();return}
  if(d.act==="close"){$("modal").innerHTML="";return}
  if(d.act==="reset"){$("modal").innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div class="panel"><h2>Reset your account?</h2><p class="muted">Wipes your positions, orders and history and hands you a fresh $10,000. You keep your level, XP and achievements. Stocks you founded stay listed.</p><div style="display:flex;gap:8px;margin-top:14px"><button class="btn sell" data-act="doreset">Reset account</button><button class="btn ghost" data-act="close">Cancel</button></div></div></div>`;return}
  if(d.act==="doreset"){$("modal").innerHTML="";resetAccount();return}
});
$("tape").addEventListener("click",e=>{const s=e.target.closest("[data-sym]");if(s)go("stock",s.dataset.sym)});
window.addEventListener("hashchange",()=>{const v=fromHash();go(v)});
let rT;window.addEventListener("resize",()=>{clearTimeout(rT);rT=setTimeout(()=>document.querySelectorAll(".chart").forEach(w=>w._pts&&paint(w)),120)});

/* ---------- boot ---------- */
function startSolo(){
  if(S.mode==="online")return;
  S.mode="solo";
  const d=loadSolo();
  if(d&&d.me)S.me=norm(d.me);
  if(d&&d.customs)for(const [k,v] of Object.entries(d.customs))S.customs[k]=toCustom(v);
  S.customsLoaded=true;computeQuotes();go(fromHash());dailyUpkeep();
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
    const ready=()=>{if(gotP&&gotS&&S.mode==="connecting"){clearTimeout(fallback);S.mode="online";S.customsLoaded=true;computeQuotes();go(fromHash());if(!S.me)showJoin();else dailyUpkeep()}};
    db.collection("stocks").limit(500).onSnapshot(snap=>{
      const c={};snap.docs.forEach(d=>{const x=d.data();if(x&&x.sym&&!SEEDED[x.sym])c[x.sym]=toCustom(x)});S.customs=c;gotS=true;
      if(S.mode==="online"){computeQuotes();V[S.view].tick()}else ready();
    },()=>{if(S.mode==="connecting"){clearTimeout(fallback);startSolo()}});
    db.collection("players").limit(500).onSnapshot(snap=>{
      const p={};snap.docs.forEach(d=>{const x=d.data();if(x&&x.handle)p[d.id]=norm(x)});S.players=p;
      // Only take the server's copy of my account when it's at least as new as mine, so a slow save can't undo a trade.
      if(p[uid]&&(!S.me||(p[uid].v||0)>=(S.me.v||0)))S.me=norm(JSON.parse(JSON.stringify(p[uid])));
      gotP=true;
      if(S.mode==="online"){header();renderTabs();V[S.view].tick()}else ready();
    },()=>{if(S.mode==="connecting"){clearTimeout(fallback);startSolo()}});
    db.collection("battles").limit(300).onSnapshot(snap=>{
      const b={};snap.docs.forEach(d=>{b[d.id]=d.data()});S.battles=b;if(S.mode==="online"){renderTabs();if(S.view==="battles")V.battles.tick();settleBattles()}
    },()=>{});
  }catch(e){clearTimeout(fallback);startSolo()}
}
computeQuotes();header();S.view=fromHash();go(S.view);
startOnline();
setInterval(()=>{refresh();settleBattles();checkOrders();checkAch();dailyUpkeep()},2000);
