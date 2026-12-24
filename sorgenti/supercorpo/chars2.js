
/* ---------- arrivati con la versione 2 ---------- */
const sleepy=(dx,y,w=8)=>`<path d="M${-dx-w} ${y} q${w} ${w*.9} ${w*2} 0 M${dx-w} ${y} q${w} ${w*.9} ${w*2} 0" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`;
/* robot di smalto */
A.smalto=()=>`<path d="M0 -46 V-56" stroke="#4a6b8f" stroke-width="4"/><circle cy="-59" r="5" fill="#29d3c2" stroke="#1b4f7f" stroke-width="2"/>
  <path d="M-38 6 L-52 22 M38 6 L50 -4" stroke="#8fa6bf" stroke-width="9" stroke-linecap="round"/><circle cx="-53" cy="25" r="7" fill="#5bc0ff" stroke="#1b4f7f" stroke-width="2.5"/>
  <path d="M-40 -16 Q-42 -48 -14 -46 Q0 -40 14 -46 Q42 -48 40 -16 Q40 8 32 22 Q30 54 18 54 Q8 54 6 32 Q0 26 -6 32 Q-8 54 -18 54 Q-30 54 -32 22 Q-40 8 -40 -16Z" fill="#fbfdff" stroke="#4a6b8f" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-26 42 h14 M12 42 h14" stroke="#5bc0ff" stroke-width="5"/><rect x="-31" y="-28" width="62" height="28" rx="13" fill="#1c3f66" stroke="#4a6b8f" stroke-width="3"/>
  <g class="eyes"><rect x="-19" y="-22" width="10" height="15" rx="5" fill="#5ff0e0"/><rect x="9" y="-22" width="10" height="15" rx="5" fill="#5ff0e0"/></g>
  ${smile(7,8,'#fff')}<path d="M24 -38 l3 -6 l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3z" fill="#ffd23f"/>
  <g transform="translate(45 -6) rotate(9)"><rect x="-4" y="-36" width="8" height="52" rx="4" fill="#e2454f" stroke="#8d1528" stroke-width="2.5"/><path d="M4 -34 h10 v20 h-10z" fill="#fff" stroke="#4a6b8f" stroke-width="2.5"/><path d="M8 -34 v20 M4 -28 h10 M4 -21 h10" stroke="#5bc0ff" stroke-width="2"/></g>`;
/* axolotl con le cuffie */
A.axo=()=>{const br=s=>[[-26,-52,-20],[-36,-38,-34],[-38,-18,-32]].map(([dx,y,y0])=>`<path d="M${s*28} ${y0+6} Q${s*44} ${y+4} ${s*(20-dx)} ${y}" fill="none" stroke="#c23a6b" stroke-width="10" stroke-linecap="round"/><path d="M${s*28} ${y0+6} Q${s*44} ${y+4} ${s*(20-dx)} ${y}" fill="none" stroke="#ff6f9c" stroke-width="5" stroke-linecap="round"/>`).join('');
  return `<path d="M18 34 Q46 34 46 50 Q34 58 12 50Z" fill="#ffa9c4" stroke="#c23a6b" stroke-width="3" stroke-linejoin="round"/>${br(1)}${br(-1)}
  <path d="M-20 14 Q-28 48 -16 54 H16 Q28 48 20 14Z" fill="#ffc2d6" stroke="#c23a6b" stroke-width="3" stroke-linejoin="round"/><path d="M-10 26 Q0 22 10 26 V48 Q0 52 -10 48Z" fill="#fff0f5"/><path d="M-20 26 L-32 34 M20 26 L32 20" stroke="#ff9dbd" stroke-width="8" stroke-linecap="round"/>
  <path d="M-42 -8 Q-42 -40 0 -40 Q42 -40 42 -8 Q42 22 0 22 Q-42 22 -42 -8Z" fill="#ffc2d6" stroke="#c23a6b" stroke-width="3.5"/>
  <path d="M-40 -14 Q-38 -50 0 -50 Q38 -50 40 -14" fill="none" stroke="#33305c" stroke-width="6"/><rect x="-49" y="-20" width="14" height="24" rx="7" fill="#29d3c2" stroke="#33305c" stroke-width="3"/><rect x="35" y="-20" width="14" height="24" rx="7" fill="#29d3c2" stroke="#33305c" stroke-width="3"/>
  ${eyes(19,-9,6.5)}${cheeks(28,4,'#ff6f9c')}<path d="M-14 4 Q0 16 14 4" fill="none" stroke="${D}" stroke-width="2.8" stroke-linecap="round"/>`};
/* capibara del sonno; sveglio: quanto è ancora sveglio */
A.ronfo=(sveglio)=>`<path d="M-44 52 Q-52 12 -28 0 H28 Q52 12 44 52Z" fill="#b98352" stroke="#6b4529" stroke-width="3.5" stroke-linejoin="round"/><path d="M-22 52 v-10 M22 52 v-10" stroke="#6b4529" stroke-width="4" stroke-linecap="round"/>
  <circle cx="-32" cy="-28" r="8" fill="#8f6038" stroke="#6b4529" stroke-width="3"/><circle cx="32" cy="-28" r="8" fill="#8f6038" stroke="#6b4529" stroke-width="3"/>
  <path d="M-36 -8 Q-38 -38 0 -38 Q38 -38 36 -8 Q38 24 0 24 Q-38 24 -36 -8Z" fill="#cc9763" stroke="#6b4529" stroke-width="3.5"/>
  <path d="M-34 -24 Q-22 -56 14 -54 Q46 -58 54 -30 Q40 -40 30 -34 L33 -24 Q0 -36 -34 -24Z" fill="#5b5fc7" stroke="#33357f" stroke-width="3" stroke-linejoin="round"/><path d="M-36 -22 Q0 -36 36 -22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="54" cy="-26" r="7" fill="#fff" stroke="#33357f" stroke-width="2.5"/><path d="${STAR}" transform="translate(4 -44) scale(.45)" fill="#ffd23f"/>
  ${sveglio?eyes(18,-9,6):sleepy(18,-9)}<ellipse cy="8" rx="20" ry="13" fill="#a87246" stroke="#6b4529" stroke-width="2.5"/><path d="M-7 3 v3 M7 3 v3" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/><path d="M-6 13 q6 4 12 0" fill="none" stroke="${D}" stroke-width="2.4" stroke-linecap="round"/>
  ${sveglio?'':`<g fill="#5b5fc7" style="font:700 17px var(--fd)"><text x="-58" y="-34">z</text><text x="-50" y="-48" style="font-size:22px">Z</text></g>`}`;
Object.assign(NAMES,{smalto:'Smalto',axo:'Axo',ronfo:'Ronfo',s_globix:"Globix d'oro",s_gelli:'Gelli arcobaleno',s_gnammo:'Chef Gnammo',s_turbo:'Turbo campione',s_piastrina:'Re dei pirati',s_team:'Leggenda finale'});
CARDS.splice(3,0,{id:'smalto',type:'Denti',c:'#2b7fc0',b:'#e4f3ff',who:'È lo smalto, la corazza dei denti.',pow:'Resiste a migliaia di morsi, ma va difeso dagli zuccheri.',rec:'È il materiale più duro di tutto il corpo: più delle ossa!'});
CARDS.splice(CARDS.findIndex(c=>c.id==='turbo')+1,0,
  {id:'axo',type:'Sensi',c:'#c23a6b',b:'#ffeaf2',who:'È la guida dei cinque sensi.',pow:'Raccoglie luci, suoni, odori, sapori e carezze e li manda al cervello.',rec:"In ogni occhio c'è un punto cieco, e il cervello lo riempie da solo!"},
  {id:'ronfo',type:'Sonno',c:'#5b5fc7',b:'#ecedff',who:'È il custode del sonno.',pow:'Mentre dormi, il corpo cresce, si ripara e mette in ordine i ricordi.',rec:'Tra i 6 e i 12 anni servono dalle 9 alle 12 ore di sonno ogni notte.'});

/* ---------- carte speciali: solo con le sfide del giorno ---------- */
const aura=(a,b)=>`<g class="aura"><circle r="62" fill="${a}"/>${Array.from({length:10},(_,i)=>`<path d="M0 0 L-9 -62 H9Z" transform="rotate(${i*36})" fill="${b}"/>`).join('')}</g>`;
const crown=(y,s=1)=>`<g transform="translate(0 ${y}) scale(${s})"><path d="M-18 8 L-22 -12 L-9 -2 L0 -17 L9 -2 L22 -12 L18 8Z" fill="#ffd23f" stroke="#a87400" stroke-width="2.5" stroke-linejoin="round"/><circle cy="1" r="3" fill="#e2454f"/></g>`;
const small=(g,y=6)=>`<g transform="translate(0 ${y}) scale(.82)">${g}</g>`;
A.s_globix=()=>aura('#fff0b8','#ffe07a')+small(A.globix('').replace(/#ef4c55/g,'#ffc93f').replace(/#c22c3d/g,'#e39a00').replace(/#8d1528/g,'#8a5a00').replace(/#ffb3a8/g,'#fff3c4')+crown(-34,1.1),8);
A.s_gelli=()=>aura('#e6fbff','#ffd9ee')+small(A.gelli().replace(/#9fe8d8/,'url(#arco)').replace(/#1f8f83/g,'#6446e0'));
A.s_gnammo=()=>aura('#fff1dc','#ffd9a8')+small(A.gnammo()+`<path d="M-24 -56 Q-34 -80 -12 -80 Q0 -94 12 -80 Q34 -80 24 -56Z" fill="#fff" stroke="#8d8aa0" stroke-width="3" stroke-linejoin="round"/>`,16);
A.s_turbo=()=>aura('#d9f7ef','#a8ecd9')+small(A.turbo().replace(/#ff4d6d/,'#14b88f').replace(/#7a5cff/,'#ff9d2e')+`<g transform="translate(42 -34)"><path d="M-10 -10 H10 V0 Q10 12 0 12 Q-10 12 -10 0Z M-4 12 h8 v6 h-8z" fill="#ffd23f" stroke="#a87400" stroke-width="2.5" stroke-linejoin="round"/></g>`);
A.s_piastrina=()=>aura('#e2ecff','#bcd0ff')+small(A.piastrina().replace('#33305c','#c22c3d').replace('#1f7f8c','#6446e0')+crown(-62,.8),12);
A.s_team=()=>aura('#ffe7f6','#ffd23f')+[['smalto',-34,-22],['axo',34,-22],['ronfo',-34,28],['trio',34,28],['globix',0,4]].map(p=>at(p[0],p[1],p[2],.44)).join('');
/* n: quante sfide servono in tutto. Non devono essere giorni di fila: saltarne uno non fa perdere niente */
const SPECIAL=[
  {id:'s_globix',n:1,c:'#d99a00',b:'#fff7d6',who:'Globix in versione rarissima.',pow:'Brilla a ogni consegna.',rec:"In una sola goccia di sangue ci sono milioni di globuli rossi. E ogni secondo il corpo ne fabbrica circa 2 milioni di nuovi!"},
  {id:'s_gelli',n:3,c:'#6446e0',b:'#f1edff',who:'Gelli con tutti i colori.',pow:'Può scegliere ogni giorno chi diventare.',rec:'La cellula più grande del corpo umano è la cellula uovo: si vede quasi a occhio nudo.'},
  {id:'s_gnammo',n:5,c:'#d17a00',b:'#fff3e0',who:'Gnammo con il cappello da chef.',pow:'Cucina solo piatti colorati.',rec:'La pancia brontola perché stomaco e intestino si muovono anche quando sono vuoti!'},
  {id:'s_turbo',n:7,c:'#0f9a78',b:'#e2fbf4',who:'Turbo con la coppa del mondo.',pow:'Non sbaglia mai una curva.',rec:'Il cervello pesa poco, ma usa circa un quinto di tutta la tua energia.'},
  {id:'s_piastrina',n:10,c:'#3d5fc4',b:'#eaf0ff',who:'Il Capitano diventato re.',pow:'Comanda tutte le ciurme del sangue.',rec:"Messi in fila, i vasi sanguigni di un adulto sarebbero lunghi migliaia di chilometri."},
  {id:'s_team',n:14,c:'#c23a84',b:'#fff0f9',who:'La squadra dei veri esploratori.',pow:'Ce l\'ha solo chi ha finito 14 sfide!',rec:'Nessun corpo è uguale al tuo: anche i gemelli identici hanno impronte digitali diverse.'},
];
SPECIAL.forEach(c=>CARDS.push(Object.assign(c,{type:'Speciale'})));
