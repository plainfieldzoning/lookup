{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* a refresh starts at the top of the page; Back and Forward still return to where you were */
if((performance.getEntriesByType("navigation")[0]||{}).type==="reload"){history.scrollRestoration="manual";const top=()=>scrollTo({top:0,behavior:"instant"});top();addEventListener("load",()=>{top();setTimeout(()=>{history.scrollRestoration="auto"},500)})}
const label=c=>NAMES[c]?`${NAMES[c]} (${c})`:c;
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-");
$("docs").innerHTML=DOCS.map(([t,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("");
const sw=(s,t)=>`<span><i class="sw" style="${s}"></i>${t}</span>`;
const NEW=["RP","RE","SR","NR","MHP","PUD","VC","MXU","CC","O","LI","I"],OLD=["RP","RE","R-1C","R-1B","R-1A","R-2","R-3","R-4","PUD","C-1","C-5","VC","CC","MXU","O","LI","I"];
/* plain-language color key; district codes are in the results table and the names list. Colors with no proposed district are left out of the Proposed view */
const keyZone=m=>SCALE.map(([c,t,ds])=>m==="draft"&&!ds.some(d=>NEW.includes(d))?"":sw("background:"+c,t)).join("")+sw("background:#fff;border:2px solid #141a16","Outlined: would move to a different kind of district");
const keyPlan=sw("background:#2c72c4","<b>In the plan:</b> denser zoning that fits the Master Plan’s map")+sw("background:repeating-linear-gradient(135deg,#5a0000 0 3px,#d6281e 3px 8px)","<b>Not in the plan:</b> denser zoning than the plan’s map shows")+sw("background:repeating-linear-gradient(45deg,#2c72c4 0 2px,#cfe3f8 2px 7px)","<b>In the plan, not proposed:</b> the plan’s map shows denser housing than the draft allows")+sw("background:#fff;border:2px dashed #141a16;border-radius:50%","Areas the plan marked for possible change to more housing types or mixed use");
$("key").innerHTML=keyZone("cur");$("keyBox").open=innerWidth>860;
$("gloss").innerHTML=`<table><caption>What most land in each district would be called. Some land would move to a different kind of district instead.</caption><thead><tr><th>Today</th><th>Proposed</th></tr></thead><tbody>${OLD.map(o=>{const n=RENAME[o]||o;return`<tr><td><b>${o}</b> ${esc(NAMES[o])}</td><td>${o==="C-1"?"No longer a district. The township’s summary says it would become <b>VC</b> Village Commercial or <b>CC</b> Commuter Commercial":o==="C-5"?"No longer a district. The township’s summary says it would become <b>CC</b> Commuter Commercial, but the draft map shows some as <b>LI</b> Light Industrial":n===o?"Same name":`<b>${n}</b> ${esc(NAMES[n])}`}</td></tr>`}).join("")}</tbody></table>`;
$("copy").onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText("communitydevelopment@plainfieldmi.org");b.textContent="Copied"}catch{b.textContent="Couldn’t copy. Right-click the address, or press and hold it."}};


/* the today | proposed table */
function table(c,d){
  const a=TODAY[c]||{}, b=DRAFT[d]||{};
  const rows=Object.keys(T).filter(k=>a[k]&&b[k]).map(k=>{
    const x=a[k], y=b[k];
    return `<tr><th scope="row">${T[k]}</th><td>${esc(x)}</td><td class="${x===y?"":"new"}">${x===y?"No change":esc(y)}</td></tr>`});
  const sameName=c===d;
  return `<table class="cmp"><caption>Highlighted cells are proposed changes.</caption><thead><tr><th>Topic</th><th>Today</th><th>Proposed</th></tr></thead><tbody><tr><th scope="row">District</th><td>${esc(label(c))}</td><td class="${sameName?"":"new"}">${sameName?"No change":esc(label(d))}</td></tr>${rows.join("")}</tbody></table>`;
}
function verdict(c,d){
  const to=esc(NAMES[d]);
  if(c==="PUD"&&d==="PUD")return["same","This is a planned development, and it stays one.","Its approved plan sets the rules here. The draft says existing permitted uses in approved planned developments may continue, under the conditions already placed on them."];
  if(d==="PUD")return["",`This would become a Planned Unit Development.`,"Its rules come from the plan approved for that specific project, so there is no single lot size to show. It may already be approved, because today’s map is from January 2025. Ask the township."];
  if(c==="PUD")return["",`This would move from a planned development to ${to}.`,"Rules under an existing approved plan may still matter here. Ask the township."];
  if(c==="R-4")return["same","This is a mobile home park, with a new district name.","The district would be called Manufactured Home Park. Its purpose stays the same."];
  if(d==="MHP")return["",`This would move into the Manufactured Home Park district.`,"Ask the township what that means for this spot."];
  if(c===d){
    if(d==="RP")return["","Same district, with some new options.","The changes are mainly accessory dwelling units (ADUs) and open-space developments. Today’s smaller minimum for lots created before 2000 doesn’t appear in the draft."];
    if(d==="RE")return["","Same district, but some rules would change.","Lots could be narrower and slightly smaller, with new options for accessory dwelling units (ADUs) and clustered homes."];
    if(d==="VC")return["","Same district, but more kinds of housing.","Today, apartments are allowed only above a business. The draft would also allow separate apartment buildings, and buildings could be a little taller."];
    return["same","Same district, with few changes to the basics below.","Setbacks, signs and other details may change. See the draft ordinance."];
  }
  if(RENAME[c]===d){
    if(c==="R-1B")return["","New district name, and some new housing options.","The smallest lot stays the same with public water and sewer. Without sewer, the minimum would be larger than today."];
    if(c==="R-1C")return["","New district name, and smaller lots with sewer.","The smallest lot with public sewer would drop from 20,000 to 11,700 sq ft."];
    return["","New district name, smaller lots and more housing types.",`The smallest lot for a house would be 5,000 sq ft.`];
  }
  const m=MEANS[c+"|"+d];if(m)return["",...m];
  return["",`This land would be rezoned to ${to}.`,"The housing rules below are only part of the picture. The draft ordinance lists what would be allowed."];
}
const TR={RP:0,RE:1,"R-1C":1.5,"R-1B":2,"R-1A":3,"R-2":3,"R-3":3};
function planLine(b,edge,c){
  const f=b&15,k=b>>4&3,o=b>>6; if(!PLAN[f])return"";
  const t=k===1?["p1","In the plan: this denser zoning fits the Master Plan’s map."]:k===2?["p2","Not in the plan: this zoning is denser than the Master Plan’s map shows."]:k===3?["p3","In the plan, not proposed: the Master Plan’s map shows denser housing here than the draft allows."]:null;
  return `<div class="plan ${t?t[0]:""}">${t?`<b>${t[1]}</b>`:""}2024 Master Plan category: ${esc(PLAN[f])}.${k===2&&TR[c]>f?" Today’s zoning is already denser than that category.":""}${o?` The plan also marked this general area for possible change to ${["","more housing types","mixed use","more housing types and mixed use"][o]}.`:""}${edge?" This spot is near a line on the plan’s map.":""}</div>`;
}
/* district changes, one after another, and the old/new rulebook table */
const arrow=(c,d)=>c===d?`${NAMES[c]} (${c})`:`${label(c)} → ${label(d)}`;
$("rules").innerHTML=RULES.map(([g,rows],i)=>`<details id="r${i}"${i===1?" open":""}><summary>${esc(g)}</summary><table class="cmp"><thead><tr><th>Topic</th><th>Today</th><th>Proposed</th></tr></thead><tbody>${rows.map(([t,a,b,x,y])=>`<tr><th scope="row">${esc(t)}<span class="src">Today: ${esc(x)}<br>Draft: ${esc(y)}</span></th><td>${esc(a)}</td><td class="${/^No change/.test(b)?"":"new"}">${esc(b)}</td></tr>`).join("")}</tbody></table></details>`).join("");
/* DOCS order is set in rules.js: 1 draft ordinance, 2 memo, 5 current ordinance */
{const l=(i,t)=>`<a href="${DOCS[i][1]}" target="_blank" rel="noopener">${t}</a>`;$("srcDocs").innerHTML=`Page numbers refer to these PDFs. <b>Today:</b> ${l(5,"current ordinance, May 2025")}. <b>Draft:</b> ${l(1,"draft ordinance, December 3, 2026")}. <b>Memo:</b> ${l(2,"consultant’s memo, December 2, 2026")} (downloads).`}
$("srcBtn").onclick=e=>{const on=$("rules").classList.toggle("srcs");$("srcDocs").hidden=!on;e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"Hide page numbers":"Show page numbers"};
/* nothing is selected at first: the results area says how to start (also after Clear) */
const START=$("result").innerHTML,start=()=>{$("result").innerHTML=START;brief()};
const phone=()=>innerWidth<861, toResult=()=>{if(phone())$("result").scrollIntoView({behavior:"instant",block:"start"})}; /* instant on purpose: smooth scrolling sometimes never started after a tap */
const toMap=()=>$("mapcol").scrollIntoView({behavior:"instant",block:"start"});
document.addEventListener("click",e=>{const t=e.target.closest(".toMap,.lnk,.toSearch");if(!t)return;e.preventDefault();if(t.matches(".toSearch")){$("q").focus();$("q").scrollIntoView({behavior:"instant",block:"center"})}else{$("opts").hidden=true;$("q").setAttribute("aria-expanded","false");toMap()}});
$("goRes").onclick=()=>toResult();
const sayBtn=`<p><a class="cta" href="#comment">Send a comment by January 12</a></p>`;
const backBtn=`<button class="toMap tog">↑ Back to the map</button>`;
/* phones: one line above the map with the short answer, because a search stops at the map */
const brief=(t,x)=>{$("ans").hidden=!t;$("ans").innerHTML=t?`<b>${esc(t.replace(/\.$/,""))}:</b> ${x}`:""};
function render(title,c,d,unsure,near,plan,edge){
  brief(title,unsure?`Proposed: ${esc(label(d))}.`:verdict(c,d)[1]);
  let h=`${backBtn}<h2>${esc(title)}</h2>`;
  if(unsure)h+=`<div class="verdict"><b>Proposed: ${esc(label(d))}</b>We couldn’t read today’s district here with confidence. Check the current zoning map linked below, or click or tap a spot nearby.</div>`;
  else{const v=verdict(c,d);h+=`<div class="verdict ${v[0]}"><b>${v[1]}</b>${v[2]}</div>`;}
  const special=d==="PUD"||c==="PUD"||d==="MHP";
  if(!unsure&&!special)h+=table(c,d);
  if(special&&!unsure)h+=`<p><b>Today:</b> ${esc(label(c))}<br><b>Proposed:</b> ${esc(label(d))}</p>`;
  h+=planLine(plan,edge,unsure?"":c);
  h+=sayBtn+`<p class="small">${near?"This spot is close to a district boundary. Check a few spots around it to be sure. ":""}Existing homes, and legal lots smaller than a new minimum, can generally stay. Lots along the Rogue River and its tributaries generally need 50,000 sq ft and 200 ft of width, today and under the draft. For a firm answer, call the township at 616-364-1190.</p>`;
  $("result").innerHTML=h;
}

fetch("data.json").then(r=>r.json()).then(D=>{
const W=D.w,H=D.h,view=$("view"),stage=$("stage"),right=$("right"),handle=$("handle"),pinEl=$("pin");
for(const i of["imgCur","imgDraft","chg","imgPlan"]){$(i).width=W;$(i).height=H}
stage.style.width=W+"px";stage.style.height=H+"px";
let sc=1,tx=0,ty=0,split=.85,mode="cur",pin=null,pd=null,plan=false;
const minS=()=>Math.min(view.clientWidth/W,view.clientHeight/H);
function apply(){
  const w=view.clientWidth,h=view.clientHeight,a=W*sc,b=H*sc;
  tx=a<w?(w-a)/2:Math.min(0,Math.max(w-a,tx));ty=b<h?(h-b)/2:Math.min(0,Math.max(h-b,ty));
  stage.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`;
  const s=plan?0:mode==="swipe"?split*w:mode==="cur"?w:0;
  right.style.clipPath=`inset(0 0 0 ${Math.max(0,(s-tx)/sc)}px)`;handle.style.left=s+"px";handle.hidden=plan||mode!=="swipe";
  handle.setAttribute("aria-valuenow",Math.round(split*100));$("tagL").hidden=!plan&&mode==="draft";const nm=d=>!pin||!pd?"":": "+(mode==="swipe"?d:label(d));$("tagL").textContent=plan?"Proposed zoning vs. 2024 Master Plan":"Today"+(pd&&pd[2]&&pin?": hard to read here":nm(pd&&pd[0]));$("tagR").textContent="Proposed"+nm(pd&&pd[1]);$("tagR").hidden=plan||mode==="cur";$("hint").classList.toggle("off",plan||mode==="swipe");
  pinEl.hidden=!pin;if(pin){pinEl.style.left=pin[0]*sc+tx+"px";pinEl.style.top=pin[1]*sc+ty+"px"}
}
const fit=()=>{sc=minS();tx=ty=0;apply()};
const zoomAt=(f,x,y)=>{const n=Math.min(4,Math.max(minS(),sc*f));tx=x-(x-tx)*n/sc;ty=y-(y-ty)*n/sc;sc=n;apply()};
const center=(x,y,s)=>{sc=Math.max(minS(),s);tx=view.clientWidth/2-x*sc;ty=view.clientHeight/2-y*sc;apply()};
const setMode=(m,p=false)=>{mode=m;plan=p;for(const[i,v]of[["mCur","cur"],["mSwipe","swipe"],["mDraft","draft"]])$(i).setAttribute("aria-pressed",!p&&v===m);
  $("tPlan").setAttribute("aria-pressed",p);if(p&&!$("imgPlan").getAttribute("src"))$("imgPlan").src="plan.png";$("imgPlan").hidden=!p;stage.classList.toggle("mp",p);if(m==="swipe"&&!p)split=.85;$("key").innerHTML=p?keyPlan:keyZone(m);$("noteZone").hidden=p;$("notePlan").hidden=!p;apply()};
$("tPlan").onclick=()=>{setMode(mode,!plan);if(plan)$("keyBox").open=true};
$("mCur").onclick=()=>setMode("cur");$("mSwipe").onclick=()=>setMode("swipe");$("mDraft").onclick=()=>setMode("draft");
const mid=f=>pin?zoomAt(f,pin[0]*sc+tx,pin[1]*sc+ty):zoomAt(f,view.clientWidth/2,view.clientHeight/2);
$("zIn").onclick=()=>mid(1.5);$("zOut").onclick=()=>mid(1/1.5);$("zFit").onclick=fit;
/* the wheel scrolls the page; Ctrl or Cmd with the wheel (or a trackpad pinch) zooms. The tip shows a few times per visit */
let tips=0,tipT=0;
view.addEventListener("wheel",e=>{
  if(!e.ctrlKey&&!e.metaKey){if(!tipT&&tips<3){tips++;$("tip").hidden=false;tipT=setTimeout(()=>{$("tip").hidden=true;tipT=0},1800)}return}
  e.preventDefault();const b=view.getBoundingClientRect(),dy=e.deltaY*(e.deltaMode===1?33:1);zoomAt(Math.min(1.2,Math.max(1/1.2,Math.exp(-dy*.01))),e.clientX-b.left,e.clientY-b.top)},{passive:false});

/* district lookup */
/* fetched as a blob so the canvas stays readable wherever the page is hosted */
let px=null;const ready=fetch("pairs.png").then(r=>{if(!r.ok)throw Error("pairs.png "+r.status);return r.blob()}).then(b=>createImageBitmap(b)).then(im=>{const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0);px=g.getImageData(0,0,W,H).data});
ready.catch(()=>{$("result").innerHTML='<div class="verdict"><b>The street lookup didn’t load.</b>Reload the page, or use the map and township documents here.</div>'});
const at=(x,y)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H)return 0;return px[(y*W+x)*4]};
const uns=(x,y)=>px[(Math.round(y)*W+Math.round(x))*4+1]>127;
function nearest(x,y,max=9){if(at(x,y))return[x,y];for(let r=1;r<=max;r++){let b=null,bd=1e9;for(let i=-r;i<=r;i++)for(const[u,v]of[[i,-r],[i,r],[-r,i],[r,i]])if(at(x+u,y+v)){const d=u*u+v*v;if(d<bd){bd=d;b=[x+u,y+v]}}if(b)return b}return null}
function spot(x,y,title){
  unlight();$("hint").hidden=true;const p=nearest(x,y);pin=[x,y];{const e=p&&D.pairs[at(p[0],p[1])-1];pd=e?[e[0],e[1],uns(p[0],p[1])]:null}apply();
  if(!p){brief("No zoning here.","Click or tap a nearby property.");$("result").innerHTML=`${backBtn}<h2>No zoning here</h2><p>That spot is a road, water or outside the township. <a href="#mapcol" class="lnk">Click or tap a nearby property on the map</a>.</p>`;return}
  const k=at(p[0],p[1]),[c,d]=D.pairs[k-1];let near=false;
  for(let a=0;a<8;a++){const q=at(p[0]+3*Math.cos(a*Math.PI/4),p[1]+3*Math.sin(a*Math.PI/4));if(q&&q!==k)near=true}
  const pl=(x,y)=>px[(Math.round(y)*W+Math.round(x))*4+2],b=pl(p[0],p[1]);let edge=false;
  for(const r of[5,10])for(let a=0;a<8;a++){const x=p[0]+r*Math.cos(a*Math.PI/4),y=p[1]+r*Math.sin(a*Math.PI/4);if(at(x,y)&&(pl(x,y)&15)!==(b&15))edge=true}
  render(title||"The spot you picked",c,d,uns(p[0],p[1]),near,b,edge);
}
/* highlight every spot with one district change, and show its table */
const total=(c,d)=>{const r=D.regions.filter(r=>r.from===c&&r.to===d).reduce((s,r)=>s+r.acres,0)||(D.pairs.find(p=>p[0]===c&&p[1]===d)||[0,0,0])[2];const u=r>=1000?100:10;return(Math.round(r/u)*u).toLocaleString("en-US")};
const hl=$("hl"),sel=$("pick");
function unlight(){hl.hidden=true;sel.value="";$("clear").hidden=true}
function light(c,d){
  const want=D.pairs.findIndex(p=>p[0]===c&&p[1]===d)+1;hl.width=W;hl.height=H;
  const g=hl.getContext("2d"),im=g.createImageData(W,H),o=new Uint32Array(im.data.buffer),N=W*H,DIM=0xa8ffffff,EDGE=0xff161a14;
  const is=i=>px[i*4]===want&&px[i*4+1]<128;
  for(let i=0;i<N;i++)o[i]=!is(i)?DIM:i>=3*W&&i<N-3*W&&(!is(i-3)||!is(i+3)||!is(i-3*W)||!is(i+3*W))?EDGE:0;
  g.putImageData(im,0,0);hl.hidden=false;$("clear").hidden=false;
}
function showPair(c,d){
  pin=pd=null;if(plan)setMode(mode);fit();sel.value=c+"|"+d;light(c,d);
  const v=verdict(c,d),special=c==="PUD"||d==="PUD"||d==="MHP";brief(arrow(c,d)+".",`About ${total(c,d)} acres, highlighted below.`);
  $("result").innerHTML=`${backBtn}<h2>${esc(arrow(c,d))}</h2><p>About ${total(c,d)} acres, highlighted on the map.</p><div class="verdict ${v[0]}"><b>${v[1]}</b>${v[2]}</div>${special?"":table(c,d)}${sayBtn}`;
}
const shown=new Set(CARDS.flatMap(([,l])=>l.map(p=>p.join("|"))));
const opt=([c,d])=>`<option value="${c}|${d}">${c===d?`${c}: ${esc(NAMES[c])}`:`${c} → ${d}: ${esc(NAMES[c])} to ${esc(NAMES[d])}`} (${total(c,d)} acres)</option>`;
const other=[...new Set(D.regions.map(r=>r.from+"|"+r.to))].filter(k=>!shown.has(k)).map(k=>k.split("|")).filter(([c,d])=>D.regions.filter(r=>r.from===c&&r.to===d).reduce((s,r)=>s+r.acres,0)>=5).sort((a,b)=>+total(...b).replace(",","")-+total(...a).replace(",",""));
sel.innerHTML=`<option value="">Choose a district change</option>`+CARDS.map(([g,l])=>`<optgroup label="${esc(g)}">${l.map(opt).join("")}</optgroup>`).join("")+`<optgroup label="Other changes">${other.map(opt).join("")}</optgroup>`;
sel.onchange=()=>{const[c,d]=sel.value.split("|");ready.then(()=>{if(d){showPair(c,d);if(phone())toMap()}else{unlight();start()}})};
$("clear").onclick=()=>{unlight();start();apply()};
$("cards").innerHTML=CARDS.map(([g,l])=>`<h3>${esc(g)}</h3><div class="cards">${l.map(([c,d])=>{const v=verdict(c,d);return`<button class="show" data-p="${c}|${d}"><b>${v[1]}</b><span><i class="sw" style="background:${COL[c]}"></i>${esc(label(c))}${c===d?"":` → <i class="sw" style="background:${COL[d]}"></i>&#8288;${esc(label(d))}`}</span><span class="more">${v[2]}</span><em>${total(c,d)} acres · <u>See map and table</u></em></button>`}).join("")}</div>`).join("");
$("cards").addEventListener("click",e=>{const b=e.target.closest(".show");if(!b)return;const[c,d]=b.dataset.p.split("|");ready.then(()=>{showPair(c,d);toMap()})});
/* street search */
const LONG={dr:"drive",ct:"court",av:"avenue",ave:"avenue",st:"street",ln:"lane",rd:"road",trl:"trail",tr:"trail",blvd:"boulevard",pl:"place",pkwy:"parkway",cir:"circle",ter:"terrace",hwy:"highway",blf:"bluff",rdg:"ridge",crk:"creek",vw:"view",hl:"hill",lk:"lake",pt:"point",pte:"pointe"},DIR={n:"north",s:"south",e:"east",w:"west"},NUM={4:"four",5:"five",6:"six",7:"seven",9:"nine",10:"ten"};
/* "W River Dr" and "West River Drive" become the same words; anything after NE (city, state, ZIP) is dropped */
const words=t=>{let w=t.toLowerCase().replace(/['’]/g,"").replace(/\bn\.\s*e\b\.?/g,"ne").replace(/(\d)(mi)/g,"$1 $2").replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean);
  const c=w.findIndex((x,i)=>i&&(x==="ne"||x==="northeast"));if(c>0)w=w.slice(0,c);
  return w.map((x,i)=>i===0&&w.length>1&&x==="st"?"saint":i===0&&w.length>1&&DIR[x]?DIR[x]:x==="mi"&&/^\d+$/.test(w[i-1]||"")?"mile":i&&LONG[x]||x)};
const ENDS=new Set(["drive","court","avenue","street","lane","road","trail","boulevard","place","parkway","circle","terrace","highway"]);
const S=D.streets.map(([n,l])=>{const w=words(n),ks=[w];if(w[1]==="mile"&&NUM[w[0]])ks.push([NUM[w[0]],...w.slice(1)]);
  return{n,l,s:slug(n),t:w.join(" "),ks:ks.map(k=>({all:k.join(""),core:(k.length>1&&ENDS.has(k[k.length-1])?k.slice(0,-1):k).join(""),from:k.map((_,i)=>k.slice(i).join(""))}))}});
const HOUSE=/^\s*#?\d{3,5}[a-z]?[\s,]+(?=\S)/i;
function findStreets(t){
  const w=words(t.replace(HOUSE,"")),z=w.join("");if(!z)return[];
  /* "Sun Dr" may be Sun Drive or a half-typed Sun Drop */
  const last=(t.toLowerCase().match(/[a-z]+$/)||[""])[0],half=LONG[last]&&w.length>1?w.slice(0,-1).join("")+last:z;
  /* extra words, such as a city or a "Dr" the map leaves out: drop them from the end until a whole street name is left */
  let cut="";for(let i=w.length-1;i>0&&!cut;i--){const c=w.slice(0,i).join("");if(S.some(s=>s.ks.some(k=>k.all===c||k.core===c)))cut=c}
  const rank=k=>k.all===z||k.core===z?0:k.all.startsWith(z)?1:half!==z&&k.all.startsWith(half)?3:k.from.some(f=>f.startsWith(z))?2:cut&&(k.all===cut||k.core===cut)?3:z.length>2&&k.all.includes(z)?4:9;
  return S.map(s=>({s,r:Math.min(...s.ks.map(rank))})).filter(o=>o.r<9).sort((a,b)=>a.r-b.r||(b.s.t===w.join(" "))-(a.s.t===w.join(" "))||(a.r===0?b.s.l.length-a.s.l.length:0)||a.s.n.localeCompare(b.s.n)).slice(0,7).map(o=>o.s);
}
function pickStreet(s,hash=true){
  $("q").value=s.n;close();if(hash)history.replaceState(null,"","#"+s.s);
  const tally=new Map();
  for(const lab of s.l)for(const[x,y]of lab)for(let dx=-9;dx<=9;dx+=3)for(let dy=-9;dy<=9;dy+=3){const k=at(x+dx,y+dy);if(!k)continue;const u=uns(x+dx,y+dy);const e=tally.get(k)||{k,n:0,x:0,y:0,u:0,m:1e9};e.n++;if(u)e.u++;const m=dx*dx+dy*dy+(u?500:0);if(m<e.m&&m>40){e.m=m;e.x=x+dx;e.y=y+dy}tally.set(k,e)}
  const all=[...tally.values()],tot=all.reduce((a,e)=>a+e.n,0),list=all.filter(e=>e.n/tot>.08&&e.m<1e9).sort((a,b)=>b.n-a.n).slice(0,5);
  const f=s.l[0][Math.floor(s.l[0].length/2)];
  if(!list.length){brief(s.n,"Click or tap your property to see its zoning.");unlight();center(f[0],f[1],1.3);pin=null;apply();$("result").innerHTML=`${backBtn}<h2>${esc(s.n)}</h2><p><a href="#mapcol" class="lnk">Click or tap your property on the map</a> to see its zoning.</p>`;return}
  const go=e=>{center(e.x,e.y,1.3);spot(e.x,e.y,"Near "+s.n);if(list.length>1)$("ans").innerHTML+=` <span><b>This street has ${list.length} zoning areas.</b> Click or tap your property to be sure.</span>`;const add=document.createElement("div");
    add.innerHTML=(list.length>1?`<p><b>There is more than one zoning area around this street.</b> Pick one, or <a href="#mapcol" class="lnk">click or tap your property on the map</a>:</p><div class="picks">${list.map((o,i)=>{const[c,d]=D.pairs[o.k-1];return`<button data-i="${i}" aria-pressed="${o===e}">${o.u/o.n>.5?`<b>Today’s zoning is hard to read here.</b><small>Proposed: ${esc(label(d))}</small>`:`<b>${verdict(c,d)[1]}</b><small>${esc(arrow(c,d))}</small>`}</button>`}).join("")}</div>`:`<p>This is the zoning around the street’s label on the map. <a href="#mapcol" class="lnk">Click or tap your property on the map</a> to be sure.</p>`);
    $("result").querySelector("h2").after(add);add.querySelectorAll("button").forEach(b=>b.onclick=()=>go(list[+b.dataset.i]))};
  go(list[0]);
}
const q=$("q"),opts=$("opts");let cand=[],on=-1;
const close=()=>{opts.hidden=true;q.setAttribute("aria-expanded","false");q.removeAttribute("aria-activedescendant");on=-1};
function suggest(){
  cand=findStreets(q.value);
  if(!cand.length&&!/[a-z]/i.test(q.value)){close();return}
  opts.innerHTML=cand.length?cand.map((s,i)=>`<button role="option" id="opt${i}" aria-selected="false" tabindex="-1" data-i="${i}">${esc(s.n)}</button>`).join(""):`<p>No match. Try just the street name, or <a href="#mapcol" class="lnk">click or tap your property on the map</a>.</p>`;
  opts.hidden=false;q.setAttribute("aria-expanded","true");q.removeAttribute("aria-activedescendant");on=-1;
}
/* on phones a search stops at the map, with the street pinned; the button under the map leads to the rules */
const choose=s=>{q.blur();ready.then(()=>{pickStreet(s);if(phone())toMap()})};
q.addEventListener("input",suggest);q.addEventListener("focus",()=>q.select());
q.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(opts.hidden||!cand.length)return;e.preventDefault();on=(on+(e.key==="ArrowDown"?1:-1)+cand.length)%cand.length;[...opts.children].forEach((b,i)=>{b.classList.toggle("on",i===on);b.setAttribute("aria-selected",i===on)});q.setAttribute("aria-activedescendant","opt"+on)}else if(e.key==="Enter"&&cand.length&&!opts.hidden){e.preventDefault();q.blur();choose(cand[Math.max(0,on)])}else if(e.key==="Escape")close()});
opts.addEventListener("click",e=>{const b=e.target.closest("button");if(b)choose(cand[+b.dataset.i])});
document.addEventListener("pointerdown",e=>{if(!e.target.closest(".find"))close()});

/* map gestures: mouse drags; on touch one finger scrolls the page, two fingers move and zoom, a tap picks a spot */
let drag=null,moved=0;
view.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"||e.target.closest("#handle"))return;drag=[e.clientX,e.clientY];moved=0;view.setPointerCapture(e.pointerId)});
view.addEventListener("pointermove",e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];moved+=Math.abs(x)+Math.abs(y);if(moved>5){tx+=x;ty+=y;apply()}drag=[e.clientX,e.clientY]});
view.addEventListener("pointerup",()=>{drag=null});
view.addEventListener("click",e=>{if(e.target.closest("#handle")||moved>5){moved=0;return}const b=view.getBoundingClientRect(),x=(e.clientX-b.left-tx)/sc,y=(e.clientY-b.top-ty)/sc;ready.then(()=>{spot(x,y);toResult()})});
let g=null;const two=t=>{const b=view.getBoundingClientRect();return{x:(t[0].clientX+t[1].clientX)/2-b.left,y:(t[0].clientY+t[1].clientY)/2-b.top,d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}};
view.addEventListener("touchstart",e=>{if(e.touches.length===2){e.preventDefault();g=two(e.touches)}},{passive:false});
view.addEventListener("touchmove",e=>{if(e.touches.length!==2||!g)return;e.preventDefault();const n=two(e.touches);tx+=n.x-g.x;ty+=n.y-g.y;zoomAt(n.d/g.d,n.x,n.y);g=n},{passive:false});
view.addEventListener("touchend",()=>{g=null});
let sw=false;handle.addEventListener("pointerdown",e=>{sw=true;handle.setPointerCapture(e.pointerId);e.stopPropagation()});
handle.addEventListener("pointermove",e=>{if(!sw)return;const b=view.getBoundingClientRect();split=Math.min(1,Math.max(0,(e.clientX-b.left)/b.width));apply()});
for(const n of["pointerup","pointercancel"])handle.addEventListener(n,()=>{sw=false});
handle.addEventListener("keydown",e=>{const s={ArrowLeft:-.05,ArrowRight:.05}[e.key];if(s){split=Math.min(1,Math.max(0,split+s));apply();e.preventDefault()}});
let lastW=0;const ro=new ResizeObserver(()=>{if(view.clientWidth===lastW){apply();return}lastW=view.clientWidth;if(pin)center(pin[0],pin[1],sc);else fit()});ro.observe(view);

/* list of rezoned areas */
const R=D.regions.slice().sort((a,b)=>b.acres-a.acres),kinds={};R.forEach(r=>{const k=r.from+" → "+r.to;kinds[k]=(kinds[k]||0)+r.acres});
$("fType").innerHTML+=Object.entries(kinds).sort((a,b)=>b[1]-a[1]).map(([k,a])=>`<option value="${esc(k)}">${esc(k)} (${Math.round(a)} acres)</option>`).join("");
const list=()=>{const v=$("fType").value,l=R.filter(r=>!v||r.from+" → "+r.to===v);$("list").tBodies[0].innerHTML=l.map(r=>`<tr tabindex="0" data-id="${r.id}"><td>${esc(r.from)}</td><td><i class="sw" style="background:${COL[r.to]||"#555"}"></i>${esc(r.to)}</td><td>${Math.round(r.acres)}</td><td>${esc(r.near.join(", ")||"See map")}</td></tr>`).join("");$("count").textContent=`${l.length} areas, about ${Math.round(l.reduce((s,r)=>s+r.acres,0)).toLocaleString("en-US")} acres. Land that only gets a new district name isn’t counted. Select a row to see it on the map.`};
$("fType").onchange=list;list();
/* a point that is really in this area: its middle can fall in a neighbor when the area is U-shaped */
const inside=r=>{let b=[r.x,r.y],bd=1e9;const want=D.pairs.findIndex(p=>p[0]===r.from&&p[1]===r.to)+1;for(let v=-220;v<=220;v+=2)for(let u=-220;u<=220;u+=2){const d=u*u+v*v;if(d<bd&&[[0,0],[5,0],[-5,0],[0,5],[0,-5]].every(([i,j])=>at(r.x+u+i,r.y+v+j)===want)){bd=d;b=[r.x+u,r.y+v]}}return b};
const goR=e=>{const t=e.target.closest("tr[data-id]");if(!t)return;const r=R.find(r=>r.id===+t.dataset.id);ready.then(()=>{const[x,y]=inside(r);center(x,y,.8);spot(x,y,r.near.length?"Near "+r.near[0]:"Rezoned area");view.scrollIntoView({behavior:"smooth",block:"center"})})};
$("list").addEventListener("click",goR);$("list").addEventListener("keydown",e=>{if(e.key==="Enter")goR(e)});
const fromHash=()=>{const s=S.find(s=>s.s===location.hash.slice(1));if(s)ready.then(()=>pickStreet(s,false))};
addEventListener("hashchange",fromHash);fromHash();
window.__t={showPair,spot,S,D,at,pickStreet,ready};
}).catch(()=>{$("result").innerHTML=`<div class="verdict"><b>The map didn’t load.</b>Reload the page, or use the township maps linked below.</div>`});
}
