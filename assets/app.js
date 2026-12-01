(() => {
const D = window.DATA, GH = 'https://github.com/rauf-mifteev/', LI = 'https://www.linkedin.com/in/rauf-mifteev';
D.projects = window.PROJECTS;
const EX = {
 en:{read:'Read project', soon:'Write-up in progress', projTitle:'Projects', projIntro:'Coursework and capstones from Udacity and Collège Ahuntsic. Each page explains the problem, the method, the results and the skills behind the work.', all:'All', back:'All projects', open:'Open preview', missing:'Certificate file not added yet. Place it at', close:'Close', prof:'Professional certifications', acad:'Academic education', foot:'Built with HTML, Tailwind CSS and vanilla JavaScript.', github:'GitHub', linkedin:'LinkedIn', pdf:'PDF',
  inst:'Institution', period:'Period', format:'Format', role:'My role', repoCount:'Repositories', next:'Next project', studied:'Studied and certified with', items:'certificates', navLabel:'Main',
  hl1:'Extract', hl2:'Transform', hl3:'Load', hl4:'Learn', toolTitle:'Toolbox', toolIntro:'Technologies I have used in the projects on this site and in my certifications.',
  eduTitle:'Education', eduIntro:'Degrees earned in Russia, with their Canadian credential assessments from WES and from the Québec immigration ministry (MIFI).', assess:'Credential assessments', assessed:'Assessed as', wesName:'World Education Services', mifiName:'Ministère de l’Immigration, de la Francisation et de l’Intégration', seeAll:'All certifications', original:'Original documents available on request'},
 fr:{read:'Lire le projet', soon:'Présentation en préparation', projTitle:'Projets', projIntro:'Travaux de cours et projets finaux réalisés chez Udacity et au Collège Ahuntsic. Chaque page explique le problème, la méthode, les résultats et les compétences en jeu.', all:'Tous', back:'Tous les projets', open:'Ouvrir l’aperçu', missing:'Fichier du certificat non ajouté. Placez-le dans', close:'Fermer', prof:'Certifications professionnelles', acad:'Formation universitaire', foot:'Réalisé avec HTML, Tailwind CSS et JavaScript.', github:'GitHub', linkedin:'LinkedIn', pdf:'PDF',
  inst:'Établissement', period:'Période', format:'Format', role:'Mon rôle', repoCount:'Dépôts', next:'Projet suivant', studied:'Formations et certifications auprès de', items:'certificats', navLabel:'Principal',
  hl1:'Extraire', hl2:'Transformer', hl3:'Charger', hl4:'Apprendre', toolTitle:'Boîte à outils', toolIntro:'Technologies utilisées dans les projets de ce site et dans mes certifications.',
  eduTitle:'Formation', eduIntro:'Diplômes obtenus en Russie, avec leurs évaluations comparatives canadiennes par WES et par le ministère québécois de l’Immigration (MIFI).', assess:'Évaluations comparatives', assessed:'Évalué comme', wesName:'World Education Services', mifiName:'Ministère de l’Immigration, de la Francisation et de l’Intégration', seeAll:'Toutes les certifications', original:'Documents originaux disponibles sur demande'} };
for (const l of ['en','fr']) Object.assign(D.ui[l], window.UI2[l], EX[l]);
const TOOLS = [
 {h:{en:'Data',fr:'Données'}, i:['SQL','PostgreSQL','MongoDB','Cassandra','MariaDB','Apache Spark','Apache Airflow','Parquet']},
 {h:{en:'Machine learning and AI',fr:'Apprentissage automatique et IA'}, i:['Python','scikit-learn','TensorFlow','Keras','PyTorch','XGBoost','OpenCV','ONNX Runtime','LangGraph','Anthropic SDK']},
 {h:{en:'Cloud and DevOps',fr:'Infonuagique et DevOps'}, i:['AWS S3','Amazon Redshift','Microsoft Fabric','Azure AI','GitHub Actions','Render']},
 {h:{en:'IoT and web',fr:'IoT et web'}, i:['MQTT','Raspberry Pi','ESP32','Node.js','Express','React','FastAPI','Socket.IO']} ];
const store = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch(e){} } };
let lang = store.get('lang') || ((navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en');
let filter = 'all', io = null;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const t = k => D.ui[lang][k];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const app = document.getElementById('app'), dlg = document.getElementById('dlg');
const cats = p => p.cat.map(c => t(c)).join(', ');
const ext = (href, txt, cls = '') => `<a href="${href}" target="_blank" rel="noopener" class="underline-offset-4 hover:underline ${cls}">${txt}</a>`;
const arrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const wrap = (inner, cls = '') => `<div class="max-w-6xl mx-auto px-5 ${cls}">${inner}</div>`;
const rv = (inner, i = 0) => `<div class="rv h-full" style="--rd:${(i % 3) * 80}ms">${inner}</div>`;
const mark = '<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="25" fill="none" stroke="#BFE3DA" stroke-opacity=".92" stroke-width="3.4"/><path transform="translate(18.54 44.85) scale(0.01924 -0.01924)" d="M652.2049674168229 730.6261847689748Q770.8386720605195 730.6261847689748 847.4961749985814 795.4249949268997Q924.1536779366434 860.2238050848246 924.1536779366434 984.5532728582621Q924.1536779366434 1064.7248877324164 890.126590019092 1121.2913980856538Q856.0995021015406 1177.8579084388912 778.8105411287397 1207.9812254142016Q701.5215801559389 1238.104542389512 572.8222592845559 1238.104542389512H268.1840135976672L295.06790755689144 1343.3343505859375H691.1100297421217Q858.4018622078001 1343.3343505859375 960.9497927725315 1297.8582395743579Q1063.4977233372629 1252.3821285627782 1110.474792085588 1175.9928212352097Q1157.451860833913 1099.6035139076412 1157.451860833913 1006.3822346478701Q1157.451860833913 917.8649383150041 1116.9807179123163 847.6604759581387Q1076.5095749907196 777.4560136012733 997.3198760077357 731.8424388673156Q918.1301770247519 686.228864133358 801.0115571804345 671.5573929958045V677.3044005557895Q881.0823648311198 673.3618973903358 929.0758754201233 651.4347246177495Q977.0693860091269 629.5075518451631 1007.8706763479859 584.5535315964371Q1038.6719666868448 539.5995113477111 1064.3189285099506 464.96553521603346L1155.024883452803 206.3482552394271Q1178.7024415917695 139.5288496799767 1200.497097659856 109.42069280706346Q1222.2917537279427 79.31253593415022 1250.9116510171443 72.05122018791735Q1279.531548306346 64.78990444168448 1321.7928021587431 64.78990444168448V-1.3944108970463276Q1209.9607002288103 -9.911707229912281 1140.7402706388384 -7.240820484235883Q1071.5198410488665 -4.5699337385594845 1030.7640418503433 14.435889702290297Q990.0082426518202 33.44171314314008 966.2409420255572 71.8928984273225Q942.4736413992941 110.34408371150494 922.1948185376823 173.73993435129523L837.9545219391584 431.34544471651316Q813.4874666556716 507.6848612204194 790.6215725857764 549.6451712604612Q767.7556785158813 591.605481300503 734.9167933613062 608.5009289365262Q702.0779082067311 625.3963765725493 646.3186667971313 625.3963765725493H290.67008212581277L263.19623489677906 730.6261847689748ZM458.8384176157415 1343.3343505859375V95.24681190401316L611.7598186023533 40.67825859040022V0H76.82954135909677V40.67825859040022L229.7509423457086 95.24681190401316V1248.124587021768L76.82954135909677 1302.6453623585403V1343.3343505859375Z" fill="#BFE3DA"/><circle cx="51.2" cy="15.9" r="6.2" fill="#F6B94A" stroke="#0B3A40" stroke-width="2"/></svg>';

/* Hero: the data journey as a classic ETL schema. A source document (Extract), a gear (Transform), a database (Load)
   and a neural network (Learn) sit on one orbit; a slow dashed flow and direction arrows show the data moving. */
function etlArt() {
  const cx = 270, cy = 176, rx = 178, ry = 108, BR = 44, MINT = '#BFE3DA', AMBER = '#F6B94A', CORAL = '#F0654F', INK = '#0C3C43';
  const pt = d => [cx + rx*Math.cos(d*Math.PI/180), cy + ry*Math.sin(d*Math.PI/180)];
  const gear = (n, R, r, w0, w1) => { let d = ''; const P = (a, deg, rad) => { const t = (a + deg - 90)*Math.PI/180; return [(rad*Math.cos(t)).toFixed(2), (rad*Math.sin(t)).toFixed(2)]; };
    for (let i = 0; i < n; i++) { const a = i*360/n; d += `${i ? 'L' : 'M'}${P(a,-w0,r).join(' ')}L${P(a,-w1,R).join(' ')}L${P(a,w1,R).join(' ')}L${P(a,w0,r).join(' ')}A${r} ${r} 0 0 1 ${P(a,360/n - w0,r).join(' ')}`; } return d + 'Z'; };
  const st = (c, w = 2.2, o = 1) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="${o}"`;
  const paper = () => `<path d="M-27 -21V30H11" ${st(MINT, 2, .32)}/><path d="M-20 -26H8L20 -14V26H-20Z" fill="${MINT}" fill-opacity=".14" ${st(MINT).replace('fill="none" ', '')}/><path d="M8 -26V-14H20" ${st(MINT, 2, .8)}/>
    <path d="M-12 -13H-1" ${st(MINT, 2.4, .9)}/><path d="M-12 -2H12M-12 18H4" ${st(MINT, 2.2, .55)}/><path d="M-12 8H12" ${st(AMBER, 2.4)}/>`;
  const cog = () => `<g class="spin-slow"><path d="${gear(8, 27, 20, 13, 8)}" fill="${AMBER}" fill-opacity=".14" ${st(AMBER).replace('fill="none" ', '')}/><circle r="8.5" ${st(AMBER, 2)}/><circle r="13.5" ${st(AMBER, 1.2, .35)}/></g>`;
  const db = () => `<path d="M-22 -16V16M22 -16V16" ${st(MINT)}/><path d="M-22 16A22 7 0 0 0 22 16" ${st(MINT)}/><path d="M-22 -5A22 7 0 0 0 22 -5M-22 5.5A22 7 0 0 0 22 5.5" ${st(MINT, 2, .6)}/><ellipse cy="-16" rx="22" ry="7" fill="${CORAL}" fill-opacity=".28" ${st(CORAL).replace('fill="none" ', '')}/>`;
  const net = () => { const L = [[-25,[-16,0,16]], [0,[-21,-7,7,21]], [25,[-9,9]]]; let e = '', n = '';
    for (let i = 0; i < 2; i++) L[i][1].forEach(y0 => L[i+1][1].forEach(y1 => e += `<path d="M${L[i][0]} ${y0}L${L[i+1][0]} ${y1}" ${st(MINT, 1.1, .38)}/>`));
    L.forEach(([x, ys], i) => ys.forEach(y => n += `<circle cx="${x}" cy="${y}" r="${i === 2 ? 4.6 : 3.7}" fill="${i === 2 ? AMBER : MINT}"/>`)); return e + n; };
  const items = [['hl1', 180, paper, MINT], ['hl2', 270, cog, AMBER], ['hl3', 0, db, MINT], ['hl4', 90, net, AMBER]];
  const ring = `M${cx - rx} ${cy}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`;
  const chev = [225, 315, 45, 135].map(d => { const [x, y] = pt(d), r = d*Math.PI/180, ang = Math.atan2(ry*Math.cos(r), -rx*Math.sin(r))*180/Math.PI;
    return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})" d="M-4 -6L3.5 0L-4 6" fill="none" stroke="${AMBER}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');
  const badges = items.map(([k, d, icon, c]) => { const [x, y] = pt(d);
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${BR + 22}" fill="url(#g${c === AMBER ? 'a' : 'm'})"/><circle r="${BR}" fill="${INK}" stroke="${MINT}" stroke-opacity=".42" stroke-width="1.6" style="filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))"/><circle r="${BR - 5}" fill="none" stroke="${MINT}" stroke-opacity=".12"/>${icon()}
      <text y="${BR + 24}" text-anchor="middle" font-size="15.5" font-weight="500" fill="#fff" fill-opacity=".74" letter-spacing=".02em">${t(k)}</text></g>`; }).join('');
  return `<svg viewBox="0 0 540 360" class="w-full block" aria-hidden="true"><defs><pattern id="edot2" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${MINT}" opacity=".16"/></pattern>
    <radialGradient id="ga"><stop offset="0" stop-color="${AMBER}" stop-opacity=".2"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient><radialGradient id="gm"><stop offset="0" stop-color="${MINT}" stop-opacity=".16"/><stop offset="1" stop-color="${MINT}" stop-opacity="0"/></radialGradient>
    <radialGradient id="gc" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${MINT}" stop-opacity=".1"/><stop offset="1" stop-color="${MINT}" stop-opacity="0"/></radialGradient></defs>
    <rect width="540" height="360" fill="url(#edot2)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.9}" ry="${ry*.95}" fill="url(#gc)"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx*.55}" ry="${ry*.55}" ${st(MINT, 1, .09)}/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.28}" ry="${ry*.28}" ${st(MINT, 1, .07)}/>
    <path d="${ring}" ${st(MINT, 1.2, .14)}/><path class="orbit" d="${ring}" ${st(MINT, 2, .55)}/>${chev}${badges}</svg>`;
}

function shell(head, body) {
  const route = location.hash.split('/')[1] || 'projects';
  const nav = (h, k, on) => `<a href="${h}" class="py-1 border-b-2 ${on ? 'border-coral text-white' : 'border-transparent text-white/70 hover:text-white'}">${t(k)}</a>`;
  return `<header class="sm:sticky top-0 z-40 bg-petrol/85 backdrop-blur-md border-b border-white/10 text-white"><div class="max-w-6xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
      <a href="#/projects" class="font-display text-xl tracking-tight flex items-center gap-2.5">${mark}Rauf Mifteev</a>
      <nav class="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]" aria-label="${t('navLabel')}">${nav('#/projects','projects',route!=='certifications')}${nav('#/certifications','certs',route==='certifications')}
        ${ext(GH,t('github'),'hidden sm:inline text-white/70 hover:text-white')}${ext(LI,t('linkedin'),'hidden sm:inline text-white/70 hover:text-white')}
        <span class="flex border border-white/25 rounded-full overflow-hidden text-sm" role="group" aria-label="Language">
          ${['en','fr'].map(l => `<button data-lang="${l}" aria-pressed="${lang===l}" class="px-3 py-1 ${lang===l ? 'bg-white text-petrol font-medium' : 'text-white/70 hover:text-white'}">${l.toUpperCase()}</button>`).join('')}
        </span></nav></div></header>
    <div class="band text-white">${wrap(head)}</div>
    <main id="main" class="pb-28">${body}</main>
    <footer class="bg-petrol text-white/75"><div class="max-w-6xl mx-auto px-5 py-12 grid gap-8 md:grid-cols-[1fr_auto] items-end">
      <div><p class="font-display text-3xl text-white tracking-tight">Rauf Mifteev</p><p class="mt-1">${t('heroRole')}</p></div>
      <div class="flex gap-6">${ext(GH,t('github'),'hover:text-white')}${ext(LI,t('linkedin'),'hover:text-white')}</div>
      <p class="text-sm text-white/55 md:col-span-2 border-t border-white/10 pt-6">${t('foot')}</p></div></footer>`;
}

function homeHead() {
  return `<section class="grid lg:grid-cols-[.9fr_1.1fr] gap-12 items-center pt-12 pb-12 md:pt-16 md:pb-14">
    <div><p class="text-mint text-lg mb-5">${t('heroRole')}</p><h1 class="hero-name">Rauf Mifteev</h1>
      <p class="font-display text-2xl md:text-[1.9rem] leading-snug mt-7 max-w-xl text-white">${t('heroLead')}</p>
      <p class="max-w-xl text-lg mt-5 text-white/75 leading-relaxed">${t('heroSub')}</p>
      <div class="flex flex-wrap gap-3 mt-9"><button data-scroll="projects" class="bg-coral text-petrol font-semibold px-7 py-3.5 rounded-full hover:bg-white transition-colors">${t('viewProjects')}</button>
      <a href="#/certifications" class="border border-white/35 px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors">${t('certs')}</a></div></div>
    <div class="glass rounded-3xl overflow-hidden">${etlArt()}</div></section>
    <div class="border-t border-white/15 pt-5 pb-28 text-sm text-white/60 flex flex-wrap gap-x-10 gap-y-2"><span>${t('studied')}</span><span class="text-white/85 flex flex-wrap gap-x-8 gap-y-1"><span>Collège Ahuntsic</span><span>Udacity</span><span>Microsoft</span><span>IBM</span><span>Oracle</span></span></div>`;
}
const icon = { 1:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  2:'<circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 7l3.5 4M7 17l3.5-4M14 12h3"/>',
  3:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>' };
const focus = () => wrap(`<section class="relative -mt-20 grid md:grid-cols-3 gap-5" aria-label="${t('focusTitle')}">${[1,2,3].map(i => rv(`<div class="panel h-full p-7"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F0654F" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon[i]}</svg><h2 class="font-display text-2xl mt-5">${t('f'+i+'t')}</h2><p class="text-mute mt-2.5 leading-relaxed">${t('f'+i)}</p></div>`, i)).join('')}</section>`);

function projectsSection() {
  const list = D.projects.filter(p => filter === 'all' || p.cat.includes(filter));
  const chips = ['all','data','ai','iot','web'].map(k => `<button data-filter="${k}" aria-pressed="${filter===k}" class="px-4 py-1.5 rounded-full border text-sm transition-colors ${filter===k ? 'bg-petrol text-white border-petrol' : 'border-line bg-white hover:border-petrol'}">${t(k)}</button>`).join('');
  const card = (p, i) => { const x = p[lang];
    return rv(`<a href="#/project/${p.id}" class="card group flex flex-col h-full overflow-hidden"><div class="aspect-[16/10] overflow-hidden bg-mist">${window.COVER(p)}</div>
      <div class="p-6"><p class="eyebrow text-mute">${cats(p)}</p><h3 class="font-display text-2xl leading-snug mt-1.5">${esc(x.t)}</h3>
      <p class="text-mute mt-2.5 line-clamp-3 leading-relaxed">${esc(x.s)}</p>${p.soon ? `<p class="text-sm mt-3 text-coral font-medium">${t('soon')}</p>` : ''}</div></a>`, i); };
  const lead = list[0] && list[0].feat && filter === 'all' ? list[0] : null;
  const leadHtml = lead ? `<div class="rv mb-8"><a href="#/project/${lead.id}" class="card group grid lg:grid-cols-[7fr_5fr] overflow-hidden"><div class="aspect-[16/10] lg:aspect-auto overflow-hidden min-h-[16rem]">${window.COVER(lead)}</div>
      <div class="p-8 md:p-12 flex flex-col justify-center"><p class="eyebrow text-mute">${cats(lead)}</p><h3 class="font-display text-3xl md:text-4xl leading-tight mt-3">${esc(lead[lang].t)}</h3><p class="text-mute mt-4 text-lg leading-relaxed">${esc(lead[lang].s)}</p>
      <span class="inline-flex items-center gap-2 mt-8 font-medium text-petrol">${t('read')}<span class="transition-transform group-hover:translate-x-1">${arrow}</span></span></div></a></div>` : '';
  return `<section id="projects" class="scroll-mt-24 pt-24"><div class="flex flex-wrap items-end justify-between gap-5 mb-4"><h2 class="font-display text-4xl md:text-5xl tracking-tight">${t('projTitle')}</h2><div class="flex flex-wrap gap-2" role="group">${chips}</div></div>
    <p class="copy text-mute mb-12">${t('projIntro')}</p>${leadHtml}<div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">${list.slice(lead ? 1 : 0).map(card).join('')}</div></section>`;
}
const toolbox = () => `<section class="band text-white mt-28"><div class="max-w-6xl mx-auto px-5 py-20"><h2 class="font-display text-4xl md:text-5xl tracking-tight">${t('toolTitle')}</h2><p class="text-white/70 mt-4 max-w-2xl text-lg">${t('toolIntro')}</p>
  <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-12">${TOOLS.map((g,i) => rv(`<div><h3 class="font-display text-xl text-mint border-b border-white/15 pb-3 mb-4">${g.h[lang]}</h3><ul class="flex flex-wrap gap-2">${g.i.map(x => `<li class="text-sm rounded-full border border-white/20 bg-white/[.06] px-3 py-1 text-white/90">${x}</li>`).join('')}</ul></div>`, i)).join('')}</div></div></section>`;

/* Education, with the WES and MIFI credential assessments shown as two labelled boxes per degree. */
const LOGO_EXT = ['png','jpg','jpeg','svg','webp'];
window.__logo = img => { const i = +img.dataset.i + 1;
  if (i < LOGO_EXT.length) { img.dataset.i = i; img.src = `assets/certs/${img.dataset.base}.${LOGO_EXT[i]}`; }
  else img.replaceWith(Object.assign(document.createElement('div'), { className: 'flex items-center justify-center h-14 w-56 max-w-full rounded-lg border border-dashed border-line text-xs text-mute', textContent: img.dataset.base + '.png' })); };
function eduItem(a, i) {
  const box = (tag, name, lvl) => `<div class="rounded-xl border border-line bg-mist p-4"><div class="flex items-center gap-3"><span class="rounded-md bg-petrol text-white text-sm font-semibold tracking-wide px-2.5 py-1">${tag}</span><span class="text-xs text-mute leading-snug">${name}</span></div><p class="mt-3 text-sm text-mute">${t('assessed')}</p><p class="font-semibold text-lg leading-snug">${lvl[lang]}</p></div>`;
  const logo = a.logo ? `<div class="md:col-start-3 md:row-start-1 md:justify-self-end flex items-center h-14 mt-3 md:mt-0"><img src="assets/certs/${a.logo}.png" data-base="${a.logo}" data-i="0" alt="${esc(a.o.split(',')[0])}" class="h-full w-auto max-w-[15rem] object-contain" onerror="__logo(this)"></div>` : '';
  return rv(`<li class="panel p-6 md:p-8 grid md:grid-cols-[6.5rem_1fr_auto] gap-x-8 gap-y-2 h-full"><span class="font-display text-4xl text-petrol leading-none md:row-start-1">${a.y}</span>
    <div class="md:col-start-2 md:row-start-1"><h4 class="font-display text-2xl leading-snug">${a.n[lang]}</h4><p class="text-mute mt-1">${a.o}</p></div>${logo}
    ${a.wes ? `<div class="md:col-start-2 md:col-span-2 mt-4"><p class="text-sm font-medium mb-3">${t('assess')}</p><div class="grid sm:grid-cols-2 gap-3">${box('WES', t('wesName'), a.wes)}${box('MIFI', t('mifiName'), a.mifi)}</div></div>` : ''}</li>`, i);
}
const education = (link) => `<section class="${link ? 'pt-28' : ''}"><div class="flex flex-wrap items-end justify-between gap-4 mb-4"><h2 class="font-display text-4xl md:text-5xl tracking-tight">${t(link ? 'eduTitle' : 'acad')}</h2>${link ? `<a href="#/certifications" class="inline-flex items-center gap-2 font-medium text-petrol hover:underline underline-offset-4">${t('seeAll')}${arrow}</a>` : ''}</div>
  <p class="copy text-mute mb-10">${t('eduIntro')}</p><ul class="space-y-5">${D.cert.acad.map(eduItem).join('')}</ul><p class="text-sm text-mute mt-6">${t('original')}</p></section>`;

function projectPage(p) {
  const x = p[lang], m = window.META[p.id] || {}, i = D.projects.indexOf(p), nx = D.projects[(i + 1) % D.projects.length], fi = lang === 'fr' ? 1 : 0;
  const facts = [[t('inst'), m.org], [t('period'), m.when && m.when[fi]], [t('format'), m.team && m.team[fi]], [t('role'), m.role && m.role[fi]], [t('repoCount'), p.repos.length > 1 ? p.repos.length : null]].filter(f => f[1]);
  const head = `<section class="pt-8 pb-16 md:pb-20"><a href="#/projects" class="inline-flex items-center gap-2 text-mint hover:text-white text-sm"><span class="rotate-180">${arrow}</span>${t('back')}</a>
    <div class="grid lg:grid-cols-[1.3fr_1fr] gap-x-14 gap-y-10 items-end mt-10"><div>
    <div class="flex flex-wrap gap-2">${p.cat.map(c => `<span class="text-sm border border-white/30 rounded-full px-3 py-0.5 text-white/85">${t(c)}</span>`).join('')}</div>
    <h1 class="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight mt-5">${esc(x.t)}</h1>
    <p class="text-xl text-white/80 mt-6 leading-relaxed">${esc(x.s)}</p>
    ${facts.length ? `<dl class="mt-10 pt-6 border-t border-white/15 grid gap-x-8 gap-y-5 grid-cols-2">${facts.map(f => `<div><dt class="text-sm text-white/55">${f[0]}</dt><dd class="mt-1 text-white/95">${esc(f[1])}</dd></div>`).join('')}</dl>` : ''}</div>
    <div class="live relative z-10 lg:-mb-44 rounded-2xl overflow-hidden border border-white/20 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] aspect-[16/10]">${window.COVER(p)}</div></div></section>`;
  const h2 = k => `<h2 class="font-display text-3xl md:text-4xl mb-6 tracking-tight">${t(k)}</h2>`;
  const dot = '<span class="mt-[.7em] h-1.5 w-1.5 rounded-full bg-coral shrink-0"></span>';
  const main = `<div class="space-y-16">
    <section>${h2('context')}<p class="lead mb-6">${esc(x.c[0])}</p><div class="space-y-4">${x.c.slice(1).map(q => `<p class="copy">${esc(q)}</p>`).join('')}</div></section>
    ${x.a.length ? `<section>${h2('approach')}<div>${x.a.map(s => `<div class="border-t border-line py-6"><h3 class="font-display text-xl md:text-2xl mb-2">${esc(s.h)}</h3><p class="copy text-ink/85">${esc(s.p)}</p></div>`).join('')}</div></section>` : ''}
    ${x.r.length ? `<section class="band text-white rounded-3xl p-8 md:p-10"><h2 class="font-display text-3xl mb-6">${t('results')}</h2><ul class="space-y-4">${x.r.map(q => `<li class="flex gap-4 text-lg leading-relaxed text-white/90">${dot}<span>${esc(q)}</span></li>`).join('')}</ul></section>` : ''}
    ${x.l.length ? `<section>${h2('learned')}<ul class="grid sm:grid-cols-2 gap-x-10">${x.l.map(q => `<li class="flex gap-4 border-t border-line py-4 leading-relaxed">${dot}<span>${esc(q)}</span></li>`).join('')}</ul></section>` : ''}
    <div id="viz"></div></div>`;
  const aside = `<aside class="lg:sticky lg:top-24 space-y-6 lg:mt-16">
    ${p.repos.length ? `<div class="panel p-6"><h2 class="font-display text-xl mb-3">${t('code')}</h2><ul class="space-y-1.5 break-all text-[15px]">${p.repos.map(r => `<li>${ext(GH + r, r, 'text-petrol')}</li>`).join('')}</ul>
      ${p.repos.length === 1 ? `<a href="${GH + p.repos[0]}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 mt-5 bg-petrol text-white px-6 py-3 rounded-full font-medium hover:bg-coral hover:text-petrol transition-colors">${t('repoBtn')}${arrow}</a>` : ''}</div>` : `<p class="text-mute">${t('soon')}</p>`}
    <div class="panel p-6"><h2 class="font-display text-xl mb-3">${t('stack')}</h2><ul class="flex flex-wrap gap-2">${p.stack.map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul></div></aside>`;
  const nextCard = `<a href="#/project/${nx.id}" class="card group mt-24 grid sm:grid-cols-[15rem_1fr] overflow-hidden items-stretch"><div class="aspect-[16/10] sm:aspect-auto overflow-hidden">${window.COVER(nx)}</div>
    <div class="p-7 flex flex-col justify-center"><p class="eyebrow text-mute">${t('next')}</p><h3 class="font-display text-2xl md:text-3xl mt-1.5 leading-snug">${esc(nx[lang].t)}</h3><span class="inline-flex items-center gap-2 mt-4 font-medium text-petrol">${t('read')}<span class="transition-transform group-hover:translate-x-1">${arrow}</span></span></div></a>`;
  return [head, wrap(`<div class="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] pt-16 items-start">${main}${aside}</div>${nextCard}`)];
}

/* Certificates */
const certCard = (c, i) => {
  const pdf = /\.pdf$/i.test(c.f), path = 'assets/certs/' + c.f;
  const thumb = pdf ? `<div class="h-full flex items-center justify-center font-display text-3xl text-mute">${t('pdf')}</div>`
    : `<img src="${path}" alt="" loading="lazy" class="zoom w-full h-full object-cover object-top" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'h-full flex items-center justify-center text-sm text-mute p-4 text-center',textContent:'${esc(c.f)}'}))">`;
  return `<li>${rv(`<button data-cert="${esc(path)}" data-name="${esc(c.n)}" class="card group text-left w-full h-full flex flex-col overflow-hidden" aria-label="${t('open')}: ${esc(c.n)}">
    <div class="aspect-[4/3] bg-mist border-b border-line overflow-hidden">${thumb}</div>
    <div class="p-5 flex-1"><h4 class="font-semibold leading-snug">${esc(c.n)}</h4><p class="text-sm text-mute mt-1.5">${c.y}</p></div></button>`, i)}</li>`;
};
/* Certifications hero art: fanned credentials under a mortarboard, with the WES and MIFI assessment tags. */
function eduArt() {
  const lines = (x, y, c = '#0B3A40') => `<rect x="${x}" y="${y}" width="64" height="9" rx="4.5" fill="${c}" opacity=".85"/><rect x="${x}" y="${y+22}" width="150" height="6" rx="3" fill="${c}" opacity=".28"/><rect x="${x}" y="${y+36}" width="128" height="6" rx="3" fill="${c}" opacity=".28"/><rect x="${x}" y="${y+50}" width="96" height="6" rx="3" fill="${c}" opacity=".28"/>`;
  const chip = (x, y, w, txt) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="#10484F" stroke="#BFE3DA" stroke-opacity=".55"/><text x="${x+w/2}" y="${y+20}" text-anchor="middle" font-size="13" font-weight="600" fill="#fff" letter-spacing=".04em">${txt}</text>`;
  const plus = (x, y, c) => `<path d="M${x-5} ${y}h10M${x} ${y-5}v10" stroke="${c}" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
  return `<svg viewBox="0 0 520 380" class="w-full" aria-hidden="true"><defs><pattern id="edot" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#BFE3DA" opacity=".18"/></pattern>
    <radialGradient id="eglow" cx="30%" cy="85%" r="70%"><stop offset="0" stop-color="#F0654F" stop-opacity=".28"/><stop offset="1" stop-color="#F0654F" stop-opacity="0"/></radialGradient>
    <radialGradient id="eglow2" cx="80%" cy="10%" r="60%"><stop offset="0" stop-color="#9ED6CB" stop-opacity=".25"/><stop offset="1" stop-color="#9ED6CB" stop-opacity="0"/></radialGradient></defs>
    <rect width="520" height="380" fill="url(#edot)"/><rect width="520" height="380" fill="url(#eglow)"/><rect width="520" height="380" fill="url(#eglow2)"/>
    <ellipse class="flow" cx="260" cy="230" rx="226" ry="140" fill="none" stroke="#9ED6CB" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="40" cy="210" r="5" fill="#F6B94A"/><circle cx="484" cy="250" r="5" fill="#F0654F"/><circle cx="440" cy="130" r="4" fill="#BFE3DA"/>${plus(70,110,'#BFE3DA')}${plus(455,60,'#F6B94A')}${plus(120,330,'#9ED6CB')}
    <g class="fan-l"><rect x="155" y="180" width="210" height="140" rx="14" fill="#BFE3DA"/>${lines(176,204)}</g>
    <g class="fan-r"><rect x="155" y="180" width="210" height="140" rx="14" fill="#F6B94A"/>${lines(176,204)}</g>
    <g><rect x="155" y="180" width="210" height="140" rx="14" fill="#F8FAF9"/>${lines(176,204)}
      <path d="M178 296q10-18 19 0t19 0t19 0" fill="none" stroke="#0B3A40" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
      <path d="M316 306l-6 24 11-6 9 9 0-27z" fill="#F0654F" opacity=".9"/><circle cx="332" cy="292" r="21" fill="#F0654F"/><circle cx="332" cy="292" r="14" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.8"/><path d="M332 284l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#fff"/></g>
    <g class="float-slow"><path d="M213 120v30c0 12 94 12 94 0v-30z" fill="#9ED6CB"/><path d="M260 70L352 104 260 138 168 104z" fill="#F1F4F2"/><path d="M260 104L346 107V152" fill="none" stroke="#F0654F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="339" y="150" width="14" height="24" rx="4" fill="#F0654F"/><circle cx="260" cy="104" r="5" fill="#F0654F"/></g>
    ${chip(28,322,70,'WES')}${chip(420,322,76,'MIFI')}</svg>`;
}

function certsPage() {
  const head = `<section class="grid md:grid-cols-[1.1fr_1fr] gap-12 items-center pt-10 pb-24"><div><h1 class="font-display text-5xl md:text-6xl tracking-tight">${t('certTitle')}</h1><p class="text-xl text-white/80 mt-6 max-w-xl leading-relaxed">${t('certIntro')}</p></div><div class="glass rounded-3xl overflow-hidden hidden md:block max-w-[30rem] w-full justify-self-end">${eduArt()}</div></section>`;
  const prof = D.cert.prof.map(g => `<section class="mb-14"><div class="flex items-baseline gap-4 mb-5 border-b border-line pb-3"><h3 class="font-display text-2xl md:text-3xl">${g.g[lang]}</h3><span class="text-sm text-mute">${g.items.length} ${t('items')}</span></div><ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${g.items.map(certCard).join('')}</ul></section>`).join('');
  return [head, wrap(`<div class="pt-16"><h2 class="font-display text-4xl md:text-5xl mb-10 tracking-tight">${t('prof')}</h2>${prof}<div class="mt-24">${education(false)}</div></div>`)];
}
function openCert(path, name) {
  const body = /\.pdf$/i.test(path) ? `<iframe src="${path}" title="${esc(name)}" class="w-full h-[78vh]"></iframe>`
    : `<img src="${path}" alt="${esc(name)}" class="max-h-[78vh] w-auto mx-auto" onerror="this.replaceWith(Object.assign(document.createElement('p'),{className:'p-10 text-center text-mute',textContent:'${esc(t('missing'))} ${esc(path)}'}))">`;
  dlg.innerHTML = `<div class="flex items-center justify-between gap-4 p-5 border-b border-line"><h2 id="dlg-title" class="font-display text-xl">${esc(name)}</h2><button data-close class="px-4 py-1.5 rounded-full border border-line hover:border-ink">${t('close')}</button></div><div class="p-2 bg-mist rounded-b-[20px]">${body}</div>`;
  dlg.showModal();
}

function reveal() {
  if (io) io.disconnect(); const els = [...document.querySelectorAll('.rv')];
  if (calm() || !('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}
function render() {
  const parts = location.hash.replace(/^#\/?/, '').split('/'), page = parts[0] || 'projects';
  document.documentElement.lang = lang;
  const p = D.projects.find(q => q.id === parts[1]);
  let head, body, title = 'Rauf Mifteev · Data & AI';
  if (page === 'certifications') { [head, body] = certsPage(); title = t('certs') + ' · Rauf Mifteev'; }
  else if (page === 'project' && p) { [head, body] = projectPage(p); title = p[lang].t + ' · Rauf Mifteev'; }
  else { head = homeHead(); body = focus() + wrap(projectsSection()) + toolbox() + wrap(education(true)); }
  document.title = title; app.innerHTML = shell(head, body);
  const s = document.querySelector('[data-skip]'); if (s) s.textContent = lang === 'fr' ? 'Aller au contenu' : 'Skip to content';
  reveal();
  const slot = document.getElementById('viz'); if (slot && p && window.VIZ[p.id]) { try { window.VIZ[p.id](slot, lang); } catch (e) { console.error(e); } }
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang],[data-filter],[data-cert],[data-close],[data-scroll]'); if (!b) { if (e.target === dlg) dlg.close(); return; }
  const y = scrollY;
  if (b.dataset.lang) { lang = b.dataset.lang; store.set('lang', lang); render(); scrollTo(0, y); }
  else if (b.dataset.filter) { filter = b.dataset.filter; render(); scrollTo(0, y); }
  else if (b.dataset.scroll) { const el = document.getElementById(b.dataset.scroll); if (el) el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); }
  else if (b.dataset.cert) openCert(b.dataset.cert, b.dataset.name);
  else dlg.close();
});
render();
})();
