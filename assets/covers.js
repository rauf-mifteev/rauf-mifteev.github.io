/* Hand-designed cover art, one illustration per project (400x250). window.COVER(project) returns an SVG string.
   Each art function draws with: bg (background), fg (ink), a (main accent), b (second accent). */
(() => {
const R = (x,y,w,h,rx,f,o={}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${o.s?` stroke="${o.s}" stroke-width="${o.w||2}"`:''}${o.o!=null?` opacity="${o.o}"`:''}${o.c?` class="${o.c}"`:''}${o.t?` transform="${o.t}"`:''}/>`;
const C = (x,y,r,f,o={}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o.s?` stroke="${o.s}" stroke-width="${o.w||2}"`:''}${o.o!=null?` opacity="${o.o}"`:''}${o.c?` class="${o.c}"`:''}/>`;
const L = (x1,y1,x2,y2,s,w=2,o=1,c='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"${c?` class="${c}"`:''}/>`;
const P = (d,s,w=2,f='none',o=1,c='') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"${c?` class="${c}"`:''}/>`;
const THEME = {
 'pill-dispenser':['#0B3A40','#BFE3DA','#F0654F','#F6B94A'], 'claims-agent':['#DDEBE7','#0B3A40','#F0654F','#2B8F9C'], dend:['#10484F','#D5E6E2','#F6B94A','#F0654F'],
 'cats-dogs':['#F9E4D4','#0B3A40','#E2553E','#2B8F9C'], 'montreal-housing':['#E3EEF1','#0B3A40','#F0654F','#F6B94A'], optimization:['#0B3A40','#9ED6CB','#F6B94A','#F0654F'],
 smartlab:['#FBEBC6','#0B3A40','#D9480F','#2B8F9C'], 'voice-lamp':['#0B3A40','#F7DFCF','#F6B94A','#9ED6CB'], 'alerts-server':['#E6E3F5','#0B3A40','#5A4BD1','#F0654F'],
 projetsync:['#D8EFE6','#0B3A40','#0E8F6B','#F0654F'], tron:['#08272C','#9ED6CB','#F0654F','#BFE3DA'], dlnd:['#EAF0EE','#0B3A40','#F0654F','#5A4BD1'],
 mlnd:['#10484F','#D5E6E2','#F0654F','#F6B94A'], flowers:['#F8E1DD','#0B3A40','#E2553E','#0E8F6B'], ibm:['#E0EDF0','#0B3A40','#2B8F9C','#F0654F'] };
const rng = id => { let h = 7; for (const c of id) h = (h*31 + c.charCodeAt(0)) >>> 0; return () => (h = (h*1664525 + 1013904223) >>> 0) / 4294967296; };

const ART = {
'pill-dispenser': (bg,fg,a,b,u,r) => { let s = ''; const x0 = 71, y0 = 53;
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const x = x0+i*38, y = y0+j*38, full = r() > .42;
    s += R(x,y,30,30,9,fg,{o:.12,s:fg}) + R(x,y,30,30,9,'none',{s:fg,w:1.2,o:.35}) + (full ? C(x+15,y+15,8,(i+j)%3 ? a : b) + C(x+12,y+12,2.4,'#fff',{o:.6}) : '');
    if (i === 3 && j === 1) s += R(x-3,y-3,36,36,11,'none',{s:b,w:2.5}); }
  s += `<defs><linearGradient id="${u}s" x1="0" x2="1"><stop offset="0" stop-color="${a}" stop-opacity="0"/><stop offset=".85" stop-color="${a}" stop-opacity=".45"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></linearGradient></defs>`;
  s += `<g class="hv-scan">${R(58,38,44,174,0,`url(#${u}s)`)}${L(102,38,102,212,a,3)}</g>`;
  [[58,38,1,1],[342,38,-1,1],[58,212,1,-1],[342,212,-1,-1]].forEach(([x,y,sx,sy]) => s += P(`M${x} ${y+sy*16}V${y}H${x+sx*16}`,b,3)); return s; },
'claims-agent': (bg,fg,a,b) => { const n = (x,y,w,h) => R(x,y,w,h,12,bg,{s:fg,w:2.5}) + L(x+12,y+14,x+w-12,y+14,fg,3,.7) + L(x+12,y+26,x+w-26,y+26,fg,3,.35) + L(x+12,y+38,x+w-18,y+38,fg,3,.35); let s = '';
  s += P('M200 125C150 118 120 95 108 82',fg,2,'none',.6,'hv-flow') + P('M200 125C250 100 280 82 300 78',fg,2,'none',.6,'hv-flow') + P('M200 125C230 160 260 180 280 184',fg,2,'none',.6,'hv-flow');
  s += n(46,50,70,62) + n(290,44,70,62) + n(270,160,70,62);
  s += C(200,125,40,fg,{o:.1}) + C(200,125,30,fg) + C(200,125,38,'none',{s:a,w:2.5,c:'hv-pulse'}) + P('M200 109l4 12 12 4-12 4-4 12-4-12-12-4 12-4z',a,0,a); return s; },
dend: (bg,fg,a,b) => { let s = '';
  [60,108,156].forEach(y => { s += R(36,y,30,38,6,fg,{o:.16,s:fg}) + L(43,y+12,59,y+12,fg,2.5,.6) + L(43,y+22,56,y+22,fg,2.5,.4) + P(`M68 ${y+19}C100 ${y+19} 108 125 138 125`,a,2,'none',.9,'hv-flow'); });
  s += `<ellipse cx="160" cy="108" rx="24" ry="9" fill="${fg}" opacity=".9"/><path d="M136 108v34c0 5 11 9 24 9s24-4 24-9v-34" fill="${fg}" opacity=".55"/><ellipse cx="160" cy="142" rx="24" ry="9" fill="${fg}" opacity=".3"/>`;
  s += P('M186 125C206 125 214 125 232 125',a,2.5,'none',1,'hv-flow');
  [[262,72],[262,178],[352,72],[352,178]].forEach(([x,y]) => { s += L(307,125,x,y,fg,1.8,.5) + R(x-24,y-14,48,28,8,fg,{o:.9}) + L(x-12,y,x+12,y,bg,2.5,.7); });
  s += R(280,106,54,38,10,a) + L(292,121,322,121,'#fff',3,.8) + L(292,131,312,131,'#fff',3,.5); return s; },
'cats-dogs': (bg,fg,a,b,u) => { const v = [78,84,87.25,85.17,85.92,50,50,91.67,95.5], X = i => 50+i*37.5, Y = q => 205-(q-40)/60*150; let s = '';
  [50,75,100].forEach(g => s += L(40,Y(g),360,Y(g),fg,1,.18) + `<text x="40" y="${Y(g)-5}" font-size="9" fill="${fg}" opacity=".5">${g}%</text>`);
  const pts = v.map((q,i) => `${X(i)},${Y(q)}`).join(' L');
  s += `<defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".28"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></linearGradient></defs>`;
  s += `<path d="M${X(0)},205 L${pts} L${X(8)},205Z" fill="url(#${u}a)"/>` + P(`M${pts}`,a,3.5);
  v.forEach((q,i) => s += C(X(i),Y(q),i===8?7:4.5,i===5||i===6?bg:fg,{s:i===5||i===6?a:'none',w:2.5}));
  s += C(X(8),Y(95.5),13,'none',{s:b,w:2.5}) + `<text x="${X(8)-48}" y="${Y(95.5)-12}" font-size="14" font-weight="600" fill="${fg}">95.5%</text>`; return s; },
'montreal-housing': (bg,fg,a,b,u,r) => { let s = L(40,212,364,212,fg,1.5,.3) + L(40,40,40,212,fg,1.5,.3);
  s += P('M46 196L360 62',a,3,'none',1,'hv-flow'); const house = (x,y,k,f,o=.85) => `<path d="M${x} ${y-9*k}l${10*k} ${8*k}h${-3*k}v${9*k}h${-14*k}v${-9*k}h${-3*k}z" fill="${f}" opacity="${o}"/>`;
  for (let i = 0; i < 13; i++) { const x = 62+i*23+r()*8, y = 196-(x-46)*.43+(r()-.5)*56, k = .8+r()*.7; s += house(x,y,k,i===4||i===9?a:fg,i===4||i===9?1:.75); }
  s += R(286,40,70,26,13,b) + L(300,53,342,53,bg,3,.7); return s; },
optimization: (bg,fg,a,b) => { let s = P('M255 70c0-26 70-26 70 0',fg,5,'none',.6) + R(240,68,100,136,22,a,{o:.12,s:a,w:3});
  [[262,178,15,a],[300,184,13,b],[320,150,14,a],[276,140,12,fg],[308,112,12,a]].forEach(([x,y,q,f]) => s += C(x,y,q,f,{o:.95}));
  [[56,70,16],[56,120,12],[56,166,14]].forEach(([x,y,q],i) => s += C(x,y,q,fg,{o:.28}) + L(x+q+8,y,198,y,fg,1.6,.35,'hv-flow'));
  s += P('M110 100C170 74 190 90 224 118',a,2.5,'none',1,'hv-flow') + P('M224 118l-14-2 5 12',a,2.5,'none'); [[110,150],[130,176]].forEach(([x,y]) => s += C(x,y,7,fg,{o:.22})); return s; },
smartlab: (bg,fg,a,b) => { let s = '';
  s += L(106,125,178,125,fg,2.5,.55,'hv-flow') + L(222,125,284,100,fg,2.5,.55,'hv-flow') + L(205,142,310,196,fg,2.5,.55,'hv-flow') + L(200,103,200,56,fg,2.5,.55,'hv-flow');
  s += R(30,92,76,66,9,fg) + R(44,106,26,22,4,bg,{o:.85}) + R(76,106,16,12,3,bg,{o:.55}); for (let i = 0; i < 9; i++) s += C(42+i*7.5,148,1.6,b);
  s += C(200,125,24,fg) + C(200,125,34,'none',{s:a,w:2.5,c:'hv-pulse'}) + C(200,125,8,a);
  s += R(284,44,60,112,13,bg,{s:fg,w:3}) + P('M298 118a16 16 0 0 1 32 0',fg,4,'none',.25) + P('M298 118a16 16 0 0 1 24-14',a,4) + L(314,118,322,106,fg,2.5) + R(298,134,32,8,4,fg,{o:.3});
  s += C(318,198,26,b,{o:.18}) + C(318,198,11,b) + R(190,34,20,20,5,a); return s; },
'voice-lamp': (bg,fg,a,b,u,r) => { let s = '';
  for (let i = 0; i < 17; i++) { const h = 14+Math.abs(Math.sin(i*.75))*74*(1-i*.025)+r()*12; s += R(34+i*10.5,125-h/2,6,h,3,i%4===0?a:fg,{o:i%4===0?1:.7-i*.02,c:'hv-bar'}); }
  s += C(322,108,56,b,{o:.14}) + C(322,108,36,b,{o:.9}) + P('M313 100q9-8 18 0',bg,3,'none',.7) + R(306,142,32,12,4,fg) + R(310,156,24,8,3,fg,{o:.7});
  for (let k = 0; k < 8; k++) { const t = k*Math.PI/4+.4, x = Math.cos(t), y = Math.sin(t); s += L(322+x*48,108+y*48,322+x*60,108+y*60,b,3,.85,'hv-pulse'); } return s; },
'alerts-server': (bg,fg,a,b) => { let s = ''; [46,98,150].forEach((y,i) => { s += R(34,y,96,42,10,fg) + C(50,y+21,4.5,[b,'#0E8F6B',a][i]) + L(66,y+21,112,y+21,bg,3,.35) + P(`M130 ${y+21}C150 ${y+21} 150 ${95+i*18} 168 ${95+i*18}`,a,2,'none',.9,'hv-flow'); });
  s += R(168,38,200,172,14,bg,{s:fg,w:2.5}) + R(168,38,200,28,14,fg) + C(184,52,3.5,b) + C(196,52,3.5,a) + C(208,52,3.5,bg);
  [[b,.55],[a,.8],['#0E8F6B',.4],[a,.65]].forEach(([c,w],i) => { const y = 82+i*30; if (i === 1) s += R(176,y-12,184,26,8,a,{o:.14}); s += C(192,y,6,c) + R(206,y-4,150*w,8,4,fg,{o:.3}); });
  s += P('M342 62l7-12 7 12z',b,0,b); return s; },
projetsync: (bg,fg,a,b) => { let s = ''; [[36,3],[148,2],[260,1]].forEach(([x,n],c) => { s += R(x,40,110,172,14,fg,{o:.08}) + R(x+12,52,50,8,4,fg,{o:.45});
  for (let i = 0; i < n; i++) s += R(x+10,72+i*44,90,36,9,bg,{s:fg,w:1.3,o:1}) + R(x+10,72+i*44,5,36,2.5,[a,b,fg][(c+i)%3]) + L(x+24,84+i*44,x+84,84+i*44,fg,3,.45) + L(x+24,96+i*44,x+64,96+i*44,fg,3,.25); });
  s += `<g transform="rotate(-5 200 120)"><g class="hv-float">${R(150,86,96,40,10,bg,{s:a,w:2.5})}${R(150,86,6,40,3,a)}${L(166,100,228,100,fg,3,.5)}${L(166,112,208,112,fg,3,.3)}</g></g>`; return s; },
tron: (bg,fg,a,b) => { let s = ''; for (let i = 0; i <= 16; i++) s += L(i*25,0,i*25,250,fg,1,.12); for (let j = 0; j <= 10; j++) s += L(0,j*25,400,j*25,fg,1,.12);
  const tr = (d,c,hx,hy) => P(d,c,12,'none',.16) + P(d,c,4,'none',1,'hv-flow2') + C(hx,hy,16,c,{o:.25}) + C(hx,hy,6,'#fff');
  s += tr('M25 200H125V125H225V50H300',a,300,50) + tr('M375 200H300V150H250V225',b,250,225); return s; },
dlnd: (bg,fg,a,b) => { let s = ''; const t = (x,y) => R(x,y,152,88,16,fg,{o:.07,s:fg}) + R(x,y,152,88,16,'none',{s:fg,w:1,o:.2});
  s += t(38,32) + t(210,32) + t(38,130) + t(210,130);
  [0,1,2].forEach(i => s += R(78+i*14,52+i*6,34,34,6,i===2?a:fg,{o:i===2?1:.3+i*.12}) ); s += P('M130 78H150',fg,2.5) + C(160,78,6,b);
  s += C(262,76,26,a,{o:.85}) + C(290,76,26,b,{o:.85}); [0,1,2,3].forEach(i => s += C(66+i*30,172,8,i%2?a:fg)); s += P('M66 160C80 140 130 140 156 160',fg,2.5,'none',.6) + P('M156 160l-9-1 3 9',fg,2.5);
  s += P('M232 214H260V184H288V160',a,3) + C(232,214,5,fg) + P('M300 150l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',b,0,b); return s; },
mlnd: (bg,fg,a,b,u,r) => { let s = ''; [[40,'a'],[152,'b'],[264,'c']].forEach(([x,k]) => s += R(x,38,96,174,16,fg,{o:.1,s:fg}));
  for (let i = 0; i < 13; i++) { const x = 54+r()*68, y = 190-(x-54)*1.6+(r()-.5)*38; s += C(x,y,4,fg,{o:.8}); } s += L(54,194,124,86,a,3.5);
  [[190,92,a],[170,160,b],[226,150,fg]].forEach(([cx,cy,c]) => { for (let i = 0; i < 6; i++) s += C(cx+(r()-.5)*42,cy+(r()-.5)*42,4.5,c); });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += R(278+i*27,70+j*27,22,22,6,i===1&&j===1?a:fg,{o:i===1&&j===1?1:.3}); s += R(278,170,68,10,5,a,{o:.5}); return s; },
flowers: (bg,fg,a,b) => { let s = ''; for (let k = 0; k < 10; k++) s += `<ellipse cx="128" cy="92" rx="15" ry="32" fill="${k%2?a:b}" opacity=".85" transform="rotate(${k*36} 128 125)"/>`;
  s += C(128,125,15,'#F6B94A') + C(128,125,6,fg,{o:.35});
  [[58,38,1,1],[198,38,-1,1],[58,212,1,-1],[198,212,-1,-1]].forEach(([x,y,sx,sy]) => s += P(`M${x} ${y+sy*16}V${y}H${x+sx*16}`,fg,3,'none',.7));
  [[104,a],[56,fg],[26,fg]].forEach(([w,c],i) => s += R(240,72+i*34,w*1.2,14,7,c,{o:i?.25:1,c:i?'':'hv-bar-h'}) + L(240,66+i*34,262,66+i*34,fg,2,.4)); return s; },
ibm: (bg,fg,a,b) => { let s = L(40,200,250,200,fg,1.5,.3); [48,82,64,110,92,134].forEach((h,i) => s += R(50+i*34,200-h,22,h,6,i===5?a:fg,{o:i===5?1:.85}));
  s += C(318,100,36,'none',{s:fg,w:14,o:.15}) + `<circle cx="318" cy="100" r="36" fill="none" stroke="${a}" stroke-width="14" stroke-linecap="round" stroke-dasharray="132 226" transform="rotate(-90 318 100)"/>`;
  [150,170,190].forEach((y,i) => s += R(272,y,92-i*14,8,4,fg,{o:.25})); s += C(262,62,5,b); return s; }
};

window.COVER = p => {
  if (p.img) return `<img src="${p.img}" alt="" class="w-full h-full object-cover">`;
  const [bg,fg,a,b] = THEME[p.id], u = 'c' + p.id.replace(/\W/g,''), r = rng(p.id), dark = bg.length && parseInt(bg.slice(1,3),16) < 60;
  return `<svg viewBox="0 0 400 250" class="zoom w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="${u}" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="${fg}" opacity="${dark?.16:.18}"/></pattern>
  <radialGradient id="${u}g" cx="88%" cy="10%" r="80%"><stop offset="0" stop-color="${a}" stop-opacity="${dark?.3:.22}"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient></defs>
  <rect width="400" height="250" fill="${bg}"/><rect width="400" height="250" fill="url(#${u})"/><rect width="400" height="250" fill="url(#${u}g)"/>${ART[p.id](bg,fg,a,b,u,r)}</svg>`;
};
})();
