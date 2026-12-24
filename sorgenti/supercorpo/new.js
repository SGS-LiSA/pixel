
/* posizione del dito dentro il disegno */
const svgPt=(sv,e)=>{const m=sv.getScreenCTM();return [(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d]};

/* =========================================================
   Denti
   ========================================================= */
const TOOTH={
  inc:{n:'Incisivi',c:'#8ec5ff',how:'tagliano',f:'Mela',t:`Gli <b>incisivi</b> sono davanti, piatti e affilati come forbici: <b>tagliano</b> il boccone.`,d:`<path d="M-30 -60 Q0 -70 30 -60 L34 14 Q24 30 18 84 Q0 100 -18 84 Q-24 30 -34 14Z"/>`,food:`<path d="M0 -20 Q-34 -36 -34 4 Q-26 36 0 28 Q26 36 34 4 Q34 -36 0 -20Z" fill="#e2454f" stroke="#8d1528" stroke-width="3"/><path d="M0 -20 q0 -12 8 -16" fill="none" stroke="#6b4529" stroke-width="4"/>`},
  can:{n:'Canini',c:'#ff9d8f',how:'strappano',f:'Pane',t:`I <b>canini</b> sono a punta, come quelli dei lupi: servono a <b>strappare</b>.`,d:`<path d="M0 -76 Q26 -44 32 -8 Q30 20 18 90 Q0 108 -18 90 Q-30 20 -32 -8 Q-26 -44 0 -76Z"/>`,food:`<path d="M-34 20 Q-42 -24 0 -26 Q42 -24 34 20Z" fill="#e8a94e" stroke="#9a5f17" stroke-width="3"/><path d="M-16 -12 l6 14 M0 -14 l6 14 M16 -12 l5 12" stroke="#9a5f17" stroke-width="3" stroke-linecap="round"/>`},
  pre:{n:'Premolari',c:'#ffd66b',how:'schiacciano',f:'Carota',t:`I <b>premolari</b> hanno due punte e <b>schiacciano</b>. Arrivano quando cadono i molari da latte, verso i 10 anni.`,d:`<path d="M-38 -50 Q-18 -70 0 -48 Q18 -70 38 -50 Q46 -8 34 10 Q26 40 16 88 Q0 102 -16 88 Q-26 40 -34 10 Q-46 -8 -38 -50Z"/>`,food:`<path d="M-34 14 L22 -18 Q36 -16 32 0 L-28 26Z" fill="#ff9d2e" stroke="#b86a00" stroke-width="3" stroke-linejoin="round"/><path d="M26 -16 l6 -16 M28 -14 l16 -10" stroke="#4f932a" stroke-width="5" stroke-linecap="round"/>`},
  mol:{n:'Molari',c:'#a6e39a',how:'macinano',f:'Noci',t:`I <b>molari</b> sono larghi e robusti: <b>macinano</b> il cibo come un mulino.`,d:`<path d="M-56 -46 Q-40 -66 -26 -50 Q-14 -62 0 -48 Q14 -62 26 -50 Q40 -66 56 -46 Q62 -10 48 14 Q48 70 32 88 Q18 92 14 50 Q0 34 -14 50 Q-18 92 -32 88 Q-48 70 -48 14 Q-62 -10 -56 -46Z"/>`,food:`<circle r="26" fill="#b98352" stroke="#6b4529" stroke-width="3"/><path d="M0 -26 V26 M-14 -14 q8 6 2 14 M12 -12 q-6 8 2 16" fill="none" stroke="#6b4529" stroke-width="3"/>`},
};
function chTeeth(st){
  const kind=i=>['inc','inc','can','pre','pre','mol','mol','mol'][i];let arch='';
  for(const s of [-1,1])for(let i=0;i<8;i++){const a=(i+.5)/8.4*Math.PI/2,x=205+s*150*Math.sin(a),y=395-330*Math.cos(a)*1,k=kind(i),w=[24,21,24,27,28,38,38,34][i];
    arch+=`<g data-t="${k}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(s*a*180/Math.PI*(.75+.25*i/7)).toFixed(1)})"><rect x="${-w/2}" y="${i<3?-14:-19}" width="${w}" height="${i<3?28:38}" rx="${i<3?9:12}" fill="#fff" stroke="#8d9bb0" stroke-width="3"/>${i>2?`<path d="M${-w*.22} -6 q${w*.22} 8 ${w*.44} 0 M${-w*.22} 7 q${w*.22} -8 ${w*.44} 0" fill="none" stroke="#8d9bb0" stroke-width="2.5" stroke-linecap="round"/>`:''}</g>`}
  scene(st,'#ffe9e7',`<path d="M20 440 Q10 20 205 22 Q400 20 390 440Z" fill="#ff9d9d" stroke="#c94a5e" stroke-width="5"/><path d="M96 440 Q100 118 205 116 Q310 118 314 440Z" fill="#ffc4c0"/><path d="M168 190 Q205 176 242 190 M160 226 Q205 210 250 226 M158 262 Q205 246 252 262" fill="none" stroke="#f08a8a" stroke-width="5" stroke-linecap="round"/><text x="205" y="330" class="lbl">Palato</text><text x="205" y="354" class="lbl" style="font-size:16px;font-weight:500">bocca vista da sotto</text>
    ${arch}<g id="big"><text x="600" y="215" class="lbl">Tocca un dente!</text></g>`,`<p class="msg" id="cnt"></p>`);
  const seen=new Set(),cnt=()=>{$('#cnt').innerHTML=`Tipi di denti scoperti: <b>${seen.size}</b> su 4`};cnt();
  $$('[data-t]',st).forEach(g=>tap(g,()=>{const k=g.dataset.t,T=TOOTH[k];seen.add(k);cnt();plop();$$('[data-t]',st).forEach(x=>$('rect',x).setAttribute('fill',x.dataset.t===k?T.c:'#fff'));
    $('#big').innerHTML=`<g transform="translate(545 200)"><g class="popin"><g fill="#fff" stroke="#4a6b8f" stroke-width="5" stroke-linejoin="round" transform="scale(1.35)">${T.d}</g></g></g><g transform="translate(705 190)"><circle r="56" fill="${T.c}" opacity=".5"/>${T.food}</g><text x="600" y="52" class="lbl big">${T.n}</text><text x="600" y="392" class="lbl">${T.how}</text>`;
    say(T.t+(seen.size===4?' I denti da latte sono <b>20</b>, quelli da adulto <b>32</b>. A te quanti ne sono già caduti?':''))}));
}
function chBrush(st){
  const row=(y,h,up)=>[0,1,2,3,4,5,6,7].map(i=>{const w=[70,72,66,76,76,66,72,70],x=116+w.slice(0,i).reduce((a,b)=>a+b,0);return `<path d="${up?`M${x} ${y} h${w[i]-4} v${h-18} q0 18 -18 18 h${-(w[i]-40)} q-18 0 -18 -18z`:`M${x} ${y+h} h${w[i]-4} v${-(h-18)} q0 -18 -18 -18 h${-(w[i]-40)} q-18 0 -18 18z`}" class="dt" fill="#fff6d6" stroke="#b9a77a" stroke-width="3"/>`}).join('');
  const sv=scene(st,'#ffe3d4',`<path d="M60 210 Q90 20 400 24 Q710 20 740 210 Q710 420 400 420 Q90 420 60 210Z" fill="#7a1f3d" stroke="#d8606f" stroke-width="20"/><path d="M104 92 Q400 36 696 92 V130 H104Z" fill="#ff9d9d"/><path d="M104 346 Q400 402 696 346 V310 H104Z" fill="#ff9d9d"/>${row(104,92,true)}${row(242,88,false)}
    <g id="di"></g><g id="fo"></g><g id="br" pointer-events="none"><rect x="-20" y="-14" width="250" height="24" rx="12" fill="#2b7fc0" stroke="#1b4f7f" stroke-width="4"/><path d="M-26 10 h84 v24 h-84z" fill="#fff" stroke="#1b4f7f" stroke-width="4"/><path d="M-12 10 v24 M4 10 v24 M20 10 v24 M36 10 v24" stroke="#5bc0ff" stroke-width="4"/></g>`,`<div class="meter"><i id="mt"></i></div><p class="msg" id="cnt"></p>`);
  const di=$('#di'),br=$('#br'),fo=$('#fo');place(br,560,380);
  const P=[[150,150],[232,120],[330,170],[420,130],[505,165],[640,140],[170,290],[270,275],[365,300],[455,270],[560,295],[650,280]];
  const D2=P.map((p,i)=>{const g=svgEl('g',{},di);g.innerHTML=i%4===1?`<g class="jig"><g transform="scale(.55)">${A.slaim()}</g></g>`:`<path d="M-26 4 Q-30 -18 -8 -18 Q6 -28 20 -14 Q34 -4 22 12 Q10 24 -6 17 Q-22 22 -26 4Z" fill="${i%2?'#c9a53a':'#a9b34a'}" stroke="#7d6a1f" stroke-width="2.5"/>`;place(g,p[0],p[1]);return {g,p,hp:150}});
  let left=D2.length,last=null,t0=0;const cnt=()=>{$('#cnt').innerHTML=`Macchie rimaste: <b>${left}</b>`;$('#mt').style.width=((1-left/P.length)*100)+'%'};cnt();
  const rub=(x,y,d)=>{place(br,x-16,y-22);if(Math.random()<.35&&!reduce){const c=svgEl('circle',{r:rnd(6,14),fill:'#fff',opacity:.85,cx:x+rnd(-26,26),cy:y+rnd(-16,16)},fo);later(()=>c.remove(),900)}
    if(d>4&&performance.now()-t0>110){t0=performance.now();tone(rnd(900,1300),.05,'triangle',.05)}
    D2.forEach(o=>{if(o.hp<=0||Math.hypot(o.p[0]-x,o.p[1]-y)>50)return;o.hp-=d;o.g.setAttribute('opacity',Math.max(.25,o.hp/150));if(o.hp<=0){o.g.remove();left--;cnt();plop();if(left===0)end()}})};
  const end=()=>{$$('.dt',sv).forEach(t=>t.setAttribute('fill','#ffffff'));fo.innerHTML=`<g pointer-events="none">${[[170,120],[330,150],[520,120],[640,290],[430,300],[230,290]].map(p=>`<g class="popin">${sparkle(p[0],p[1])}</g>`).join('')}</g>`;fanfare();
    say(`Che splendore${nm()}! I batteri mangiano lo zucchero e fanno un acido che buca lo smalto: ecco la <b>carie</b>. Tu lava i denti almeno <b>2 volte al giorno per 2 minuti</b>.`);card('smalto',5000)};
  sv.style.touchAction='none';let down=false;
  sv.onpointerdown=e=>{e.preventDefault();audioCtx();down=true;last=svgPt(sv,e);rub(last[0],last[1],35);try{sv.setPointerCapture(e.pointerId)}catch(x){}};
  sv.onpointermove=e=>{if(!down)return;const p=svgPt(sv,e),d=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;rub(p[0],p[1],d)};
  sv.onpointerup=sv.onpointercancel=()=>{down=false};
}

/* =========================================================
   Sensi
   ========================================================= */
const SENSE={
  vista:{n:'Vista',o:'occhi',x:400,y:172},udito:{n:'Udito',o:'orecchie',x:518,y:190},olfatto:{n:'Olfatto',o:'naso',x:400,y:226},gusto:{n:'Gusto',o:'lingua',x:400,y:290},tatto:{n:'Tatto',o:'pelle',x:640,y:300},
};
const STIM=[
  {s:'vista',n:'Un arcobaleno',t:`Gli occhi catturano la <b>luce</b> e i colori.`,d:`<g fill="none" stroke-width="7">${['#e2454f','#ff9d2e','#ffd23f','#5fd39a','#5bc0ff'].map((c,i)=>`<path d="M${-44+i*7} 24 A${44-i*7} ${44-i*7} 0 0 1 ${44-i*7} 24" stroke="${c}"/>`).join('')}</g>`},
  {s:'udito',n:'Una canzone',t:`Il suono fa vibrare il <b>timpano</b>. Lì accanto c'è la <b>staffa</b>, l'osso più piccolo del corpo: 3 millimetri!`,d:`<path d="M-18 24 V-24 L26 -32 V16" fill="none" stroke="#6446e0" stroke-width="7" stroke-linejoin="round"/><ellipse cx="-27" cy="25" rx="13" ry="10" fill="#6446e0"/><ellipse cx="17" cy="17" rx="13" ry="10" fill="#6446e0"/>`},
  {s:'olfatto',n:'Profumo di biscotti',t:`Dall'aria arrivano molecole piccolissime e il <b>naso</b> le riconosce. È anche il migliore amico del gusto!`,d:`<circle cy="10" r="26" fill="#d9a05a" stroke="#8a5a28" stroke-width="4"/><g fill="#5a3617"><circle cx="-9" cy="4" r="4"/><circle cx="8" cy="0" r="4"/><circle cx="4" cy="18" r="4"/><circle cx="-10" cy="20" r="3.5"/></g><path d="M-12 -24 q-7 -9 0 -17 M4 -26 q-7 -9 0 -17 M20 -22 q-7 -9 0 -17" fill="none" stroke="#c9a27a" stroke-width="4" stroke-linecap="round"/>`},
  {s:'gusto',n:'Un limone aspro',t:`Sulla lingua ci sono migliaia di <b>papille</b>. Sentono dolce, salato, acido, amaro e umami, il saporito del parmigiano.`,d:`<path d="M-40 0 Q-26 -28 0 -28 Q26 -28 40 0 Q26 28 0 28 Q-26 28 -40 0Z" fill="#ffe14a" stroke="#b89200" stroke-width="4"/><circle r="17" fill="#fff6b8"/><path d="M0 -17 V17 M-15 -8 L15 8 M15 -8 L-15 8" stroke="#ffe14a" stroke-width="3"/>`},
  {s:'tatto',n:'Un gattino morbido',t:`La <b>pelle</b> sente il morbido, il caldo, il freddo e il dolore. I polpastrelli sono i più sensibili!`,d:`<path d="M-28 -10 L-26 -36 L-10 -24 Q0 -27 10 -24 L26 -36 L28 -10 Q34 26 0 28 Q-34 26 -28 -10Z" fill="#ffb562" stroke="#9a5f17" stroke-width="4" stroke-linejoin="round"/><circle cx="-11" cy="-2" r="4" fill="#2b2140"/><circle cx="11" cy="-2" r="4" fill="#2b2140"/><path d="M-5 9 q5 5 10 0 M-20 8 h-16 M20 8 h16" fill="none" stroke="#2b2140" stroke-width="2.5" stroke-linecap="round"/>`},
  {s:'vista',n:'Le stelle lontane',t:`La <b>pupilla</b>, il puntino nero, al buio si allarga per far entrare più luce.`,d:`${[[-22,-10,1],[18,-20,.7],[14,18,1.2]].map(p=>`<path d="${STAR}" transform="translate(${p[0]} ${p[1]}) scale(${p[2]})" fill="#ffc531" stroke="#e3a400" stroke-width="2"/>`).join('')}`},
  {s:'tatto',n:'Un ghiacciolo freddo',t:`Brrr! Se una cosa scotta o gela, la <b>pelle</b> avvisa il cervello in un lampo.`,d:`<rect x="-16" y="-34" width="32" height="50" rx="14" fill="#5bc0ff" stroke="#1b6fb5" stroke-width="4"/><path d="M0 16 V36" stroke="#d9a05a" stroke-width="9" stroke-linecap="round"/><path d="M-6 -20 V0" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`},
];
function chSenses(st){
  const face=`<path d="M560 440 Q548 372 470 360 H330 Q252 372 240 440Z" fill="#29b9c9" stroke="#0f6b7a" stroke-width="5"/><path d="M372 330 h56 v40 q-28 20 -56 0z" fill="#e0a37a"/><g fill="#f0b48c" stroke="#a5663f" stroke-width="5"><circle cx="282" cy="190" r="26"/><circle cx="518" cy="190" r="26"/><path d="M284 170 Q284 60 400 60 Q516 60 516 170 Q516 344 400 344 Q284 344 284 170Z"/></g><path d="M280 170 Q270 34 404 36 Q536 38 520 170 Q500 150 484 104 Q400 132 330 100 Q304 130 280 170Z" fill="#6b3f24" stroke="#4a2a17" stroke-width="5" stroke-linejoin="round"/>
    <g class="eyes"><ellipse cx="352" cy="172" rx="25" ry="20" fill="#fff" stroke="#2b2140" stroke-width="4"/><ellipse cx="448" cy="172" rx="25" ry="20" fill="#fff" stroke="#2b2140" stroke-width="4"/><circle cx="352" cy="172" r="12" fill="#4a7f3a"/><circle cx="448" cy="172" r="12" fill="#4a7f3a"/><circle cx="352" cy="172" r="6" fill="#2b2140"/><circle cx="448" cy="172" r="6" fill="#2b2140"/></g>
    <path d="M394 196 Q376 236 388 240 Q400 246 412 240 Q424 236 406 196" fill="#e8a57c" stroke="#a5663f" stroke-width="4" stroke-linejoin="round"/><path d="M348 270 Q400 286 452 270 Q444 318 400 318 Q356 318 348 270Z" fill="#7a1f3d" stroke="#2b2140" stroke-width="4" stroke-linejoin="round"/><path d="M372 300 Q400 276 428 300 Q418 316 400 316 Q382 316 372 300Z" fill="#ff7a8f"/>
    <g transform="translate(640 300) scale(1.35)"><path d="M-30 44 V0 Q-34 -12 -24 -12 Q-16 -12 -16 0 V-34 Q-10 -46 -2 -34 V-40 Q6 -50 12 -38 V-32 Q20 -40 26 -28 V16 Q26 44 6 50Z" fill="#f0b48c" stroke="#a5663f" stroke-width="4" stroke-linejoin="round"/></g>`;
  const H={vista:'<rect x="318" y="142" width="164" height="56" rx="24"/>',olfatto:'<rect x="370" y="198" width="60" height="58" rx="18"/>',gusto:'<rect x="336" y="260" width="128" height="70" rx="26"/>',tatto:'<rect x="582" y="226" width="110" height="150" rx="26"/>',udito:'<path d="M246 152 h38 v76 h-38z M516 152 h38 v76 h-38z"/>'};
  scene(st,'#fff3dc',`${face}${Object.keys(H).map(k=>`<g data-s="${k}" aria-label="${SENSE[k].o}" fill="transparent">${H[k]}</g>`).join('')}<g id="mark" pointer-events="none"></g><g transform="translate(120 175)"><circle r="78" fill="#fff" stroke="#6d4b8f" stroke-width="8"/><g id="sti"></g><text y="112" class="lbl" id="sn"></text></g>`,`<p class="msg" id="cnt"></p>`);
  let i=0,busy=false;const show=()=>{const q=STIM[i];$('#sti').innerHTML=`<g class="popin"><g transform="scale(1.25)">${q.d}</g></g>`;$('#sn').textContent=q.n;$('#cnt').innerHTML=`Con cosa lo senti? <b>${i+1}</b> su ${STIM.length}`};show();
  $$('[data-s]',st).forEach(g=>tap(g,()=>{if(busy)return;const q=STIM[i],k=g.dataset.s,s=SENSE[k];if(k!==q.s){no();say(`Con ${({vista:'gli occhi',udito:'le orecchie',olfatto:'il naso',gusto:'la lingua',tatto:'la mano'})[k]}? Mmm, prova con un altro senso!`);return}
    busy=true;ok();$('#mark').innerHTML=`<circle class="ring" cx="${s.x}" cy="${s.y}" r="56"/>`;$('#cnt').innerHTML=`<b>${s.n}!</b>`;say(q.t);
    $('#bar').insertAdjacentHTML('beforeend',`<button class="btn primary" id="nx">${i<STIM.length-1?'Il prossimo':'Finito!'}</button>`);
    $('#nx').onclick=()=>{$('#nx').remove();$('#mark').innerHTML='';i++;if(i<STIM.length){busy=false;show()}else{confetti();$('#cnt').innerHTML='Tutti e <b>5 i sensi</b> scoperti!';say(`Sensi super allenati! Ma attenzione: a volte il cervello si fa <b>ingannare</b>. Premi <b>Avanti</b> per vedere come!`)}}}));
}
function chIllusion(st){
  const did=new Set();const chk=()=>{if(did.size===2)card('axo',4500)};
  const line=(x1,x2,y,out,c)=>{const s=out?1:-1,k=28;return `<path d="M${x1} ${y} H${x2}" stroke="${c}" stroke-width="8" stroke-linecap="round"/><g class="pu"><path d="M${x1-s*k} ${y-k} L${x1} ${y} L${x1-s*k} ${y+k} M${x2+s*k} ${y-k} L${x2} ${y} L${x2+s*k} ${y+k}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`};
  const one=()=>{scene(st,'#ffffff',`${line(230,570,140,false,'#2b2140')}${line(230,570,300,true,'#2b2140')}<text x="130" y="147" class="lbl">A</text><text x="130" y="307" class="lbl">B</text><g id="vf" visibility="hidden"><path d="M230 60 V380 M570 60 V380" stroke="#e2454f" stroke-width="4" stroke-dasharray="10 9"/></g>`,
    `<p>Quale riga è più lunga?</p><button class="btn" data-r="A">A</button><button class="btn" data-r="B">B</button><button class="btn" data-r="=">Sono uguali</button>`);
    say(`Guarda bene le due righe nere, senza contare le punte. Qual è più <b>lunga</b>?`);
    $$('[data-r]',st).forEach(b=>b.onclick=()=>{const g=b.dataset.r==='=';ok();$$('.pu',st).forEach(p=>p.setAttribute('opacity','.12'));$('#vf').setAttribute('visibility','visible');did.add('righe');
      say((g?'Occhio di falco! Sono <b>uguali</b>.':'Ci cascano quasi tutti! In realtà sono <b>uguali</b>: guarda le linee rosse.')+' Le punte confondono il cervello, che prova a indovinare la distanza.');
      $('#bar').innerHTML=`<button class="btn primary" id="dn">Prova il punto cieco</button>`;$('#dn').onclick=two;chk()})};
  const two=()=>{scene(st,'#ffffff',`<path d="M126 220 h48 M150 196 v48" stroke="#2b2140" stroke-width="10" stroke-linecap="round"/>${at('axo',640,220,.75)}`,`<p>Axo è sparito?</p><button class="btn primary" id="si">Sì, wow!</button><button class="btn" id="nono">Non ancora</button>`);
    say(`Copri l'<b>occhio sinistro</b> con la mano. Con il destro fissa la <b>crocetta</b> e avvicinati piano piano: a un certo punto <b>sparisco</b>!`);
    $('#nono').onclick=()=>say(`Parti da un braccio di distanza, tieni coperto l'occhio <b>sinistro</b> e guarda <b>solo</b> la crocetta, non me. Poi avvicinati pianissimo.`);
    $('#si').onclick=()=>{ok();did.add('cieco');say(`È il <b>punto cieco</b>! Lì il nervo esce dall'occhio e non si vede niente. Di solito non te ne accorgi: il cervello <b>riempie il buco</b> da solo.`);$('#bar').innerHTML=`<button class="btn" id="dn">Rivedi le righe</button>`;$('#dn').onclick=one;chk()}};
  one();
}

/* =========================================================
   Sonno
   ========================================================= */
const NIGHT=(w='')=>`<rect x="-400" y="-300" width="1600" height="1100" fill="#262a5e"/><g fill="#fff">${Array.from({length:44},(_,i)=>`<circle cx="${-200+(i*137)%1200}" cy="${(i*71)%250-20}" r="${1.5+i%3}" opacity="${.4+(i%4)*.15}"/>`).join('')}</g><path d="M690 40 A46 46 0 1 0 730 116 A38 38 0 1 1 690 40Z" fill="#ffe9a8"/>${w}`;
const BED=`<path d="M-400 400 H1200 V800 H-400Z" fill="#3a3f7f"/><rect x="180" y="330" width="440" height="80" rx="14" fill="#8a5a33" stroke="#5a3617" stroke-width="5"/><rect x="168" y="250" width="26" height="170" rx="10" fill="#8a5a33" stroke="#5a3617" stroke-width="5"/><rect x="606" y="290" width="26" height="130" rx="10" fill="#8a5a33" stroke="#5a3617" stroke-width="5"/><rect x="200" y="290" width="150" height="54" rx="24" fill="#fff" stroke="#8d8aa0" stroke-width="4"/>`;
const BLANKET=`<path d="M300 356 Q300 300 372 296 Q480 278 606 306 V372 H300Z" fill="#8f94f0" stroke="#33357f" stroke-width="5" stroke-linejoin="round"/>${[[360,330],[440,318],[520,336],[570,322]].map(p=>`<path d="${STAR}" transform="translate(${p[0]} ${p[1]}) scale(.8)" fill="#ffd23f"/>`).join('')}`;
const DREAM=[
  {k:'cubo',n:'Crescita',p:[110,110],t:`Mentre dormi il cervello libera l'<b>ormone della crescita</b>: Cubo allunga le ossa. Si cresce soprattutto <b>di notte</b>!`},
  {k:'turbo',n:'Memoria',p:[262,72],t:`Il cervello <b>riordina i ricordi</b>: quello che hai studiato oggi, domani lo ricorderai meglio.`},
  {k:'trio',n:'Difese',p:[416,62],t:`Le <b>Linfostar</b> ricaricano le energie. Chi dorme poco si ammala più facilmente!`},
  {k:'globix',n:'Cuore',p:[566,84],t:`Il <b>cuore</b> rallenta e si riposa un po'. Anche il respiro diventa lento e regolare.`},
  {k:'gelli',n:'Riparazioni',p:[700,190],t:`Pelle e muscoli si <b>riparano</b>: Gelli fabbrica cellule nuove per sostituire quelle stanche.`},
  {k:'axo',n:'Sogni',p:[86,268],t:`Gli occhi si muovono veloci sotto le palpebre: è la fase <b>REM</b>, quella dei sogni più fantasiosi. Li facciamo tutti, ma spesso li dimentichiamo.`},
];
function chNight(st){
  scene(st,'#262a5e',`${NIGHT()}${BED}${at('ronfo',272,280,.95)}${BLANKET}${DREAM.map((d,i)=>`<g data-i="${i}" transform="translate(${d.p[0]} ${d.p[1]})"><circle r="52" fill="#4a4f9f" stroke="#8f94f0" stroke-width="4"/><path d="${STAR}" transform="scale(2.1)" fill="#ffd23f" stroke="#e3a400" stroke-width="1.5"/><text y="6" text-anchor="middle" style="font:700 22px var(--fd)" fill="#7a4a00">?</text></g>`).join('')}`,`<p class="msg" id="cnt"></p>`);
  const seen=new Set(),cnt=()=>{$('#cnt').innerHTML=`Lavori notturni scoperti: <b>${seen.size}</b> su ${DREAM.length}`};cnt();
  $$('[data-i]',st).forEach(g=>tap(g,()=>{const d=DREAM[+g.dataset.i];tone(392+seen.size*60,.5,'sine',.15);if(!seen.has(d.k)){seen.add(d.k);g.innerHTML=`<g class="popin"><circle r="52" fill="#fff" stroke="#ffd23f" stroke-width="5"/><g transform="translate(0 -4) scale(.68)">${A[d.k]()}</g></g><text y="74" class="lbl w" style="font-size:19px">${d.n}</text>`}cnt();
    say(d.t+(seen.size===DREAM.length?' Visto quanto lavoro? Premi <b>Avanti</b>!':''))}));
}
const HABIT=[
  {n:'Leggere un libro',g:true,t:`Una storia tranquilla è un lasciapassare per i sogni.`,d:`<path d="M0 -14 Q-20 -26 -38 -16 V22 Q-20 12 0 24 Q20 12 38 22 V-16 Q20 -26 0 -14Z M0 -14 V24" fill="#fff" stroke="#e2454f" stroke-width="5" stroke-linejoin="round"/>`},
  {n:'Tablet a letto',g:false,t:`La luce dello schermo e i giochi dicono al cervello: "È giorno, resta sveglio!". Meglio spegnere <b>un'ora prima</b>.`,d:`<rect x="-36" y="-26" width="72" height="52" rx="8" fill="#2b2140"/><rect x="-29" y="-20" width="58" height="40" fill="#5bc0ff"/><path d="M-6 -10 V10 L12 0Z" fill="#fff"/>`},
  {n:'Stanza buia e silenziosa',g:true,t:`Con il buio il corpo produce la <b>melatonina</b>, che fa venire sonno.`,d:`<path d="M10 -32 A32 32 0 1 0 32 14 A27 27 0 1 1 10 -32Z" fill="#ffd23f" stroke="#a87400" stroke-width="4"/>`},
  {n:'Una bibita con la caffeina',g:false,t:`La <b>caffeina</b> di cola e tè freddo tiene svegli per ore. La sera, meglio l'acqua!`,d:`<path d="M-20 -28 H20 L15 32 H-15Z" fill="#6b3f24" stroke="#2b2140" stroke-width="4" stroke-linejoin="round"/><path d="M6 -28 L14 -44" stroke="#e2454f" stroke-width="5"/><circle cx="-4" cy="-8" r="4" fill="#d9a070"/><circle cx="6" cy="8" r="3" fill="#d9a070"/>`},
  {n:'Andare a letto alla stessa ora',g:true,t:`Il corpo ha un <b>orologio</b> interno e adora le abitudini.`,d:`<circle r="31" fill="#fff" stroke="#6446e0" stroke-width="6"/><path d="M0 0 V-19 M0 0 L13 8" stroke="#2b2140" stroke-width="5" stroke-linecap="round"/>`},
  {n:'Battaglia di cuscini',g:false,t:`Divertentissima, ma accelera il cuore. Falla nel pomeriggio!`,d:`<path d="M-34 -20 Q0 -10 34 -20 Q24 0 34 22 Q0 12 -34 22 Q-24 0 -34 -20Z" fill="#fff" stroke="#c23a84" stroke-width="5" stroke-linejoin="round"/><path d="M-8 -34 l-6 -10 M12 -34 l6 -10" stroke="#c23a84" stroke-width="4" stroke-linecap="round"/>`},
  {n:'Un bagno caldo',g:true,t:`Dopo il bagno il corpo si raffredda piano piano, e questo aiuta ad addormentarsi.`,d:`<path d="M-36 0 H36 Q34 28 14 28 H-14 Q-34 28 -36 0Z" fill="#fff" stroke="#2b7fc0" stroke-width="5" stroke-linejoin="round"/><g fill="#a8dcff" stroke="#2b7fc0" stroke-width="2.5"><circle cx="-16" cy="-8" r="10"/><circle cx="2" cy="-13" r="12"/><circle cx="20" cy="-7" r="9"/></g>`},
];
function chBedtime(st){
  const Q=shuffle(HABIT);let i=0,busy=false,sl=0;
  scene(st,'#262a5e',`${NIGHT()}${BED}<g id="ro">${at('ronfo',272,280,.95,true)}</g>${BLANKET}<g id="it" transform="translate(430 160)"></g><text x="430" y="54" class="lbl w" id="nm"></text>`,`<button class="btn red" data-g="1">Fa dormire bene</button><button class="btn" data-g="0">Tiene svegli</button><div class="meter"><i id="mt"></i></div>`);
  const show=()=>{const q=Q[i];$('#it').innerHTML=`<g class="popin"><circle r="68" fill="#fff"/><g transform="scale(1.3)">${q.d}</g></g>`;$('#nm').textContent=q.n};show();
  $$('[data-g]',st).forEach(b=>b.onclick=()=>{if(busy)return;const q=Q[i];if((b.dataset.g==='1')!==q.g){no();say(`Pensaci bene: dopo, il tuo corpo sarebbe più <b>calmo</b> o più <b>agitato</b>?`);return}
    busy=true;sl++;tone(520-sl*40,.4,'sine',.18);$('#mt').style.width=(sl/Q.length*100)+'%';say(q.t);if(sl>=4)$('#ro').innerHTML=at('ronfo',272,280,.95,sl<6);
    after(()=>{i++;busy=false;if(i<Q.length)show();else{busy=true;$('#ro').innerHTML=at('ronfo',272,280,.95);$('#it').innerHTML='';$('#nm').textContent='Buonanotte, Ronfo!';[523,440,349,262].forEach((f,j)=>tone(f,.6,'sine',.15,f,j*.35));
      say(`Zzz... Ricetta perfetta! Alla tua età servono dalle <b>9 alle 12 ore</b> di sonno. A che ora vai a letto stasera?`);card('ronfo',3500)}},reduce?1500:2600)});
}

/* =========================================================
   Sfida del giorno: 3 domande + un minigioco + una missione da fare muovendosi
   Cambia a mezzanotte (ora del dispositivo) ed è uguale per tutti.
   ========================================================= */
const today=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const seeded=n=>{let a=n*2654435761>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}};
const mix=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const MISSIONS=[
  {w:'globix',q:'Fai 20 saltelli sul posto',t:0,e:`Appoggia la mano sul petto: senti come corre il <b>cuore</b>?`},
  {w:'turbo',q:'Resta in equilibrio su un piede solo',t:20,e:`Era il <b>cervelletto</b> che ti teneva in piedi!`},
  {w:'gnammo',q:"Bevi un bicchiere d'acqua",t:0,e:`Più di metà del tuo corpo è fatta d'<b>acqua</b>: Gnammo ringrazia.`},
  {w:'soffio',q:'Respira lentamente: dentro dal naso, fuori dalla bocca',t:30,e:`Respirare piano calma anche il <b>cuore</b>. Utile prima di una verifica!`},
  {w:'axo',q:'Chiudi gli occhi e conta quanti rumori senti',t:20,e:`Senza la vista, il cervello ascolta con più <b>attenzione</b>.`},
  {w:'cubo',q:'Allungati: prova a toccarti le punte dei piedi',t:15,e:`Muoversi rende più forti <b>ossa e muscoli</b>.`},
  {w:'smalto',q:'Davanti allo specchio, conta i tuoi denti',t:0,e:`Se ne hai più di 20, sono già arrivati dei <b>denti da adulto</b>.`},
  {w:'bibi',q:'Lavati le mani con il sapone cantando una canzone',t:0,e:`Il <b>sapone</b> manda via virus e batteri: le Linfostar possono riposare.`},
  {w:'gelli',q:'Racconta a qualcuno una cosa che hai imparato qui',t:0,e:`Spiegare agli altri è il modo migliore per <b>ricordare</b>.`},
  {w:'ronfo',q:'Sdraiati e rilassa tutto, dai piedi alla testa',t:30,e:`I <b>muscoli</b> hanno bisogno anche di riposo.`},
];
const ORDER=[
  {w:'gnammo',q:'Il viaggio della mela',o:['Bocca','Esofago','Stomaco','Intestino tenue','Intestino crasso']},
  {w:'soffio',q:"Il viaggio dell'aria",o:['Naso','Trachea','Bronchi','Alveoli','Sangue']},
  {w:'piastrina',q:'La storia di una sbucciatura',o:['Taglio sulla pelle','Arrivano le piastrine','Si forma la crosta','Pelle nuova']},
];
const FACTS=[
  ['Il cuore è un muscolo.',1],['Le ossa sono vive e si rinnovano.',1],['I polmoni sono pieni di acqua.',0],['Un neonato ha più ossa di un adulto.',1],['Il sangue delle vene è blu.',0,'È rosso scuro: sembra blu solo guardandolo attraverso la pelle.'],
  ['Il cervello si spegne quando dormi.',0,'Lavora tutta la notte!'],['Gli antibiotici sconfiggono i virus.',0,'Funzionano solo contro i batteri, e li sceglie il medico.'],['Tutti i batteri sono cattivi.',0,"Miliardi di batteri buoni ci aiutano nell'intestino."],['Lo smalto dei denti è più duro delle ossa.',1],
  ['I muscoli spingono le ossa.',0,'I muscoli sanno solo tirare.'],['Il naso aiuta a sentire i sapori.',1],['Il globulo rosso porta ossigeno.',1],['Lo stomaco contiene un acido.',1],['Mentre corri il cuore rallenta.',0],['Gli starnuti servono a buttare fuori polvere e microbi.',1],
];
function chDaily(st){
  const d=today(),r=seeded(d),done=S.day.last===d,nx=SPECIAL.find(c=>c.n>S.day.n);
  const q3=mix(QUIZ,r).slice(0,3),/* giochi e missioni sono 10 e 10: ogni 10 giorni si sfasano, così non tornano sempre le stesse coppie */mis=MISSIONS[(d+Math.floor(d/GAMES.length))%MISSIONS.length],game=GAMES[d%GAMES.length];
  const date=new Date().toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
  const steps=n=>`<div class="steps">${['Domande lampo','Minigioco','Missione vera'].map((t,i)=>`<span class="${i<n?'ok':i===n?'now':''}">${i<n?CHECK:`<b>${i+1}</b>`}${t}</span>`).join('')}</div>`;
  const home=()=>{const prev=SPECIAL.filter(c=>c.n<=S.day.n).reduce((m,c)=>c.n,0);
    st.innerHTML=`<div class="two"><div class="evo daymain"><div class="who">${pic(done?'ronfo':mis.w)}<h3>${esc(date)}</h3><p class="msg" style="margin:4px 0 14px">${done?'Sfida completata!':'La sfida di oggi ti aspetta'}</p><button class="btn ${done?'':'primary'}" id="via">${done?'Rigioca per divertimento':'Comincia'}</button></div></div>
      <div class="dayside"><h3>Sfide completate: ${S.day.n}</h3>${nx?`<div class="nextsp"><div class="mini off" style="width:104px">${pic(nx.id)}???</div><div><p class="msg">Prossima carta speciale</p><div class="meter"><i style="width:${Math.round((S.day.n-prev)/(nx.n-prev)*100)}%"></i></div><p>${nx.n-S.day.n===1?'Manca <b>1 sfida</b>':`Mancano <b>${nx.n-S.day.n} sfide</b>`}. Non serve giocare tutti i giorni: le sfide fatte non si perdono mai.</p></div></div>`:'<p class="msg">Hai tutte le carte speciali!</p>'}</div></div>`;
    say(done?`Per oggi hai finito${nm()}! La prossima sfida arriva <b>domani</b>. Adesso vai a giocare, a correre o a riposare.`:`Ogni giorno una sfida nuova: <b>3 domande</b>, un <b>minigioco</b> e una <b>missione</b> da fare con il corpo. Bastano 5 minuti!`,done?'ronfo':'globix');
    $('#via').onclick=()=>{plop();quiz(0)}};
  const quiz=i=>{if(i===3){play();return}const Q=q3[i],o=shuffle([0,1,2]);let lock=false;
    st.innerHTML=`<div class="quiz">${steps(0)}<div class="qwho">${pic(Q.w)}</div><div class="qtext">${Q.q}</div><div class="qopts">${o.map(k=>`<button class="qopt" data-k="${k}">${esc(Q.o[k])}</button>`).join('')}</div></div>`;say(`Domanda lampo ${i+1} di 3: ${Q.q}`,Q.w);
    $$('.qopt',st).forEach(b=>b.onclick=()=>{if(lock||b.classList.contains('wrong'))return;if(b.dataset.k==='0'){lock=true;b.classList.add('right');ok();say(`Esatto${nm()}!`);later(()=>quiz(i+1),1100)}else{b.classList.add('wrong');no();say(`Quasi! Prova un'altra risposta.`)}})};
  const play=()=>{st.innerHTML=`<div class="quiz" style="justify-content:flex-start;padding:12px 12px 0">${steps(1)}<div id="gm"></div></div>`;game($('#gm'),seeded(d+7),()=>{fanfare();confetti();later(mission,1700)},d)};
  const mission=()=>{st.innerHTML=`<div class="quiz">${steps(2)}<div class="qwho">${pic(mis.w)}</div><div class="qtext">${mis.q}</div>${mis.t?`<p class="big" id="tm">${mis.t} secondi</p>`:''}<button class="btn primary" id="ok1">${mis.t?'Pronti, via!':'Fatto!'}</button></div>`;
    say(`Ora tocca al tuo corpo, quello vero! <b>${mis.q}</b>. Se non puoi farlo adesso, scegli tu un altro movimento.`,mis.w);
    const b=$('#ok1');b.onclick=()=>{if(!mis.t){end();return}b.disabled=true;let s=mis.t;const f=()=>{$('#tm').textContent=s>0?s:'Tempo!';if(s>0){s--;tone(440,.05,'sine',.08);after(f,1000)}else{ok();b.disabled=false;b.textContent='Fatto!';b.onclick=end}};f()}};
  const end=()=>{const first=S.day.last!==d;if(first){S.day={last:d,n:S.day.n+1};save();renderNav()}confetti();fanfare();const sp=first&&SPECIAL.find(c=>c.n<=S.day.n&&!S.cards[c.id]);
    st.innerHTML=`<div class="quiz">${steps(3)}<div class="qwho">${pic(mis.w)}</div><div class="qtext">Sfida completata!</div><p class="msg">Sfide in tutto: <b>${S.day.n}</b></p><button class="btn primary" id="hm">Torna alla sfida</button></div>`;$('#hm').onclick=()=>go(S.ch,S.step);
    say(mis.e+(first?' Ci vediamo <b>domani</b> con una sfida nuova!':''),mis.w);if(sp)card(sp.id,2600)};
  home();
}
/* --- minigiochi: (contenitore, caso del giorno, fatto, giorno) --- */
function gMemory(el,r,done){
  const ks=mix(['globix','gelli','soffio','smalto','gnammo','cubo','turbo','axo','ronfo','piastrina','trio'],r).slice(0,6),deck=mix([...ks,...ks],r);let open=[],n=0,moves=0;
  el.innerHTML=`<div class="memo">${deck.map((k,i)=>`<button data-i="${i}" aria-label="carta coperta">?</button>`).join('')}</div>`;say(`<b>Memory</b>! Trova le 6 coppie della squadra.`,'turbo');
  $$('.memo button',el).forEach(b=>b.onclick=()=>{if(open.length===2||b.classList.contains('up'))return;const k=deck[+b.dataset.i];b.classList.add('up');b.innerHTML=pic(k);b.setAttribute('aria-label',NAMES[k]);plop();open.push(b);if(open.length<2)return;moves++;const [x,y]=open;
    if(deck[+x.dataset.i]===deck[+y.dataset.i]){ok();x.classList.add('hit');y.classList.add('hit');open=[];if(++n===6){say(`Tutte le coppie in <b>${moves} mosse</b>! La memoria si allena giocando.`);done()}}
    else after(()=>{open.forEach(z=>{z.classList.remove('up');z.textContent='?';z.setAttribute('aria-label','carta coperta')});open=[]},900)});
}
function gCatch(el,r,done){
  el.style.alignSelf='stretch';el.innerHTML=`<div class="scene" style="background:#ffd0ca;border-radius:18px;overflow:hidden"><svg viewBox="0 0 800 330" id="cz"><text x="400" y="36" class="lbl" id="cc"></text><g id="fl"></g></svg></div>`;let n=0,fin=false;const N=10,cc=()=>{$('#cc').textContent=`Presi: ${n} su ${N}`};cc();
  say(`Acchiappa <b>10 invasori</b>: tocca virus e batteri, ma lascia passare i <b>globuli rossi</b>!`,'maki');
  const spawn=()=>{if(fin||!$('#fl'))return;const good=Math.random()<.35,g=svgEl('g',{},$('#fl')),y=rnd(95,275),dir=Math.random()<.5?1:-1,k=good?'globix':Math.random()<.5?'glitch':'slaim';
    g.innerHTML=`<circle r="52" fill="transparent"/><g transform="scale(.68)">${k==='glitch'?A.glitch(['tri','cer','qua'][Math.floor(rnd(0,3))]):A[k]()}</g>`;g.setAttribute('aria-label',good?'globulo rosso':'invasore');let live=true;
    if(reduce){/* animazioni ferme: compare in un punto e resta un po' */place(g,rnd(80,720),y);after(()=>g.remove(),3500)}
    else tween(6200,t=>{if(live)place(g,dir>0?-60+t*920:860-t*920,y+Math.sin(t*9)*18)},()=>g.remove(),t=>t);
    tap(g,()=>{if(!live||fin)return;if(good){no();say(`Ehi, quello è un <b>amico</b>! Porta l'ossigeno.`);return}live=false;g.remove();n++;cc();tone(300+n*60,.12,'square',.07);if(n===N){fin=true;say(`Dieci su dieci! Il sangue è di nuovo tranquillo.`);done()}});after(spawn,900)};spawn();
}
function gOrder(el,r,done,d){
  const O=ORDER[Math.floor(d/GAMES.length)%ORDER.length];let i=0;
  el.innerHTML=`<div class="qtext" style="margin:6px auto 14px">${O.q}</div><div class="ord"></div><div class="qopts" style="margin:16px auto 0">${mix(O.o.map((_,k)=>k),r).map(k=>`<button class="qopt" data-k="${k}">${O.o[k]}</button>`).join('')}</div>`;say(`<b>Rimetti in ordine</b>! Tocca le tappe dalla prima all'ultima.`,O.w);
  const dr=()=>{$('.ord',el).innerHTML=O.o.map((t,k)=>`<span class="chipo ${k<i?'on':''}">${k+1}. ${k<i?t:'...'}</span>`).join('')};dr();
  $$('.qopt',el).forEach(b=>b.onclick=()=>{if(b.classList.contains('right'))return;if(+b.dataset.k===i){i++;ok();b.classList.add('right');dr();if(i===O.o.length){say(`Tutto al posto giusto!`);done()}}else{no();say(`Non ancora! Cosa viene <b>${i?'dopo':'per primo'}</b>?`)}});
}
function gTrue(el,r,done){
  const F=mix(FACTS,r).slice(0,5);let i=0,lock=false;
  const show=()=>{lock=false;el.innerHTML=`<div class="qwho" style="width:120px;margin:0 auto">${pic(F[i][3]||['axo','gelli','cubo','soffio','ronfo'][i])}</div><div class="qtext" style="margin:10px auto 18px">${F[i][0]}</div><div class="qopts" style="max-width:520px;margin:0 auto"><button class="qopt" data-v="1">Vero</button><button class="qopt" data-v="0">Falso</button></div>`;
    say(`<b>Vero o falso?</b> ${i+1} di 5. ${F[i][0]}`,'axo');
    $$('.qopt',el).forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const good=+b.dataset.v===F[i][1];b.classList.add(good?'right':'wrong');good?ok():no();say((good?'Giusto! ':`In realtà è <b>${F[i][1]?'vero':'falso'}</b>. `)+(F[i][2]||''));
      const nb=document.createElement('button');nb.className='btn primary';nb.id='nx';nb.style.cssText='display:flex;margin:14px auto 0';nb.textContent=i<4?'Prossima':'Finito!';nb.onclick=()=>{i++;if(i<5)show();else{nb.remove();done()}};el.appendChild(nb)})};show();
}
