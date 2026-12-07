
// Ocean diagram
const O={nino:{c:['#2a6fb0','#e8743b','#ff5a2a'],cx:520,w:'Trade winds weaken',cap:'Warm water spreads east; storms follow it',d:'El Niño: warm water sloshes east, rising air and rainfall shift toward the central/eastern Pacific.',n:2,dir:-1},
neutral:{c:['#e8743b','#3c88c9','#2a6fb0'],cx:180,w:'Normal trade winds',cap:'Warm water stays in the west',d:'Neutral: temperatures near average; normal easterly trades keep warm water in the west.',n:4,dir:-1},
nina:{c:['#ff5a2a','#2a6fb0','#0f3d73'],cx:120,w:'Trade winds strengthen',cap:'Cold water rises and spreads in the east',d:'La Niña: stronger easterlies pile warm water west and pull cold water up in the east.',n:6,dir:-1}};
function ocean(s){if(!document.getElementById('s1'))return;const o=O[s];['s1','s2','s3'].forEach((id,i)=>document.getElementById(id).setAttribute('stop-color',o.c[i]));
document.getElementById('cloud').setAttribute('cx',o.cx);document.getElementById('cap').textContent=o.cap;document.getElementById('odesc').textContent=o.d;
let g='';for(let i=0;i<o.n;i++){const y=106+(i%2)*14,x=770-i*100;g+=`<line x1="${x}" y1="${y}" x2="${x-74}" y2="${y}" stroke="#f2f6f9" stroke-width="3" marker-end="url(#ar)"/>`}
g+=`<text x="780" y="82" fill="#f2f6f9" font-size="28" font-weight="500" text-anchor="end">${o.w}</text>`;document.getElementById('winds').innerHTML=g;
document.querySelectorAll('.toggle button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s))}
document.querySelectorAll('.toggle button').forEach(b=>b.onclick=()=>ocean(b.dataset.s));ocean('nino');
const HAS_SIM=!!document.getElementById('regions'),HAS_K=!!document.getElementById('kcards');

// Simulator: base anomalies (t in °F, p in % of normal) for El Niño composite; La Niña ≈ inverse
const R=[['Pacific NW','pnw'],['N. Rockies','nr'],['N. Plains','np'],['Great Lakes','gl'],['California','ca'],['Southwest','sw'],['S. Plains / TX','sp'],['Northeast','ne'],['Ohio Valley','ov'],['Southeast','se'],['Gulf Coast','gc'],['Mid-Atlantic','ma']];
const BT={pnw:2,nr:2.5,np:3,gl:2.5,ca:-.5,sw:-1,sp:-1.5,ne:1.5,ov:1,se:-1.5,gc:-2,ma:.5};
const BP={pnw:-20,nr:-15,np:-5,gl:-10,ca:25,sw:20,sp:25,ne:0,ov:-10,se:25,gc:30,ma:10};
// −PDO pushes cold into north/west & dries SW; +PDO reinforces El Niño
const PT={pnw:-2,nr:-2.5,np:-2.5,gl:-1.5,ca:-1,sw:.5,sp:.5,ne:-1,ov:-.5,se:.5,gc:.3,ma:-.5};
const PP={pnw:15,nr:12,np:5,gl:8,ca:-12,sw:-12,sp:-8,ne:5,ov:5,se:-5,gc:-5,ma:0};
const FIPS={pnw:[53,41,16],nr:[30,56],np:[38,46,31,27,19],gl:[55,26],ca:[6,32],sw:[4,35,49,8],sp:[48,40,20],ne:[23,33,50,25,44,9,36],ov:[39,18,17,21,54,29,47],se:[37,45,13,12],gc:[22,28,1,5],ma:[42,34,10,24,11,51]};
const ST2R={};for(const k in FIPS)FIPS[k].forEach(f=>ST2R[String(f).padStart(2,'0')]=k);
const KC={Dfb:'#3fb3f0',Dfa:'#16e6f5',Dfc:'#0b6e6e',Dsb:'#a512b3',Cfa:'#b5ee4b',Csa:'#f3f31a',Csb:'#c7c61b',BSk:'#f9cf63',BSh:'#f2951f',BWh:'#ff1a1a',BWk:'#f69494',Aw:'#3c9cf5',Am:'#1f5df0'};
const HOME={pnw:['fisherman','Fisherman','Rainy marine coast west of the Cascades; drier, snowier interior',['Csb','Dsb','BSk']],
nr:['brycen','Brycen (Ice)','Snowy subarctic mountains over cold semi-arid plains',['Dfc','Dsb','Dfb','BSk']],
sw:['flannery','Flannery (Fire)','Hot Sonoran desert, high deserts and Colorado mountains',['BWh','BWk','BSk','Dfb']],
ca:['swimmerf','Swimmer','Mediterranean coast; hot to cold desert in Nevada',['Csa','Csb','BWh','BWk']],
np:['workerice','Ice Worker','Humid continental with frigid winters; semi-arid in the west',['Dfb','Dfa','BSk']],
gl:['candice','Candice (Ice)','Warm-summer humid continental, lake-effect snow belt',['Dfb','Dfa']],
ov:['cilan','Cilan (Grass)','Hot-summer continental north, humid subtropical south',['Dfa','Cfa']],
sp:['clay','Clay (Ground)','Humid subtropical east, semi-arid to desert in the west',['Cfa','BSk','BSh','BWh']],
ne:['pryce','Pryce (Ice)','Warm-summer humid continental: cold, snowy winters',['Dfb','Dfa']],
ma:['parasollady','Parasol Lady','Hot-summer continental and humid subtropical: muggy summers, mixed winters',['Dfa','Cfa','Dfb']],
se:['marlon','Marlon (Water)','Humid subtropical; tropical savanna and monsoon in South Florida',['Cfa','Aw','Am']],
gc:['crasherwake','Crasher Wake (Water)','Humid subtropical: hot, humid, very wet',['Cfa']]};
const KN={Dfb:'Warm-summer humid continental',Dfa:'Hot-summer humid continental',Dfc:'Subarctic',Dsb:'Warm-summer Mediterranean continental',Cfa:'Humid subtropical',Csa:'Hot-summer Mediterranean',Csb:'Warm-summer Mediterranean',BSk:'Cold semi-arid',BSh:'Hot semi-arid',BWh:'Hot desert',BWk:'Cold desert',Aw:'Tropical savanna',Am:'Tropical monsoon'};
function chips(codes){return codes.map(c=>`<span class="kc" title="${KN[c]}"><i style="background:${KC[c]}"></i>${c}</span>`).join('')}
function sprite(k){const h=HOME[k];return{src:'sprites/'+h[0]+'.png',name:h[1],why:h[2],codes:h[3]}}
let MAP=null;
function kcards(){if(!HAS_K)return;document.getElementById('kcards').innerHTML=R.map(([n,k])=>{const sp=sprite(k);return `<div class="kcard"><img src="${sp.src}" alt="${sp.name}" loading="lazy"><div><div class="n">${n} · ${sp.name}</div><div class="t">${sp.why}</div>${chips(sp.codes)}</div></div>`}).join('')}
const S={phase:'nino',str:'strong',pdo:'neg',var:'t'};const SM={weak:.5,mod:.8,strong:1.25};
function calc(k){return calcV(k,S.var)}
function calcV(k,vr){const e=S.phase==='nino'?1:S.phase==='nina'?-1:0, m=SM[S.str], pd=S.pdo==='neg'?1:-1;
 // PDO effect stronger when it opposes ENSO
 const pw=(S.phase==='nino'&&pd===1)||(S.phase==='nina'&&pd===-1)?.6:S.phase==='neutral'?.7:.45;
 return vr==='t'? e*m*BT[k]+pd*pw*PT[k] : e*m*BP[k]+pd*pw*PP[k]}
function col(v){const t=S.var==='t',x=Math.max(-1,Math.min(1,v/(t?4:40)));
 const warm=t?[255,122,69]:[63,190,120],cool=t?[63,169,245]:[196,140,70];const c=x>0?warm:cool,a=Math.abs(x);
 return `rgba(${c[0]},${c[1]},${c[2]},${.08+a*.75})`}
function render(){if(!HAS_SIM)return;document.getElementById('regions').innerHTML=R.map(([n,k])=>{const v=calc(k),t=S.var==='t';
 const s=(v>=0?'+':'')+(t?v.toFixed(1)+'°F':Math.round(v)+'%');const sp=sprite(k);const d=t?(Math.abs(v)<.7?'Near normal':v>0?'Milder':'Colder'):(Math.abs(v)<7?'Near normal':v>0?'Wetter':'Drier');
 return `<div class="reg" style="background:${col(v)}"><img src="${sp.src}" alt="${sp.name}" loading="lazy"><div><div class="n">${n}</div><div class="a">${s}</div><div class="d">This winter: ${d}<br><b style="color:var(--tx)">${sp.name}</b> · ${chips(sp.codes)}</div></div></div>`}).join('');drawMap();
 const t=S.var==='t';document.getElementById('lo').textContent=t?'Colder':'Drier';document.getElementById('hi').textContent=t?'Warmer':'Wetter';
 document.getElementById('bar').style.background=t?'linear-gradient(90deg,#3fa9f5,#12212f,#ff7a45)':'linear-gradient(90deg,#c48c46,#12212f,#3fbe78)';
 const key=S.phase+'-'+S.pdo;const txt={'nino-neg':'<b>Mixed signals (2026–27 setup).</b> El Niño loads the southern storm track, but the −PDO fights back in the North and West — expect a wet South with colder, more volatile swings than a classic El Niño. Cold outbreaks are possible, not guaranteed.',
'nino-pos':'<b>Classic El Niño.</b> +PDO reinforces the warm phase: a strong southern jet, soaking California-to-Florida storms, and a mild, low-snow northern tier.',
'nina-neg':'<b>Classic La Niña.</b> −PDO reinforces the cool phase: drought risk across the South, cold and snow from the Northern Plains to the Great Lakes, a wet Pacific Northwest.',
'nina-pos':'<b>Muted La Niña.</b> +PDO softens the cool phase, so northern cold and southern dryness are weaker and the pattern is less predictable.',
'neutral-neg':'<b>Neutral with −PDO.</b> No ENSO driver, so the cool North Pacific tilts things slightly toward a La Niña-like look.',
'neutral-pos':'<b>Neutral with +PDO.</b> No ENSO driver; the warm North Pacific gives a weak El Niño-like tilt.'}[key];
 document.getElementById('sum').innerHTML=txt+(S.phase!=='neutral'?` <span class="muted">Strength: ${({weak:'weak',mod:'moderate',strong:'very strong'})[S.str]} — stronger events amplify the ENSO signal.</span>`:'');
 document.querySelectorAll('[data-k]').forEach(r=>r.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',S[r.dataset.k]===b.dataset.v)))}
function drawMap(){if(!MAP)return;const t=S.var==='t';
 MAP.states.attr('fill',d=>{const k=ST2R[d.id];return k?col(calcV(k,S.var)).replace(/[\d.]+\)$/,m=>Math.min(1,parseFloat(m)+.15)+')'):'#22364a'});
 MAP.marks.each(function(r){const v=calcV(r.k,S.var),sp=sprite(r.k),g=d3.select(this);
  g.select('image').attr('href',sp.src);g.select('.val').text((v>=0?'+':'')+(t?v.toFixed(1)+'°':Math.round(v)+'%'))})}
if(HAS_SIM)Promise.resolve(window.US_TOPO).then(us=>{const svg=d3.select('#map'),path=d3.geoPath();
 const feats=topojson.feature(us,us.objects.states).features;
 const states=svg.append('g').selectAll('path').data(feats).join('path').attr('class','st').attr('d',path);
 states.append('title').text(d=>d.properties.name);
 const NAMES=Object.fromEntries(R.map(([n,k])=>[k,n]));const NUDGE={se:[18,-20],gc:[0,-8],ne:[10,10],ma:[8,0],ov:[0,-6],ca:[-8,20],pnw:[4,6],np:[0,6]};
 const regs=Object.keys(FIPS).map(k=>{const geoms=us.objects.states.geometries.filter(g=>ST2R[g.id]===k);const m=topojson.merge(us,geoms);
  svg.append('path').datum(m).attr('class','rb').attr('d',path);const c=path.centroid(m),n=NUDGE[k]||[0,0];return{k,x:c[0]+n[0],y:c[1]+n[1]}});
 const marks=svg.append('g').selectAll('g').data(regs).join('g').attr('class','tr').attr('transform',d=>`translate(${d.x},${d.y})`);
 marks.append('image').attr('x',-30).attr('y',-64).attr('width',60).attr('height',60);
 marks.append('text').attr('class','val').attr('text-anchor','middle').attr('y',12);
 marks.append('text').attr('class','lab').attr('text-anchor','middle').attr('y',-66).style('font-size','12px').text(d=>NAMES[d.k]);
 MAP={states,marks};document.getElementById('mapmsg').remove();drawMap()}).catch(()=>{document.getElementById('mapmsg').textContent='Map could not load; see region list below.'});
document.querySelectorAll('[data-k] button').forEach(b=>b.onclick=()=>{S[b.closest('[data-k]').dataset.k]=b.dataset.v;render()});
kcards();
const pr=document.getElementById('preset');if(pr)pr.onclick=()=>{Object.assign(S,{phase:'nino',str:'strong',pdo:'neg'});render()};render();
