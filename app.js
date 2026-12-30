/* Toolboxes: pages. What is in each toolbox comes from boxes.js. Names, colors and toolboxes made on the site save in data/site.js.
   #  home   #u3 a toolbox (its drawers)   #u3-all everything in it   #u3-<drawer>   #all search everything
   #mine My toolbox   #share=... a toolbox someone sent   #help
   Toolboxes made on the site are numbered from 101. */
(function(){
"use strict";
const X=window.TBX,$=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const clone=o=>JSON.parse(JSON.stringify(o));
const YE=()=>window.YCH_EDIT||{},ADMIN=()=>!!(YE().isAdmin&&YE().isAdmin()),EDITING=()=>ADMIN()&&document.documentElement.classList.contains("pe-on");
const SITE=()=>YE().site||window.YCH_SITE||{};
const store={get(k,d){try{const v=localStorage.getItem("tbx-"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("tbx-"+k,JSON.stringify(v))}catch(e){}}};
const V=()=>document.getElementById("view"),H=()=>{const h=(location.hash||"").slice(1);try{return decodeURIComponent(h)}catch(e){return h}};
const GRIP='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="18" r="1.8"/><circle cx="15" cy="18" r="1.8"/></svg>';
const HOME='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>';
let TT;function toast(m,undo){let t=$("#mm-toast");if(!t){t=document.createElement("div");t.id="mm-toast";t.className="lan-toast pe-free";t.setAttribute("role","status");document.body.appendChild(t)}t.innerHTML=esc(m)+(undo?' <button type="button">Undo</button>':"");t.style.pointerEvents=undo?"auto":"";if(undo)t.querySelector("button").onclick=()=>{undo();t.classList.remove("on")};t.classList.add("on");clearTimeout(TT);TT=setTimeout(()=>t.classList.remove("on"),undo?7000:3000)}

/* ---------- pictures on the front of each toolbox ---------- */
const st='stroke="#13201f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const ART={
 timer:`<circle cx="50" cy="54" r="36" fill="#fff" ${st}/><path d="M50 54V18a36 36 0 0 1 31 54z" fill="#ff5a5f" ${st}/><path d="M42 8h16" ${st}/>`,
 present:`<rect x="10" y="12" width="80" height="50" rx="5" fill="#fff" ${st}/><path d="M50 62v14M30 92l20-16 20 16" fill="none" ${st}/><path d="M24 48l14-14 12 10 22-18" fill="none" stroke="#2f6fe0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
 film:`<rect x="8" y="34" width="84" height="52" rx="6" fill="#fff" ${st}/><path d="M8 34l6-18 78-2v20z" fill="#13201f" ${st}/><path d="M28 16l-6 16M50 15l-6 17M72 15l-6 17" stroke="#fff" stroke-width="6"/><path d="M42 48l22 12-22 12z" fill="#ffd23f" ${st}/>`,
 heart:`<path d="M50 88C16 66 8 48 11 33c4-16 26-19 39 1 13-20 35-17 39-1 3 15-5 33-39 55z" fill="#7fd9ab" ${st}/><path d="M36 46h.1M64 46h.1" stroke="#13201f" stroke-width="8" stroke-linecap="round"/><path d="M38 58q12 10 24 0" fill="none" ${st}/>`,
 stand:`<circle cx="50" cy="20" r="13" fill="#ffd23f" ${st}/><path d="M32 92V60l-18-20M68 92V60l18-20M32 60c0-16 8-22 18-22s18 6 18 22v8H32z" fill="#ff8a3d" ${st}/>`,
 path:`<path d="M20 90c0-24 60-18 60-40S26 38 26 12" fill="none" stroke="#13201f" stroke-width="20" stroke-linecap="round"/><path d="M20 90c0-24 60-18 60-40S26 38 26 12" fill="none" stroke="#ffd23f" stroke-width="10" stroke-linecap="round"/><circle cx="20" cy="88" r="8" fill="#ff5a5f" ${st}/><circle cx="26" cy="13" r="8" fill="#26de81" ${st}/>`,
 target:`<circle cx="46" cy="54" r="36" fill="#fff" ${st}/><circle cx="46" cy="54" r="21" fill="#8ea0ff" ${st}/><circle cx="46" cy="54" r="6" fill="#13201f"/><path d="M46 54l36-38M82 16l2-10M82 16l11-1" fill="none" ${st}/>`,
 star:`<path d="M50 8l13 27 29 4-21 20 5 29-26-14-26 14 5-29L8 39l29-4z" fill="#ffd23f" ${st}/>`,
 books:`<rect x="12" y="20" width="20" height="68" rx="3" fill="#ff5a5f" ${st}/><rect x="32" y="10" width="22" height="78" rx="3" fill="#ffd23f" ${st}/><path d="M58 26l18-6 18 62-18 6z" fill="#4b8bff" ${st}/><path d="M4 90h92" ${st}/>`,
 paint:`<path d="M50 12c-24 0-40 16-40 36s16 38 36 38c10 0 8-10 6-14-3-8 4-13 12-13h12c10 0 14-8 14-15 0-18-18-32-40-32z" fill="#fff" ${st}/><circle cx="30" cy="42" r="7" fill="#ff5a5f"/><circle cx="46" cy="28" r="7" fill="#ffd23f"/><circle cx="66" cy="32" r="7" fill="#4b8bff"/><circle cx="30" cy="62" r="7" fill="#26de81"/>`,
 pencil:`<rect x="12" y="10" width="58" height="80" rx="5" fill="#fff" ${st}/><path d="M24 30h34M24 46h24M24 62h16" ${st}/><path d="M50 78l4-16 30-32 12 11-31 32z" fill="#ffd23f" ${st}/>`,
 story:`<path d="M50 24C38 14 22 12 8 16v64c14-4 30-2 42 8 12-10 28-12 42-8V16c-14-4-30-2-42 8z" fill="#fff" ${st}/><path d="M50 24v64" ${st}/><circle cx="29" cy="42" r="8" fill="#ffd23f" ${st}/><path d="M64 40h16M64 54h16" ${st}/>`,
 plan:`<rect x="10" y="18" width="80" height="72" rx="6" fill="#fff" ${st}/><path d="M10 38h80" ${st}/><path d="M30 8v18M70 8v18" ${st}/><rect x="24" y="50" width="16" height="14" fill="#ff8a3d"/><rect x="48" y="50" width="28" height="14" fill="#4b8bff"/><rect x="24" y="70" width="34" height="10" fill="#26de81"/>`,
 mine:`<path d="M34 12a20 20 0 0 0-14 32l-10 34c-2 8 8 14 14 8l24-28a20 20 0 0 0 20-28L54 44 40 38l-2-14z" fill="#c9d3dc" ${st}/><path d="M62 60l22 26" stroke="#13201f" stroke-width="16" stroke-linecap="round"/><path d="M62 60l22 26" stroke="#ff5a5f" stroke-width="7" stroke-linecap="round"/>`};
const art=i=>`<svg viewBox="0 0 100 100" aria-hidden="true">${ART[i]||ART.mine}</svg>`;

/* ---------- toolboxes: the ones from boxes.js, then the ones made here ---------- */
const S0=()=>Object.assign({boxes:[],hid:[]},clone(SITE().bank||{}));
const own=()=>((SITE().bank||{}).boxes||[]);
const hid=()=>new Set((SITE().bank||{}).hid||[]);
const boxes=()=>X.BOXES.concat(own().map(b=>Object.assign({b:b.bg||"#fff7c2",c:b.c||"#d9a400",i:"mine",mine:1,sites:[]},b,{b:b.bg||"#fff7c2"})));
const box=n=>boxes().find(b=>b.n===+n);
const tname=n=>((SITE().themes||{})[n]||{}).name||(box(n)||{}).t||"",tsub=n=>((SITE().themes||{})[n]||{}).sub||(box(n)||{}).d||"";
/* edit.js changes names and colors through these */
const UT={};const syncUT=()=>{boxes().forEach(b=>{if(!UT[b.n])UT[b.n]={bg:b.b}});Object.keys(UT).forEach(n=>{if(!box(n))delete UT[n]});window.PE=boxes().map(b=>({n:b.n,t:b.t,d:b.d||"",lessons:[]}))};syncUT();
const BG=n=>((SITE().unitBg||{})[n])||(UT[n]||{}).bg||"#fff7c2",COL=n=>(box(n)||{}).c||"#5b6b7d";
const save=(f,msg)=>{const s=S0(),before=SITE().bank?clone(SITE().bank):{boxes:[],hid:[]};f(s);if(!YE().setBank||!YE().setBank(s)){toast("Sign in with Admin to change this.");return false}syncUT();if(msg)toast(msg,()=>{YE().setBank(before);syncUT();go()});return true};
const items=async n=>{const b=box(n);if(!b)return [];if(b.mine)return (b.items||[]).map(x=>Object.assign({tags:[]},x));return X.load(+n)};
const shown=L=>{const h=hid();return h.size?L.filter(x=>!h.has(x.id)):L};

/* ---------- My toolbox (this device) ---------- */
let ME=store.get("mine",[]);const inMine=id=>ME.some(x=>x.id===id),keepMine=()=>store.set("mine",ME);
const snapOf=x=>{const o={id:x.id,b:x.b,t:x.t,d:String(x.d||"").slice(0,240),u:x.u,k:x.k};if(x.img)o.img=x.img;if(x.pic)o.pic=1;if(x.note)o.note=x.note;return o};

/* ---------- top bar ---------- */
function crumbs(){const h=H(),home=!h,m=/^u(\d+)(?:-(.+))?$/.exec(h),T=[["all","Search everything"],["mine",`My toolbox${ME.length?" ("+ME.length+")":""}`]];
 $("#crumbs").innerHTML=(home&&!EDITING()?"":`<button data-go="" class="homeb"${home?' aria-current="page"':""}>${HOME}Home</button>`)+(m&&box(m[1])?`<button class="tb-trail" data-go="u${m[1]}">${esc(tname(m[1]))}</button>`:"")+T.map(([k,t],i)=>`<button class="${i?"reqb2":"reqb"}" data-go="${k}"${h===k?' aria-current="page"':""}>${esc(t)}</button>`).join("")+`<button class="reqb2 helpb" data-go="help"${h==="help"?' aria-current="page"':""}>Help</button>`}
const setCat=n=>{const v=V();v.classList.toggle("catc",!!n);if(n){v.style.setProperty("--cat",COL(n));v.style.setProperty("--catbg",BG(n))}else{v.style.removeProperty("--cat");v.style.removeProperty("--catbg")}};

/* ---------- home ---------- */
const CNT=store.get("counts",{});
const many=n=>n===1?"1 tool":Number(n).toLocaleString()+" tools";
function tile(b){return `<button data-go="u${b.n}" data-pe="v.box${b.n}" class="tile utile tkb" style="--c:${b.c};background:${BG(b.n)};color:#13201f"><span class="tkb-h" aria-hidden="true"></span><span class="tkb-lid" aria-hidden="true"><i></i></span><span class="tkb-in"><span class="tkb-w"><h3 data-bind="tn:${b.n}:name">${esc(tname(b.n))}</h3><p data-bind="tf:${b.n}:sub">${esc(tsub(b.n))}</p></span><span class="tkb-a">${art(b.i)}</span></span><span class="stars"><span class="chip" data-cnt="${b.n}">${b.mine?many((b.items||[]).length):CNT[b.n]?many(CNT[b.n]):"Open"}</span></span></button>`}
function home(){setCat(0);
 const start=store.get("hidestart",false)?`<p class="noprint" style="margin:10px 0 0"><button class="starthide" data-act="showstart">Show "Start here"</button></p>`:`<section class="start noprint" aria-label="Start here"><h2>Start here</h2><p>What do you need?</p><div class="sgrid">
 <div class="scard"><h3>I know the topic</h3><p>Search every toolbox at once, like "waiting" or "feelings".</p><button class="btn" data-go="all">Search everything</button></div>
 <div class="scard"><h3>I want to look around</h3><p>Pick a toolbox below, then open a drawer.</p><button class="btn" data-go="u1">Open Visuals</button></div>
 <div class="scard"><h3>I'm getting a set ready</h3><p>Put tools in My toolbox, then print the list or send a link.</p><button class="btn" data-go="mine">Open My toolbox</button></div></div>
 <button class="starthide" data-act="hidestart">Hide "Start here"</button></section>`;
 V().innerHTML=start+`<h2 class="lsec" style="margin-top:6px">Pick a toolbox</h2><div class="grid tkbs">${boxes().map(tile).join("")}</div>${ADMIN()?`<p class="noprint pe-free"><button type="button" class="btn ghost" data-act="newbox">Make a new toolbox</button></p>`:""}`;
 counts()}
let CJOB=null;
function counts(){return CJOB=CJOB||(async()=>{for(const b of X.BOXES){try{const n=b.count&&!X.DATA[b.n]?await b.count():shown(await X.load(b.n)).length;setCnt(b.n,n)}catch(e){}}})().finally(()=>{CJOB=null})}
function setCnt(n,c){if(!c)return;CNT[n]=c;store.set("counts",CNT);const el=$(`[data-cnt="${n}"]`);if(el&&el.textContent!==many(c))el.textContent=many(c)}

/* ---------- one tool ---------- */
const KC=["#2f6fe0","#1fa86a","#c93a9c","#f37321","#7a48d6","#0f7f8a","#b3261e","#5b6b7d","#8a5a32"];
const kcol=k=>{let h=0;for(const c of String(k))h=(h*31+c.charCodeAt(0))>>>0;return KC[h%KC.length]};
const oneTag=t=>`<button type="button" class="tb-tag" data-tag="${esc(t)}">${esc(t)}</button>`;
function card(x,o){o=o||{};const v=X.yt(x.u),ed=o.ed,E=(k,ph)=>ed?` class="shop-ed" contenteditable="true" spellcheck="true" data-f="${k}" data-ph="${ph}"`:"";
 return `<article class="mm-c tb-c${x.pic?" tb-pic":""}" data-i="${esc(x.id)}">${ed?`<div class="mm-tools"><span class="shop-grip" data-grip role="button" tabindex="0" aria-label="Drag to move. Arrow keys work too.">${GRIP}</span><button type="button" class="tr-a" data-act="delown">Remove</button></div>`:""}
 ${x.img?`<a class="tb-img" href="${esc(x.u)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${esc(x.img)}" alt="" loading="lazy"></a>`:""}
 <div class="mm-h"><h4${E("t","Name")}>${ed?esc(x.t):x.u?`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`:esc(x.t)}</h4></div>
 ${x.d||ed?`<p${E("d","A few words about it")}>${esc(x.d||"")}</p>`:""}${x.q?`<p class="mm-q">${esc(x.q)}</p>`:""}
 <p class="mm-m"><i style="--k:${kcol(x.k)}">${esc(x.k||"Tool")}</i>${esc(x.note||"")}${o.where?`<a class="mm-tp" href="#u${x.b}" style="--c:${COL(x.b)};--b:${BG(x.b)}">${esc(tname(x.b))}</a>`:""}</p>
 ${x.need?`<p class="tb-need"><b>You need:</b> ${esc(x.need)}</p>`:""}${x.warn?`<p class="msafe">${esc(x.warn)}</p>`:""}
 ${x.tags&&x.tags.length&&!o.noTags?`<p class="tb-tags">${x.tags.slice(0,6).map(oneTag).join("")}</p>`:""}
 <div class="mm-a noprint">${x.u?`<a class="lnk tb-open" href="${esc(x.u)}" target="_blank" rel="noopener">${v?"Watch":x.pic?"Open picture":"Open"}</a>`:""}${(x.more||[]).filter(l=>X.web(l[1])&&l[1]!==x.u).map(l=>`<a class="lnk" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join("")}<button type="button" class="lnk mm-add${inMine(x.id)?" on":""}" data-act="mine" aria-pressed="${inMine(x.id)}">${inMine(x.id)?"In my toolbox":"Add to my toolbox"}</button>${ADMIN()&&!o.ed?`<button type="button" class="lnk" data-act="put">Put in a toolbox</button>`:""}${EDITING()&&!o.ed&&!o.mine&&x.b<100?`<button type="button" class="lnk" data-act="hide1">Hide from this site</button>`:""}</div></article>`}
/* every tool drawn on the page, by id, so buttons know what they are on */
const ON=new Map();const draw=(L,o)=>L.map(x=>{ON.set(x.id,x);return card(x,o)}).join("");

/* ---------- finding things ---------- */
let F={q:"",k:new Set(),t:new Set(),box:new Set(),view:store.get("view","cards")},SHOW=48,LIST=null;
const clearF=()=>{F.q="";F.k.clear();F.t.clear();F.box.clear();SHOW=48};
const words=()=>F.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
const hay=x=>x._h||(Object.defineProperty(x,"_h",{value:[x.t,x.d,x.q,x.k,x.g,x.note,x.x,x.need,(x.tags||[]).join(" ")].join(" ").toLowerCase(),configurable:true}),x._h);
const hit=x=>words().every(w=>hay(x).includes(w))&&(!F.k.size||F.k.has(x.k))&&(!F.t.size||(x.tags||[]).some(t=>F.t.has(t)));
const rank=L=>{const w=words();if(!w.length)return L;const s=x=>{const t=x.t.toLowerCase();return (t.startsWith(w[0])?0:1)+(w.every(y=>t.includes(y))?0:3)};return L.map((x,i)=>[s(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(a=>a[2])};
const tally=(L,f)=>{const m=new Map();L.forEach(x=>[].concat(f(x)||[]).forEach(v=>m.set(v,(m.get(v)||0)+1)));return [...m].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(b[0]))};
/* a dropdown where several can be checked, with a box to find one */
const pickBox=(key,label,opts,set)=>opts.length<2?"":`<details class="tb-pick" data-pick="${key}"><summary>${esc(label)}${set.size?` <b>${set.size}</b>`:""}</summary><div class="tb-pl">${opts.length>12?`<input type="search" data-pf placeholder="Find one" aria-label="Find one in ${esc(label)}">`:""}<div class="tb-po">${opts.slice(0,150).map(([v,n,t])=>`<label><input type="checkbox" value="${esc(v)}"${set.has(v)||set.has(+v)?" checked":""}><span>${esc(t||v)}</span><small>${n.toLocaleString()}</small></label>`).join("")}</div></div></details>`;
const tools=(ph,L,o)=>`<div class="mtools noprint"><input type="search" data-q value="${esc(F.q)}" placeholder="${esc(ph)}" aria-label="${esc(ph)}">${o&&o.boxes?pickBox("box","Toolbox",boxes().map(b=>[String(b.n),L.filter(x=>x.b===b.n).length,tname(b.n)]).filter(x=>x[1]),F.box):""}${pickBox("k","Kind",tally(L,x=>x.k),F.k)}${pickBox("t","Tags",tally(L,x=>x.tags),F.t)}<div class="mtypes" role="group" aria-label="How it looks">${[["cards","Cards"],["list","List"]].map(([k,t])=>`<button type="button" class="chipb${F.view===k?" on":""}" data-view="${k}" aria-pressed="${F.view===k}">${t}</button>`).join("")}</div></div>`;
const table=(L,o)=>`<div class="rq-tw"><table class="rq-t mm-t"><thead><tr><th>Name</th><th>Kind</th>${o.where?"<th>Toolbox</th>":"<th>Drawer</th>"}<th>Tags</th><th class="noprint">My toolbox</th></tr></thead><tbody>${L.map(x=>{ON.set(x.id,x);return `<tr data-i="${esc(x.id)}"><td>${x.u?`<a class="mopen" href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`:esc(x.t)}<small>${esc(x.note||"")}</small></td><td>${esc(x.k)}</td><td>${o.where?`<a class="mm-tp" href="#u${x.b}" style="--c:${COL(x.b)};--b:${BG(x.b)}">${esc(tname(x.b))}</a>`:esc(x.g||"")}</td><td>${(x.tags||[]).slice(0,4).map(oneTag).join("")}</td><td class="noprint"><button type="button" class="lnk mm-add${inMine(x.id)?" on":""}" data-act="mine" aria-pressed="${inMine(x.id)}">${inMine(x.id)?"In":"Add"}</button></td></tr>`}).join("")}</tbody></table></div>`;
function results(L,o){const f=rank(L.filter(hit));
 if(!f.length)return `<p class="tb-none">Nothing matches. <button type="button" class="tr-a" data-act="clearq">Clear the search</button></p>`;
 return `<p class="note tb-n" role="status">${many(f.length)}${F.k.size||F.t.size||F.box.size||F.q?` <button type="button" class="tr-a" data-act="clearq">Clear</button>`:""}</p>${F.view==="list"?table(f.slice(0,SHOW),o):`<div class="mm-grid">${draw(f.slice(0,SHOW),o)}</div>`}${f.length>SHOW?`<button type="button" class="btn ghost" data-act="more" style="margin:16px 0">Show more</button>`:""}`}
const wait=t=>`<p class="tb-none" role="status">Opening ${esc(t)}...</p>`,oops=`<p class="tb-none">This toolbox couldn't open right now. <button type="button" class="tr-a" data-act="again">Try again</button></p>`;

/* ---------- a toolbox ---------- */
function cover(b,sub){return `<section class="ucover tb-cover" style="background:${BG(b.n)};--c:${b.c}"><div class="unum long" data-bind="tn:${b.n}:name">${esc(tname(b.n))}</div><p data-bind="tf:${b.n}:sub">${esc(sub||tsub(b.n))}</p><span class="art" aria-hidden="true">${art(b.i)}</span></section>`}
let TURN=0;
async function boxPage(n,dr){const b=box(n),me=++TURN;setCat(n);
 const links=(b.sites||[]).map(s=>`<a href="https://cap136.github.io/${esc(s[0])}/${esc(s[2])}" target="_blank" rel="noopener">Open ${esc(s[1])}</a>`).join("");
 const frame=(menu,body)=>V().innerHTML=cover(b)+`<div class="umenu noprint">${menu}${links}</div><div class="upanel pe-free">${body}</div>`;
 if(!b.mine&&!X.DATA[n])frame("",wait(tname(n)));
 let L;try{L=shown(await items(n))}catch(e){if(me===TURN)frame("",oops);return}if(me!==TURN)return;if(!b.mine)setCnt(n,L.length);
 if(b.mine)return ownBox(b,L,frame);
 const G=[];L.forEach(x=>{let g=G.find(y=>y.t===x.g);if(!g)G.push(g={t:x.g,id:X.slug(x.g),n:0,p:[]});g.n++;if(g.p.length<3)g.p.push(x.t)});
 const g=dr&&dr!=="all"?G.find(y=>y.id===dr):null,closed=!dr||(dr!=="all"&&!g),W=g?L.filter(x=>x.g===g.t):L;
 const hidden=EDITING()?(await items(n)).filter(x=>hid().has(x.id)):[];if(me!==TURN)return;
 frame(`<button data-go="u${n}"${closed?' class="on" aria-current="page"':""}>Drawers</button><button data-go="u${n}-all"${dr==="all"?' class="on" aria-current="page"':""}>Everything</button>${g?`<button class="on" aria-current="page" data-go="u${n}-${g.id}">${esc(g.t)}</button>`:""}`,
  tools(g?"Search this drawer":"Search this toolbox",W)+(L.miss?`<p class="msafe">Part of this toolbox didn't load. <button type="button" class="tr-a" data-act="again">Try again</button></p>`:"")+`<div id="mm-list"></div>`+(hidden.length?`<h3 class="lsec">Hidden from this site</h3><p class="lede">Only you see this list. The sites they come from didn't change.</p><ul class="tb-hid">${hidden.map(x=>`<li data-h="${esc(x.id)}">${esc(x.t)} <button type="button" class="tr-a" data-act="show1">Put back</button></li>`).join("")}</ul>`:""));
 LIST=()=>{const busy=words().length||F.k.size||F.t.size;$("#mm-list").innerHTML=closed&&!busy?`<div class="tb-chest">${G.map(y=>`<button type="button" class="tb-dr" data-go="u${n}-${y.id}"><span class="tb-lab"><b>${esc(y.t)}</b><small>${esc(y.p.join(", "))}</small></span><span class="tb-pull" aria-hidden="true"></span><span class="tb-dn">${y.n.toLocaleString()}</span></button>`).join("")}</div>`:results(W,{})};LIST()}
/* a toolbox made on this site */
function ownBox(b,L,frame){const ed=EDITING();
 frame(ADMIN()?`<button type="button" data-act="addown">Add a link</button><button data-go="all">Find tools to add</button>${ed?`<button type="button" data-act="delbox">Remove this toolbox</button>`:""}`:"",
  (L.length>8?tools("Search this toolbox",L):"")+`<div id="mm-list"></div>`);
 LIST=()=>{$("#mm-list").innerHTML=!L.length?`<p class="tb-none">This toolbox is empty.${ADMIN()?" Search everything, then tap Put in a toolbox on what you want.":""}</p>`:ed?`<div class="mm-grid" data-own="${b.n}">${draw(L,{ed:1,noTags:1})}</div>`:results(L,{noTags:0})};LIST()}

/* ---------- search everything ---------- */
const TOPICS=[["Calming",/\bcalm|\bbreath|regulat/],["Feelings",/\bfeeling|\bemotion/],["Waiting and turns",/\bwait(ing)?\b(?! until)|tak(e|ing) turns|turn-taking|\bmy turn\b/],["Transitions",/\btransition|\bline up|lining up|\bclean ?up/],["Asking for help",/ask(ing)? for (help|a break|what)|\brequesting|request a break/],["Friendship",/\bfriend/],["Communication",/\bcommunicat|\baac\b|talking board/],["Reinforcement",/\breinforce|\btoken|\breward/],["Why behavior happens",/functions? of behavior|\bfba|why behavior/],["The brain",/\bbrain(?! break)/],["Following directions",/follow(ing)? (a |the |\d-step )?direction|follow(ing)? instruction/],["Self-control",/self-control|self control|\bimpuls/]];
let ANY=null;const topicHit=x=>!ANY||ANY.test(hay(x));
async function allPage(){setCat(0);const me=++TURN;
 V().innerHTML=`<section class="ucover noprint" style="background:var(--soft)"><div class="unum long"><span data-tn="all">Search everything</span></div><p>One search across every toolbox.</p></section><div class="pe-free"><div class="tb-top noprint" role="group" aria-label="Common topics">${TOPICS.map(([t],i)=>`<button type="button" class="chipb" data-topic="${i}" aria-pressed="false">${esc(t)}</button>`).join("")}</div><div id="tb-tools"></div><div id="mm-list">${wait("every toolbox")}</div></div>`;
 let L=[],left=X.BOXES.length,bad=0;const drawTools=()=>{if($(".tb-pick[open]"))return;const a=document.activeElement,was=a&&a.matches("[data-q]"),at=was?a.selectionStart:0;$("#tb-tools").innerHTML=tools("Search tools, topics or titles",L,{boxes:1});if(was){const i=$("#tb-tools [data-q]");i.focus();i.setSelectionRange(at,at)}};
 LIST=()=>{const busy=words().length||F.k.size||F.t.size||F.box.size||ANY;const load=left?`<p class="note" role="status">Still opening ${left} toolbox${left===1?"":"es"}...</p>`:bad?`<p class="msafe">${bad} toolbox${bad===1?"":"es"} didn't open, so this isn't everything. <button type="button" class="tr-a" data-act="again">Try again</button></p>`:"";
  if(!busy){$("#mm-list").innerHTML=load+`<p class="tb-none">Type a word above, or tap a topic. ${many(L.length)} to look through.</p>`;return}
  const f=rank(L.filter(x=>(!F.box.size||F.box.has(x.b))&&topicHit(x)&&hit(x)));
  if(!f.length){$("#mm-list").innerHTML=load+(left?"":results([],{}));return}
  if(F.box.size===1||F.view==="list"){const w=F.q;$("#mm-list").innerHTML=load+results(f,{where:1});return}
  const by=tally(f,x=>x.b);$("#mm-list").innerHTML=load+`<p class="note tb-n" role="status">${many(f.length)} in ${by.length} toolbox${by.length===1?"":"es"} <button type="button" class="tr-a" data-act="clearq">Clear</button></p>`+by.map(([n,c])=>`<section class="mm-g" style="--cat:${COL(n)}"><h3 class="lsec"><a href="#u${n}">${esc(tname(n))}</a></h3><div class="mm-grid">${draw(f.filter(x=>x.b===n).slice(0,4),{})}</div>${c>4?`<button type="button" class="btn ghost" data-act="onebox" data-n="${n}" style="margin-top:12px">See all ${c.toLocaleString()} in ${esc(tname(n))}</button>`:""}</section>`).join("")};
 own().forEach(b=>(b.items||[]).forEach(x=>{if(x.own)L.push(Object.assign({tags:[]},x,{b:b.n}))}));
 X.BOXES.forEach(b=>X.load(b.n).then(I=>{if(me===TURN)L=L.concat(shown(I))},()=>{bad++}).then(()=>{left--;if(me!==TURN)return;drawTools();clearTimeout(allPage.t);allPage.t=setTimeout(()=>{if(me===TURN)LIST()},left?120:0)}));drawTools()}

/* ---------- My toolbox, and one somebody sent ---------- */
const packed=()=>btoa(unescape(encodeURIComponent(JSON.stringify(ME.map(x=>[x.t,x.u,x.k,x.b,x.id]))))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unpacked=s=>{try{return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/"))))).filter(a=>Array.isArray(a)&&a[0]).slice(0,300).map(a=>({t:String(a[0]),u:X.web(a[1]),k:String(a[2]||"Tool"),b:box(a[3])?+a[3]:1,id:String(a[4]||a[1]),d:"",tags:[]}))}catch(e){return []}};
function minePage(sent){setCat(0);TURN++;const L=sent||ME;
 V().innerHTML=`<section class="ucover" style="background:var(--soft)"><div class="unum long"><span data-tn="mine">${sent?"A toolbox for you":"My toolbox"}</span></div><p>${sent?"Someone picked these tools for you.":"The tools you picked. They stay on this device until you send a link."}</p><span class="art" aria-hidden="true">${art("mine")}</span></section>
 <div class="pe-free"><div class="row noprint tb-row">${sent?`<button class="btn" data-act="take">Add these to my toolbox</button>`:""}${L.length?`<button class="btn${sent?" ghost":""}" data-act="print">Print</button>`:""}${!sent&&L.length?`<button class="btn ghost" data-act="send">Copy a link to send</button><button class="btn ghost" data-act="empty">Empty it</button>${ADMIN()?`<button class="btn ghost" data-act="keepbox">Make it a toolbox on the home page</button>`:""}`:""}</div>
 ${L.length?`<div class="mm-grid"${sent?"":' data-own="mine"'}>${draw(L.map(x=>Object.assign({tags:[]},x)),{where:1,noTags:1,mine:1}).replace(/<article class="mm-c tb-c([^>]*)>/g,(m)=>sent?m:m+`<div class="mm-tools noprint"><span class="shop-grip" data-grip role="button" tabindex="0" aria-label="Drag to move. Arrow keys work too.">${GRIP}</span></div>`)}</div>`:`<p class="tb-none">${sent?"This link doesn't have any tools in it.":'Nothing here yet. Tap Add to my toolbox on anything you find. <button type="button" class="tr-a" data-go="all">Search everything</button>'}</p>`}</div>`}

/* ---------- help ---------- */
function help(){setCat(0);TURN++;const q=[["Where do the tools come from?","From the sites they belong to. Toolboxes reads them each time you open one, so when a site changes, this changes too."],["Why does a tool open another site?","It opens in a new tab, right where that tool lives. Videos play here in a box."],["Where does My toolbox go?","It stays on this device. Use Copy a link to send it to someone or open it on your phone."],["Can I print?","Yes. Print My toolbox, or any page here. Worksheets and cards print from the site they open."],["Something didn't load.","Tap Try again. The rest of the toolbox still works while one site is down."],["Do I need to sign in?","No."]];
 V().innerHTML=`<section class="card hpage"><h2>Help</h2><p class="lede">Every bank from the work sites, in one place.</p><div class="hnav noprint"><button class="btn" data-act="tour">Take the 1-minute tour</button></div>
 <h3>How it's set up</h3><ul><li><b>Toolboxes</b> are on the home page. Each one holds one kind of thing.</li><li><b>Drawers</b> sort what's inside. Open one, or tap <b>Everything</b>.</li><li><b>Kind</b> and <b>Tags</b> are lists. Check as many as you want.</li><li><b>Search everything</b> looks in every toolbox at once.</li><li><b>My toolbox</b> holds what you pick, to print or send.</li></ul>
 <h3>Questions</h3><div class="faq">${q.map(([a,b])=>`<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join("")}</div>
 ${ADMIN()?`<h3>For you, as admin</h3><ul><li><b>Edit page</b> is the same editor as your other sites. Tap to pick, tap again to type, drag to move, corner dots to resize. Enter makes a new line. Tap off to save.</li><li>Rename a toolbox once and it changes everywhere.</li><li><b>Make a new toolbox</b> is at the bottom of the home page. Fill it with <b>Put in a toolbox</b> on any tool, or <b>Add a link</b> for your own. In Edit page, drag tools by the dots.</li><li>In Edit page, <b>Hide from this site</b> takes a tool off Toolboxes only. The site it came from doesn't change.</li><li>To change a tool itself, open it and edit it on its own site.</li><li>Toolboxes you make are on the public site, so keep student names and private links out of them.</li><li>To save for everyone, your GitHub key has to include <b>Toolboxes</b>.</li></ul>`:""}</section>`}

/* ---------- 1-minute tour ---------- */
const TOUR={on:false,i:0,steps:[["",".tkbs .tkb","Pick a toolbox","Each one holds one kind of thing, like visuals or trainings."],["u1",".tb-dr","Open a drawer","Drawers sort what's inside. The number is how many tools are in it."],["u1",".mtools","Find it fast","Search, or check a few kinds and tags."],["u1-all",".tb-c","Grab a tool","Open it, or add it to My toolbox for later."],["all",".tb-top","Search everything","One search across every toolbox. Tap a topic to start."],["mine",".ucover","My toolbox","What you picked, ready to print or send."]]};
function tourGo(){const s=TOUR.steps[TOUR.i];if(H()!==s[0])location.hash=s[0];let n=0;const w=()=>{if(!TOUR.on)return;if($(s[1])||n++>30)tourDraw();else setTimeout(w,150)};setTimeout(w,180)}
function tourEnd(){TOUR.on=false;const t=$("#tour");if(t)t.remove()}
function tourDraw(){if(!TOUR.on)return;const s=TOUR.steps[TOUR.i],el=$(s[1]),n=TOUR.steps.length,last=TOUR.i===n-1;let t=$("#tour");if(!t){t=document.createElement("div");t.id="tour";t.className="tour";t.setAttribute("role","dialog");t.setAttribute("aria-modal","true");t.setAttribute("aria-labelledby","tourh");document.body.appendChild(t)}
 t.innerHTML=`<div class="tspot${el?"":" none"}"></div><div class="ttip"><span class="tcount">${TOUR.i+1} of ${n}</span><h3 id="tourh">${esc(s[2])}</h3><p>${esc(s[3])}</p><div class="row">${TOUR.i?`<button class="btn ghost" data-tour="back">Back</button>`:""}<button class="btn" data-tour="next">${last?"Finish":"Next"}</button>${last?"":`<button class="tskip" data-tour="end">Skip the tour</button>`}</div></div>`;
 if(el){const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-40)el.scrollIntoView({block:r.height>innerHeight*.6?"start":"center"})}tourPlace();t.querySelector('[data-tour="next"]').focus()}
function tourPlace(){const t=$("#tour");if(!t||!TOUR.on)return;const el=$(TOUR.steps[TOUR.i][1]),sp=$(".tspot",t),tip=$(".ttip",t),tw=tip.offsetWidth,th=tip.offsetHeight;if(!el){tip.style.left=(innerWidth-tw)/2+"px";tip.style.top=(innerHeight-th)/2+"px";return}
 const r=el.getBoundingClientRect(),top=Math.max(4,r.top-8),bot=Math.min(innerHeight-4,r.bottom+8);Object.assign(sp.style,{left:Math.max(4,r.left-8)+"px",top:top+"px",width:Math.min(innerWidth-8,r.width+16)+"px",height:Math.max(20,bot-top)+"px"});let y=bot+12;if(y+th>innerHeight-8)y=top-th-12;if(y<8)y=Math.max(8,innerHeight-th-12);tip.style.left=Math.min(Math.max(12,r.left),Math.max(12,innerWidth-tw-12))+"px";tip.style.top=y+"px"}
addEventListener("scroll",tourPlace,{passive:true});addEventListener("resize",tourPlace);
document.addEventListener("click",e=>{const b=e.target.closest("[data-tour]");if(!b)return;e.stopPropagation();const k=b.dataset.tour;if(k==="end"||(k==="next"&&TOUR.i===TOUR.steps.length-1))return tourEnd();TOUR.i+=k==="next"?1:-1;tourGo()},true);
document.addEventListener("keydown",e=>{if(TOUR.on&&e.key==="Escape")tourEnd()});

/* ---------- boxes to fill in (admin): one at a time ---------- */
function dlg(title,body){let d=$("#mm-dlg");if(!d){d=document.createElement("dialog");d.id="mm-dlg";d.className="pe-free sup mm-dlg";document.body.appendChild(d);d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-x]"))d.close()})}
 d.innerHTML=`<form><div class="mm-dh"><h3 class="lsec">${esc(title)}</h3><button type="button" class="btn ghost" data-x>Close</button></div>${body}<p class="sup-err" role="alert" hidden></p></form>`;if(!d.open)d.showModal();return d}
const bad=(d,m)=>{const p=$(".sup-err",d);p.hidden=false;p.textContent=m};
const SW=[["#ff5a5f","#ffe1e1"],["#2f6fe0","#dce7ff"],["#1fa86a","#d3f3e2"],["#d9a400","#fff0bf"],["#8b238f","#f0dcf2"],["#f37321","#ffe2cc"],["#0f9aa8","#cff0f3"],["#5b6b7d","#e3e8ef"]];
function newBox(first,after){const d=dlg("Make a new toolbox",`<label><span>Name</span><input name="t" required maxlength="50" autocomplete="off"></label><label><span>What it's for</span><input name="d" maxlength="120" autocomplete="off"></label><fieldset class="tb-sw"><legend>Color</legend>${SW.map((c,i)=>`<label style="--c:${c[0]};--b:${c[1]}"><input type="radio" name="c" value="${i}"${i===own().length%SW.length?" checked":""} aria-label="Color ${i+1}"></label>`).join("")}</fieldset><button class="btn">Make it</button>`);
 $("form",d).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),t=String(f.get("t")||"").trim();if(!t)return;const n=Math.max(100,...own().map(b=>b.n))+1,c=SW[+f.get("c")||0];if(save(s=>s.boxes.push({n,t,d:String(f.get("d")||"").trim(),c:c[0],bg:c[1],items:(first||[]).map(x=>Object.assign(snapOf(x),{from:x.b}))}),"Toolbox made.")){d.close();if(after)after(n);else{location.hash="u"+n}}};$("input",d).focus()}
function putIn(x){const O=own(),d=dlg("Put it in a toolbox",`<p style="margin:0;font-weight:800">${esc(x.t)}</p>${O.length?`<div class="tr-tl">${O.map(b=>`<label><input type="checkbox" value="${b.n}"${(b.items||[]).some(y=>y.id===x.id)?" checked":""}> ${esc(tname(b.n))}</label>`).join("")}</div>`:`<p style="margin:0">You haven't made a toolbox yet.</p>`}<button type="button" class="btn ghost" data-nb>Make a new toolbox for it</button>`);
 $("form",d).onsubmit=e=>e.preventDefault();$("[data-nb]",d).onclick=()=>newBox([x],()=>go());
 $$("input[type=checkbox]",d).forEach(i=>i.onchange=()=>save(s=>{const b=s.boxes.find(y=>y.n===+i.value);b.items=(b.items||[]).filter(y=>y.id!==x.id);if(i.checked)b.items.push(Object.assign(snapOf(x),{from:x.b}))},i.checked?"Put in "+tname(i.value)+".":"Taken out."))}
const link=u=>{u=String(u||"").trim();if(!u)return "";try{const x=new URL(/^https?:/i.test(u)?u:"https://"+u);return /^https?:$/.test(x.protocol)&&/\.[a-z]{2,}$/i.test(x.hostname)?(window.YCH_VIDEO?window.YCH_VIDEO.fix(x.href):x.href):""}catch(e){return ""}};
function addOwn(n){const d=dlg("Add a link",`<label><span>Link</span><input name="u" inputmode="url" required autocomplete="off"></label><label><span>Name</span><input name="t" required autocomplete="off"></label><label><span>A few words about it</span><input name="d" autocomplete="off"></label><label><span>Kind</span><input name="k" list="tb-kinds" autocomplete="off" value="Website"><datalist id="tb-kinds">${["Website","Video","Printable","Slideshow","Book","Game","Tool","Handout"].map(k=>`<option value="${k}">`).join("")}</datalist></label><button class="btn">Add it</button>`);
 $("form",d).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),v=k=>String(f.get(k)||"").trim(),u=link(v("u"));if(!u)return bad(d,"That link doesn't look right. Paste the whole address.");if(save(s=>{const b=s.boxes.find(y=>y.n===n);(b.items=b.items||[]).push({id:"own:"+Date.now().toString(36),own:1,b:n,t:v("t"),d:v("d"),u,k:v("k")||"Website",img:X.cover(u)||undefined})},"Added.")){d.close();go()}};$("input",d).focus()}

/* ---------- edits on the page (Edit page on, in a toolbox made here) ---------- */
const ownN=t=>{const g=t.closest("[data-own]");return g&&g.dataset.own!=="mine"?+g.dataset.own:0};
document.addEventListener("focusout",e=>{const t=e.target;if(!t.dataset||!t.dataset.f||!EDITING())return;const n=ownN(t);if(!n)return;const id=t.closest("[data-i]").dataset.i,k=t.dataset.f,v=t.innerText.replace(/\u00a0/g," ").trim(),x=(box(n).items||[]).find(y=>y.id===id);if(!x||(x[k]||"")===v)return;if(!v&&k==="t"){t.textContent=x.t;return}save(s=>{s.boxes.find(b=>b.n===n).items.find(y=>y.id===id)[k]=v})});
document.addEventListener("paste",e=>{const t=e.target.closest&&e.target.closest("#view .shop-ed[data-f]");if(!t)return;e.preventDefault();document.execCommand("insertText",false,e.clipboardData.getData("text/plain"))});
document.addEventListener("keydown",e=>{const t=e.target.closest&&e.target.closest("#view .shop-ed");if(t){if(e.key==="Escape")t.blur();else if(e.key==="Enter"){e.preventDefault();document.execCommand("insertLineBreak")}}
 const g=e.target.closest&&e.target.closest("[data-grip]");if(g&&/^Arrow/.test(e.key)){e.preventDefault();const c=g.closest(".mm-c"),f=/Left|Up/.test(e.key),o=f?c.previousElementSibling:c.nextElementSibling;if(o){f?o.before(c):o.after(c);dropped(c);g.focus()}}});
function dropped(c){const G=c.closest("[data-own]");if(!G)return;const ids=$$(".mm-c",G).map(x=>x.dataset.i),by=(a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id);if(G.dataset.own==="mine"){ME.sort(by);keepMine()}else save(s=>s.boxes.find(b=>b.n===+G.dataset.own).items.sort(by))}
document.addEventListener("pointerdown",e=>{const g=e.target.closest&&e.target.closest("#view [data-grip]");if(!g)return;e.preventDefault();const c=g.closest(".mm-c"),G=c.closest("[data-own]");if(!G)return;c.classList.add("drag");let y=e.clientY,x=e.clientX,raf,moved=false;
 const at=()=>{const el=document.elementFromPoint(x,y),o=el&&el.closest(".mm-c");if(o&&o!==c&&G.contains(o)){const r=o.getBoundingClientRect();(r.width>G.clientWidth*.7?y>r.top+r.height/2:x>r.left+r.width/2)?o.after(c):o.before(c);moved=true}};
 const tick=()=>{const d=y<90?-14:y>innerHeight-90?14:0;if(d){scrollBy(0,d);at()}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);
 const mv=v=>{x=v.clientX;y=v.clientY;at()},up=()=>{cancelAnimationFrame(raf);removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);c.classList.remove("drag");if(moved)dropped(c)};addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",up)});

/* ---------- taps ---------- */
const lookMine=id=>{const on=inMine(id);$$(`[data-i="${CSS.escape(id)}"] .mm-add`).forEach(b=>{b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.textContent=b.closest("tr")?(on?"In":"Add"):on?"In my toolbox":"Add to my toolbox"});crumbs();if(window.PageEditor&&PageEditor.refresh)PageEditor.refresh()};
document.addEventListener("click",e=>{
 $$(".tb-pick[open]").forEach(d=>{if(!d.contains(e.target))d.open=false});
 const h1=e.target.closest(".mast h1[data-go]");if(h1&&!EDITING()){location.hash="";return}
 const b=e.target.closest("button");if(!b)return;const D=b.dataset;
 if(D.go!==undefined){if(H()===D.go)go();else location.hash=D.go;return}
 if(D.view){F.view=D.view;store.set("view",D.view);SHOW=48;$$("[data-view]").forEach(x=>{const on=x.dataset.view===D.view;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});LIST&&LIST();return}
 if(D.topic!==undefined){const was=b.classList.contains("on");$$("[data-topic]").forEach(x=>{const on=x===b&&!was;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});ANY=was?null:TOPICS[+D.topic][1];SHOW=48;LIST&&LIST();return}
 if(D.tag!==undefined&&!EDITING()){if(!LIST)return;const p=$('[data-pick="t"]');F.t=new Set([D.tag]);SHOW=48;if(p){$$("input[type=checkbox]",p).forEach(i=>i.checked=F.t.has(i.value));sum(p,F.t)}LIST();const l=$("#mm-list");if(l&&l.getBoundingClientRect().top<0)l.scrollIntoView();return}
 const a=D.act,c=b.closest("[data-i]"),x=c&&ON.get(c.dataset.i);if(!a)return;
 if(a==="mine"){const id=c.dataset.i,on=inMine(id),old=ME.slice();ME=on?ME.filter(y=>y.id!==id):ME.concat(snapOf(x));keepMine();lookMine(id);if(H()==="mine")minePage();toast(on?"Out of your toolbox.":"In your toolbox.",on?()=>{ME=old;keepMine();go()}:0);return}
 if(a==="more"){SHOW+=72;LIST();return}
 if(a==="clearq"){clearF();ANY=null;go();return}
 if(a==="onebox"){F.box=new Set([+D.n]);const p=$('[data-pick="box"]');if(p){$$("input[type=checkbox]",p).forEach(i=>i.checked=i.value===D.n);sum(p,F.box)}LIST();$("#tb-tools").scrollIntoView();return}
 if(a==="again"){go();return}
 if(a==="print"){window.print();return}
 if(a==="hidestart"||a==="showstart"){store.set("hidestart",a==="hidestart");go();return}
 if(a==="tour"){TOUR.on=true;TOUR.i=0;tourGo();return}
 if(a==="take"){const L=unpacked(H().slice(6));L.forEach(y=>{if(!inMine(y.id))ME.push(snapOf(y))});keepMine();location.hash="mine";toast("Added to your toolbox.");return}
 if(a==="send"){const u=location.origin+location.pathname+"#share="+packed();navigator.clipboard.writeText(u).then(()=>toast("Link copied."),()=>prompt("Copy this link:",u));return}
 if(a==="empty"){const old=ME;ME=[];keepMine();go();toast("Your toolbox is empty.",()=>{ME=old;keepMine();go()});return}
 if(!ADMIN())return;
 if(a==="newbox")newBox();else if(a==="keepbox")newBox(ME);else if(a==="put"&&x)putIn(x);else if(a==="addown")addOwn(+/^u(\d+)/.exec(H())[1]);
 else if(a==="hide1"){save(s=>{s.hid=[...new Set((s.hid||[]).concat(c.dataset.i))]},"Hidden from this site.");go()}
 else if(a==="show1"){const id=b.closest("[data-h]").dataset.h;save(s=>{s.hid=s.hid.filter(y=>y!==id)},"Put back.");go()}
 else if(a==="delown"){const n=ownN(b),id=c.dataset.i;save(s=>{const y=s.boxes.find(z=>z.n===n);y.items=y.items.filter(z=>z.id!==id)},"Removed.");go()}
 else if(a==="delbox"){const n=+/^u(\d+)/.exec(H())[1];if(save(s=>{s.boxes=s.boxes.filter(y=>y.n!==n)},"Toolbox removed."))location.hash=""}});
const sum=(p,set)=>{const s=$("summary",p),b=$("b",s);if(b)b.remove();if(set.size)s.insertAdjacentHTML("beforeend",` <b>${set.size}</b>`)};
document.addEventListener("input",e=>{const t=e.target;if(t.matches("#view [data-q]")){F.q=t.value;SHOW=48;clearTimeout(LT);LT=setTimeout(()=>LIST&&LIST(),120)}
 else if(t.matches("[data-pf]")){const w=t.value.trim().toLowerCase();$$("label",t.parentNode).forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(w))}});let LT;
document.addEventListener("change",e=>{const t=e.target,p=t.closest&&t.closest(".tb-pick");if(!p||t.type!=="checkbox")return;const k=p.dataset.pick,v=k==="box"?+t.value:t.value;t.checked?F[k].add(v):F[k].delete(v);sum(p,F[k]);SHOW=48;LIST&&LIST()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const d=$(".tb-pick[open]");if(d){d.open=false;$("summary",d).focus()}}});

/* ---------- pages ---------- */
let LAST=null;
function go(){syncUT();const y=scrollY,h=H();let m;LIST=null;crumbs();
 if(!h||h==="admin"){TURN++;home()}else if((m=/^u(\d+)(?:-(.+))?$/.exec(h))&&box(m[1]))boxPage(+m[1],m[2]);else if(h==="all")allPage();else if(h==="mine")minePage();else if(/^share=/.test(h))minePage(unpacked(h.slice(6)));else if(h==="help")help();else{TURN++;home()}
 scrollTo(0,h===LAST?y:0);LAST=h}
window.route=go;window.YCH_APP={UT,EXTRA:[],get redraw(){return go}};
addEventListener("hashchange",()=>{clearF();ANY=null;const d=$("#mm-dlg");if(d&&d.open)d.close();go()});
let was=EDITING()+"|"+ADMIN();new MutationObserver(()=>{const n=EDITING()+"|"+ADMIN();if(n!==was){was=n;go()}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
go();
})();
