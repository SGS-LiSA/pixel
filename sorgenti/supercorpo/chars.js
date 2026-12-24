/* =========================================================
   Personaggi: tutti originali, disegnati qui. Riquadro comune 120x124.
   ========================================================= */
const D='#2b2140';
const eyes=(dx,y,r=6.5,col=D)=>`<g class="eyes">${[-dx,dx].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.25}" fill="${col}"/><circle cx="${x+r*.32}" cy="${y-r*.45}" r="${r*.38}" fill="#fff"/><circle cx="${x-r*.35}" cy="${y+r*.5}" r="${r*.2}" fill="#fff"/>`).join('')}</g>`;
const cheeks=(dx,y,c='#ff9db3')=>`<circle cx="${-dx}" cy="${y}" r="5" fill="${c}" opacity=".8"/><circle cx="${dx}" cy="${y}" r="5" fill="${c}" opacity=".8"/>`;
const smile=(y,w=8,fill='none')=>`<path d="M${-w} ${y} Q0 ${y+w*1.1} ${w} ${y}${fill==='none'?'':'Z'}" fill="${fill}" stroke="${D}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const gas=(x,y,t,r=13)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${t==='o2'?'#5bc0ff':'#a9a3b8'}" stroke="${t==='o2'?'#1b6fb5':'#5f5374'}" stroke-width="2.5"/><text y="${r*.36}" text-anchor="middle" style="font:700 ${(r*.95).toFixed(1)}px var(--fd)" fill="${t==='o2'?'#0b3558':'#2b2140'}">${t==='o2'?'O₂':'CO₂'}</text></g>`;

const A={
  /* mostriciattolo da collezione */
  globix:(load='o2')=>`<path d="M34 26 Q62 30 52 4 Q50 -6 56 -14 Q30 -4 38 12Z" fill="#c22c3d" stroke="#8d1528" stroke-width="3" stroke-linejoin="round"/>
    ${load?gas(0,-41,load,14):''}
    <path d="M-34 -14 Q-60 -54 -28 -48 Q-14 -42 -10 -26Z" fill="#ef4c55" stroke="#8d1528" stroke-width="3" stroke-linejoin="round"/><path d="M-32 -22 Q-44 -42 -28 -40 Q-20 -36 -18 -28Z" fill="#ffb3a8"/>
    <path d="M34 -14 Q60 -54 28 -48 Q14 -42 10 -26Z" fill="#ef4c55" stroke="#8d1528" stroke-width="3" stroke-linejoin="round"/><path d="M32 -22 Q44 -42 28 -40 Q20 -36 18 -28Z" fill="#ffb3a8"/>
    <ellipse cx="-20" cy="50" rx="13" ry="8" fill="#c22c3d" stroke="#8d1528" stroke-width="3"/><ellipse cx="20" cy="50" rx="13" ry="8" fill="#c22c3d" stroke="#8d1528" stroke-width="3"/>
    <ellipse cy="14" rx="47" ry="36" fill="${load==='co2'?'#b8343f':'#ef4c55'}" stroke="#8d1528" stroke-width="3.5"/><ellipse cy="14" rx="35" ry="24" fill="#8d1528" opacity=".2"/>
    <ellipse cx="-24" cy="-8" rx="10" ry="5" fill="#fff" opacity=".45" transform="rotate(-24 -24 -8)"/>
    ${eyes(16,9,7.5)}${cheeks(29,22,'#ffb3a8')}${smile(22,8,'#fff')}`,
  /* gelatina che si evolve */
  gelli:()=>`<path d="M-48 44 Q-58 -2 -34 -28 Q-14 -50 10 -46 Q46 -40 50 2 Q54 34 46 46 Q36 56 22 48 Q10 56 -4 49 Q-18 57 -28 49 Q-42 56 -48 44Z" fill="#9fe8d8" stroke="#1f8f83" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="8" cy="-20" r="17" fill="#a77be0" stroke="#6a3fb0" stroke-width="3"/><circle cx="13" cy="-24" r="5" fill="#6a3fb0"/>
    <g fill="#ff9f5a" stroke="#c8641f" stroke-width="2"><ellipse cx="-30" cy="-6" rx="8" ry="4.5" transform="rotate(-40 -30 -6)"/><ellipse cx="38" cy="34" rx="8" ry="4.5" transform="rotate(30 38 34)"/><ellipse cx="-34" cy="34" rx="7" ry="4" transform="rotate(20 -34 34)"/></g>
    <circle cx="36" cy="-12" r="3" fill="#1f8f83"/><circle cx="-14" cy="-30" r="3" fill="#1f8f83"/><circle cx="40" cy="4" r="2.5" fill="#1f8f83"/>
    ${eyes(15,13,7.5)}${cheeks(28,25)}${smile(24,8,'#fff')}`,
  /* ninja del vento */
  soffio:()=>`<path d="M26 4 Q50 -10 58 8 Q48 6 44 14 Q56 16 54 30 Q40 18 24 16Z" fill="#ff7a59" stroke="#b8402a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-26 20 Q-34 46 -14 50 Q0 62 12 50 Q34 48 26 20Z" fill="#33507d" stroke="#1b2c4a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-12 24 L10 48 M12 24 L-10 48" stroke="#7fb8ea" stroke-width="4"/>
    <path d="M-34 14 Q-54 6 -44 -14 Q-50 -38 -24 -40 Q-10 -60 12 -48 Q38 -52 40 -26 Q56 -10 38 8 Q20 24 0 18 Q-20 26 -34 14Z" fill="#d6f0ff" stroke="#3b7fb5" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M-46 -26 Q0 -40 46 -26 L44 -14 Q0 -28 -45 -14Z" fill="#33507d" stroke="#1b2c4a" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M-10 -26 q6 -7 11 0 q4 5 9 -1" fill="none" stroke="#d6f0ff" stroke-width="3.5" stroke-linecap="round"/>
    ${eyes(16,-5,7)}${cheeks(30,6)}<path d="M-6 8 q6 6 12 0" fill="none" stroke="${D}" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="-34" cy="32" r="8" fill="#d6f0ff" stroke="#3b7fb5" stroke-width="3"/><path d="M-50 28 q-8 -10 2 -14" fill="none" stroke="#7fb8ea" stroke-width="3.5" stroke-linecap="round"/>`,
  /* alieno golosone */
  gnammo:()=>`<path d="M-22 -30 Q-32 -48 -26 -52 M0 -34 V-52 M22 -30 Q32 -48 26 -52" fill="none" stroke="#3f7d1f" stroke-width="5" stroke-linecap="round"/>
    <path d="M-38 6 Q-58 10 -54 26 M38 6 Q58 10 54 26" fill="none" stroke="#5fa82f" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="-18" cy="54" rx="14" ry="7" fill="#5fa82f" stroke="#3f7d1f" stroke-width="3"/><ellipse cx="18" cy="54" rx="14" ry="7" fill="#5fa82f" stroke="#3f7d1f" stroke-width="3"/>
    <path d="M-30 -28 Q0 -44 30 -28 Q48 4 44 34 Q36 56 0 56 Q-36 56 -44 34 Q-48 4 -30 -28Z" fill="#9ddb5a" stroke="#3f7d1f" stroke-width="3.5"/>
    <g stroke="#3f7d1f" stroke-width="2.5" fill="#fff"><circle cx="-26" cy="-50" r="10"/><circle cy="-51" r="10.5"/><circle cx="26" cy="-50" r="10"/></g><g class="eyes" fill="${D}"><circle cx="-24" cy="-48" r="5"/><circle cy="-49" r="5.5"/><circle cx="24" cy="-48" r="5"/></g>
    <path d="M-32 -8 Q0 -2 32 -8 Q32 28 0 28 Q-32 28 -32 -8Z" fill="#7a1f3d" stroke="${D}" stroke-width="3" stroke-linejoin="round"/><path d="M-20 20 Q0 8 20 20 Q12 27 0 27 Q-12 27 -20 20Z" fill="#ff7a8f"/>
    <path d="M-28 -7 l5 9 l6 -8 M17 -6 l6 8 l5 -9" fill="#fff" stroke="${D}" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="-18" cy="42" r="4" fill="#5fa82f"/><circle cx="20" cy="40" r="5" fill="#5fa82f"/><circle cx="4" cy="46" r="3" fill="#5fa82f"/>`,
  /* costruttore a cubetti */
  cubo:()=>`<g stroke="#5c4a2c" stroke-width="3" stroke-linejoin="round"><rect x="-22" y="38" width="17" height="19" fill="#3c6fb0"/><rect x="5" y="38" width="17" height="19" fill="#3c6fb0"/>
    <rect x="-42" y="8" width="14" height="28" fill="#f7ecd0"/><rect x="28" y="4" width="14" height="24" fill="#f7ecd0"/><rect x="-27" y="8" width="54" height="32" fill="#ff9d2e"/>
    <rect x="-36" y="-44" width="72" height="54" fill="#f7ecd0"/><rect x="-40" y="-56" width="80" height="18" fill="#ffd23f"/><rect x="-10" y="-62" width="20" height="24" fill="#ffd23f"/></g>
    <g fill="#e6d6ac"><rect x="-34" y="-36" width="12" height="9"/><rect x="22" y="-10" width="12" height="9"/><rect x="-34" y="-1" width="9" height="9"/></g>
    <g class="eyes"><rect x="-23" y="-25" width="14" height="16" fill="#fff"/><rect x="-16" y="-25" width="7" height="16" fill="${D}"/><rect x="9" y="-25" width="14" height="16" fill="#fff"/><rect x="9" y="-25" width="7" height="16" fill="${D}"/></g>
    <path d="M-12 -4 H-6 V2 H6 V-4 H12" fill="none" stroke="${D}" stroke-width="4"/><path d="M-9 14 h18 v5 h-18z M-3 8 h6 v18 h-6z" fill="#fff"/>
    <g transform="translate(46 6) rotate(18)"><rect x="-3.5" y="-24" width="7" height="46" fill="#fff" stroke="#5c4a2c" stroke-width="2.5"/><path d="M-9 -34 h7 v4 h4 v-4 h7 v12 h-18z M-9 32 h7 v-4 h4 v4 h7 v-12 h-18z" fill="#fff" stroke="#5c4a2c" stroke-width="2.5"/></g>`,
  /* pilota di Formula Neurone */
  turbo:()=>`<path d="M-58 -6 h16 M-60 8 h12 M-58 22 h10" stroke="#ffc531" stroke-width="4" stroke-linecap="round"/>
    <path d="M-44 6 V-12 H-30 V6" fill="#2b2140" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-26 6 Q-28 -46 4 -46 Q32 -46 32 -14 L30 6Z" fill="#7a5cff" stroke="#3b2a99" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M-4 -22 Q16 -30 33 -22 V-8 Q14 0 -4 -8Z" fill="#dff3ff" stroke="#3b2a99" stroke-width="3" stroke-linejoin="round"/>
    <g class="eyes"><ellipse cx="9" cy="-15" rx="4.5" ry="6" fill="${D}"/><ellipse cx="24" cy="-15" rx="4.5" ry="6" fill="${D}"/><circle cx="10.5" cy="-18" r="1.8" fill="#fff"/><circle cx="25.5" cy="-18" r="1.8" fill="#fff"/></g>
    <path d="M-8 -44 l-10 16 h8 l-6 14 l18 -20 h-9 l8 -10z" fill="#ffd23f" stroke="#3b2a99" stroke-width="2" stroke-linejoin="round"/>
    <path d="M0 -46 q-2 -12 -14 -12 M8 -46 q4 -12 14 -10" fill="none" stroke="#3b2a99" stroke-width="4" stroke-linecap="round"/><circle cx="-15" cy="-57" r="4" fill="#ffd23f"/><circle cx="23" cy="-56" r="4" fill="#ffd23f"/>
    <path d="M-48 4 H20 Q44 8 58 26 V34 H-48Z" fill="#ff4d6d" stroke="#8d1528" stroke-width="3.5" stroke-linejoin="round"/><path d="M-30 14 H18 Q32 16 42 24 H-30Z" fill="#fff"/><text x="-8" y="24" text-anchor="middle" style="font:700 11px var(--fd)" fill="${D}">430</text>
    ${[-28,32].map(x=>`<circle cx="${x}" cy="38" r="15" fill="#2b2140"/><circle cx="${x}" cy="38" r="7" fill="#ffc531"/>`).join('')}`,
  /* capitano pirata delle piastrine */
  piastrina:()=>`<path d="M-18 24 L-24 50 H24 L18 24Z" fill="#1f7f8c" stroke="#0f4a55" stroke-width="3" stroke-linejoin="round"/><path d="M-6 26 h12 v24 h-12z" fill="#fff"/><path d="M-22 40 H22" stroke="#ffc531" stroke-width="5"/>
    <path d="M-20 28 L-36 38 M20 28 L38 16" stroke="#ffd66b" stroke-width="9" stroke-linecap="round"/><path d="M-12 50 v7 M12 50 v7" stroke="#6b4529" stroke-width="10" stroke-linecap="round"/>
    <path d="M-38 6 L-50 14 L-36 -8 L-48 -14 L-30 -22 Q0 -40 30 -22 L48 -14 L36 -8 L50 14 L38 6 L36 22 L22 20 Q0 34 -22 20 L-36 22Z" fill="#ffd66b" stroke="#b67a00" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M-52 -24 Q-34 -58 0 -58 Q34 -58 52 -24 Q24 -36 0 -34 Q-24 -36 -52 -24Z" fill="#33305c" stroke="#191636" stroke-width="3" stroke-linejoin="round"/><path d="M-46 -29 Q-24 -40 0 -39 Q24 -40 46 -29" fill="none" stroke="#ffc531" stroke-width="3"/>
    <g transform="translate(0 -48) rotate(-20)"><rect x="-14" y="-5" width="28" height="10" rx="5" fill="#ffb58a" stroke="#c8641f" stroke-width="1.5"/><rect x="-4.5" y="-4" width="9" height="8" fill="#ffe3d1"/></g>
    <g class="eyes"><ellipse cx="-14" cy="-3" rx="7" ry="9" fill="${D}"/><circle cx="-11.5" cy="-7" r="2.7" fill="#fff"/></g>
    <g transform="translate(15 -4) rotate(-14)"><rect x="-12" y="-6" width="24" height="12" rx="6" fill="#ffb58a" stroke="#c8641f" stroke-width="2"/><rect x="-4.5" y="-5" width="9" height="10" fill="#ffe3d1"/></g>
    ${cheeks(27,8,'#ff9d5a')}${smile(9,9,'#fff')}
    <g transform="translate(42 8)"><path d="M0 8 V-22" stroke="#dfe6ee" stroke-width="5" stroke-linecap="round"/><path d="M-7 4 H7" stroke="#ffc531" stroke-width="5" stroke-linecap="round"/></g>`,
  /* virus pasticcione */
  glitch:(shape='tri',dead=false)=>{let s='';for(let i=0;i<9;i++){const a=i/9*360-90;s+=`<g transform="rotate(${a}) translate(34 0)"><path d="M-4 0 H12" stroke="${dead?'#8b8697':'#6a2fb0'}" stroke-width="6"/><g transform="translate(18 0) rotate(${-a})">${tip(shape,8,dead?'#c9c5d2':TIP[shape])}</g></g>`}
    return s+`<circle r="35" fill="${dead?'#c9c5d2':'#b06cf0'}" stroke="${dead?'#8b8697':'#6a2fb0'}" stroke-width="3.5"/><g fill="${dead?'#aaa5b6':'#8c45d6'}"><rect x="-26" y="8" width="9" height="6"/><rect x="16" y="-26" width="10" height="7"/><rect x="18" y="14" width="7" height="7"/></g>
    ${dead?`<path d="M-18 -8 l10 10 m0 -10 l-10 10 M8 -8 l10 10 m0 -10 l-10 10" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/><path d="M-9 18 q9 -8 18 0" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`
    :`${eyes(13,-3,6.5)}<path d="M-24 -17 L-7 -11 M24 -17 L7 -11" stroke="${D}" stroke-width="4" stroke-linecap="round"/><path d="M-13 12 L-7 17 L-2 12 L3 17 L8 12 L13 16" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}`},
  slaim:()=>`<path d="M-44 10 q-14 -10 -10 14 M-40 -6 q-16 -6 -14 -16 M44 10 q14 -8 12 14 M42 -8 q14 -8 14 -16" fill="none" stroke="#1f7f55" stroke-width="4" stroke-linecap="round"/><rect x="-46" y="-26" width="92" height="54" rx="27" fill="#5fd39a" stroke="#1f7f55" stroke-width="3.5"/>${eyes(14,-4,6.5)}<path d="M-24 -18 L-8 -12 M24 -18 L8 -12" stroke="${D}" stroke-width="4" stroke-linecap="round"/>${smile(10,9,'#fff')}`,
};
/* le tre pop star dei globuli bianchi */
function star3(h,dress,front,back,prop,mouth){return `${back}<path d="M-9 44 V54 M9 44 V54" stroke="${dress[1]}" stroke-width="9" stroke-linecap="round"/><path d="M-15 16 L-27 44 Q0 52 27 44 L15 16Z" fill="${dress[0]}" stroke="${dress[1]}" stroke-width="3" stroke-linejoin="round"/><path d="M-23 36 Q0 43 23 36" stroke="#ffd23f" stroke-width="4" fill="none"/>
  <path d="M-16 21 L-30 32 M16 21 L34 12" stroke="#fdf3ff" stroke-width="8" stroke-linecap="round"/><circle cy="-12" r="33" fill="#fdf3ff" stroke="#8f7bb0" stroke-width="3"/>${front}${eyes(13,-6,7,h)}${cheeks(24,6)}${mouth||smile(7,6,'#d8486a')}${prop}`}
A.bibi=()=>star3('#a02c6b',['#ff5fa2','#a02c6b'],
  `<path d="M-34 -8 Q-38 -46 0 -48 Q38 -46 34 -8 Q28 -22 14 -28 Q-6 -16 -34 -8Z" fill="#ff8cc0" stroke="#a02c6b" stroke-width="3" stroke-linejoin="round"/>`,
  `<circle cx="-30" cy="-42" r="14" fill="#ff8cc0" stroke="#a02c6b" stroke-width="3"/><circle cx="30" cy="-42" r="14" fill="#ff8cc0" stroke="#a02c6b" stroke-width="3"/>`,
  `<g transform="translate(40 4)"><path d="M0 16 V-2 L-9 -14 M0 -2 L9 -14" fill="none" stroke="#a87400" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 16 V-2 L-9 -14 M0 -2 L9 -14" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`);
A.titi=()=>star3('#0f6b7a',['#29b9c9','#0f6b7a'],
  `<path d="M-34 -4 Q-40 -46 0 -48 Q38 -48 34 -6 Q26 -14 22 -28 Q0 -16 -20 -26 Q-24 -10 -34 -4Z" fill="#4fdbe0" stroke="#0f6b7a" stroke-width="3" stroke-linejoin="round"/>`,
  `<path d="M-30 -34 Q-54 -10 -46 34 Q-34 42 -26 28 L26 28 Q34 42 46 34 Q54 -10 30 -34Z" fill="#4fdbe0" stroke="#0f6b7a" stroke-width="3" stroke-linejoin="round"/>`,
  `<g transform="translate(40 2)"><path d="M0 18 V0" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M0 18 V0" stroke="#0f6b7a" stroke-width="4" stroke-linecap="round"/><path d="${STAR}" transform="translate(0 -8) scale(.95)" fill="#ffd23f" stroke="#a87400" stroke-width="2.5" stroke-linejoin="round"/></g>`);
A.maki=()=>star3('#8a3d00',['#8e63d2','#52318c'],
  `<path d="M-33 -10 Q-30 -30 -14 -28 Q-6 -36 4 -28 Q16 -34 22 -24 Q32 -22 33 -10" fill="#ff9d3f" stroke="#b35400" stroke-width="3" stroke-linejoin="round"/>`,
  `<g fill="#ff9d3f" stroke="#b35400" stroke-width="3">${[[-34,-14],[-34,-32],[-20,-46],[0,-51],[20,-46],[34,-32],[34,-14]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="13"/>`).join('')}</g>`,
  `<g transform="translate(40 4)"><path d="M0 16 V-2 M-7 -16 V-6 Q-7 -2 0 -2 Q7 -2 7 -6 V-16 M0 -16 V-2" fill="none" stroke="#52318c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  `<path d="M-12 3 Q0 0 12 3 Q12 18 0 18 Q-12 18 -12 3Z" fill="#7a1f3d" stroke="${D}" stroke-width="2.5"/><path d="M-6 14 Q0 9 6 14 Q0 18 -6 14Z" fill="#ff7a8f"/>`);
A.trio=()=>`<g transform="translate(-32 -10) scale(.6)">${A.titi()}</g><g transform="translate(32 -10) scale(.6)">${A.maki()}</g><g transform="translate(0 18) scale(.7)">${A.bibi()}</g>`;
const TIP={tri:'#ff8a3d',cer:'#3fb6ff',qua:'#ffd23f'};
function tip(s,r,c){const st=`fill="${c}" stroke="${D}" stroke-width="2" stroke-linejoin="round"`;
  return s==='tri'?`<path d="M0 ${-r} L${r} ${r*.8} H${-r}Z" ${st}/>`:s==='cer'?`<circle r="${r}" ${st}/>`:`<rect x="${-r*.9}" y="${-r*.9}" width="${r*1.8}" height="${r*1.8}" ${st}/>`}
const antibody=(s,k=1)=>`<g transform="scale(${k})"><path d="M0 28 V4 L-16 -14 M0 4 L16 -14" fill="none" stroke="#a02c6b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 28 V4 L-16 -14 M0 4 L16 -14" fill="none" stroke="#ff8cc0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-18 -18)">${tip(s,8,TIP[s])}</g><g transform="translate(18 -18)">${tip(s,8,TIP[s])}</g></g>`;
const NAMES={globix:'Globix',gelli:'Gelli',soffio:'Soffio',gnammo:'Gnammo',cubo:'Cubo',turbo:'Turbo',piastrina:'Capitan Piastrina',trio:'Le Linfostar',glitch:'Glitch',bibi:'Bibi',titi:'Titi',maki:'Maki'};
const pic=(k,...a)=>`<svg viewBox="-62 -66 124 128" role="img" aria-label="${NAMES[k]||k}">${A[k](...a)}</svg>`;
const at=(k,x,y,s=1,...a)=>`<g transform="translate(${x} ${y}) scale(${s})">${A[k](...a)}</g>`;

/* ---------- carte da collezione ---------- */
const CARDS=[
  {id:'gelli',type:'Cellule',c:'#1f8f83',b:'#e2f8f3',who:'È una cellula staminale.',pow:'Si evolve: può diventare tanti tipi di cellule.',rec:'Il corpo di un adulto è fatto di circa 30 mila miliardi di cellule!'},
  {id:'globix',type:'Sangue',c:'#c22c3d',b:'#ffe9e7',who:'È un globulo rosso.',pow:"Porta l'ossigeno nello zaino a ogni angolo del corpo.",rec:'Fa il giro del corpo in circa un minuto e vive circa 4 mesi.'},
  {id:'soffio',type:'Aria',c:'#3b7fb5',b:'#e6f4ff',who:"È l'aria che respiri.",pow:"Si infila nei polmoni e scambia l'ossigeno con l'anidride carbonica.",rec:'Nei polmoni ci sono centinaia di milioni di palloncini: gli alveoli.'},
  {id:'gnammo',type:'Pancia',c:'#4f932a',b:'#eef9df',who:'Vive nel tuo stomaco.',pow:'Trasforma la pappa in pezzettini minuscoli pieni di energia.',rec:"L'intestino tenue di un adulto è lungo circa 6 metri!"},
  {id:'cubo',type:'Ossa',c:'#d17a00',b:'#fff3dc',who:'È un osteoblasto, la cellula che costruisce le ossa.',pow:'Ripara le ossa rotte, un blocco alla volta.',rec:'Un neonato ha quasi 300 ossa, un adulto 206: crescendo alcune si uniscono.'},
  {id:'turbo',type:'Nervi',c:'#6446e0',b:'#eeeaff',who:"È l'impulso che corre nei neuroni.",pow:'Porta i messaggi dal cervello ai muscoli in un lampo.',rec:'Può superare i 400 km/h: più di una macchina di Formula 1!'},
  {id:'piastrina',type:'Sangue',c:'#b67a00',b:'#fff6d8',who:'È una piastrina.',pow:'Con la sua ciurma tappa le ferite e forma la crosta.',rec:'Vive solo 8-10 giorni, ma il corpo ne fabbrica sempre di nuove.'},
  {id:'trio',type:'Difese',c:'#c23a84',b:'#ffe8f4',who:'Bibi, Titi e Maki: tre globuli bianchi.',pow:'Danno la caccia a virus e batteri a ritmo di musica.',rec:"Hanno una memoria super: un virus già battuto se lo ricordano, a volte per anni."},
  {id:'glitch',type:'Virus',c:'#6a2fb0',b:'#f3e8ff',who:'È un virus, il cattivo della storia.',pow:'Entra nelle cellule e le costringe a copiarlo.',rec:'È così piccolo che non si vede nemmeno con i microscopi della scuola.'},
  {id:'squadra',type:'Leggenda',c:'#e3a400',b:'#fff9e0',who:'Tutta la squadra insieme!',pow:'Lavorano giorno e notte, anche mentre dormi.',rec:'La carta più rara: si vince solo con il quiz.'},
];
NAMES.squadra='Super Corpo';
A.squadra=()=>`${at('soffio',-34,-34,.42)}${at('turbo',34,-36,.42)}${at('gnammo',-38,26,.45)}${at('cubo',38,24,.45)}${at('piastrina',0,-40,.42)}${at('bibi',0,34,.42)}${at('globix',0,2,.5)}`;
const bigCard=c=>`<div class="tcard" style="--c:${c.c};--b:${c.b}"><div class="hd"><b>${NAMES[c.id]}</b><span>${c.type}</span></div><div class="art">${pic(c.id)}</div><p>${c.who}</p><p><b>Superpotere:</b> ${c.pow}</p><p><b>Lo sapevi?</b> ${c.rec}</p></div>`;
