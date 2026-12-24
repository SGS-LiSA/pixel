/* scena: disegno 800x440 a tutto palco, con sfondo uguale a quello del disegno così non si vedono i bordi */
function scene(st,bg,svg,bar=''){st.innerHTML=`<div class="scene" style="background:${bg}"><svg viewBox="0 0 800 440" id="sv">${svg}</svg></div>${bar?`<div class="bar" id="bar">${bar}</div>`:''}`;return $('#sv')}

/* =========================================================
   CAPITOLO 0 · Ciao
   ========================================================= */
const CREW=['globix','gelli','soffio','smalto','gnammo','cubo','turbo','axo','ronfo','piastrina','bibi','titi','maki'];
const HI={globix:`Sono <b>Globix</b>, un globulo rosso. Consegno ossigeno a domicilio!`,gelli:`Blop! Sono <b>Gelli</b>, una cellula gelatinosa. Posso evolvermi!`,
  soffio:`Sssh... sono <b>Soffio</b>, il ninja del vento. Entro ed esco dai polmoni.`,gnammo:`Gnam! Sono <b>Gnammo</b>. Hai per caso un panino?`,
  cubo:`Ciao, sono <b>Cubo</b>. Costruisco e riparo le ossa, blocco dopo blocco.`,turbo:`Vroooom! Sono <b>Turbo</b>, il messaggero più veloce del corpo!`,
  smalto:`Bip bop! Sono <b>Smalto</b>, il robot dei denti. Niente può scalfirmi... tranne lo zucchero!`,axo:`Ciao! Sono <b>Axo</b>. Vedo, sento, annuso, assaggio e tocco tutto!`,ronfo:`Yaaawn... sono <b>Ronfo</b>. Quando dormi, comincia il mio turno.`,
  piastrina:`Arrr! Sono <b>Capitan Piastrina</b>. Se ti sbucci un ginocchio, arrivo io!`,bibi:`Ciao, sono <b>Bibi</b> delle <b>Linfostar</b>! Lancio gli anticorpi a tempo di musica.`,
  titi:`Io sono <b>Titi</b>: trovo le cellule catturate dai virus.`,maki:`E io sono <b>Maki</b>: i batteri me li mangio!`};
function chHello(st){
  st.innerHTML=`<div class="hello"><div class="crew">${CREW.map(k=>`<button data-k="${k}">${pic(k)}<span>${NAMES[k].replace('Capitan ','')}</span></button>`).join('')}</div>
    <div class="hcard"><h2>Dentro di te c'è una squadra!</h2><div class="row"><input id="nameIn" maxlength="20" autocomplete="off" aria-label="Il tuo nome" placeholder="Come ti chiami?" value="${esc(S.name)}"><button class="btn primary" id="nameOk">Eccomi!</button></div>
    <p>Tocca i personaggi per conoscerli. In ogni capitolo puoi vincere le loro carte, e ogni giorno c'è una sfida nuova!</p></div></div>`;
  $$('.crew button',st).forEach(b=>b.onclick=()=>{plop();say(HI[b.dataset.k],b.dataset.k)});
  const go1=()=>{S.name=$('#nameIn').value.trim();save();$('#nameIn').blur();ok();say(`Che bello averti in squadra${nm()}! Premi <b>Avanti</b> e tuffiamoci nel corpo umano.`,'globix')};
  $('#nameOk').onclick=go1;$('#nameIn').onkeydown=e=>{if(e.key==='Enter')go1()};
}

/* =========================================================
   CAPITOLO 1 · Cellule
   ========================================================= */
const KID=`<g stroke="#2b2140" stroke-width="3" stroke-linejoin="round"><path d="M-22 40 V88 H-4 V50 H4 V88 H22 V40Z" fill="#3c6fb0"/><path d="M-26 -8 L-58 22 L-48 34 L-26 14 V46 H26 V14 L48 34 L58 22 L26 -8Z" fill="#ffc531"/><circle cx="-54" cy="29" r="8" fill="#f0b48c"/><circle cx="54" cy="29" r="8" fill="#f0b48c"/><circle cy="-42" r="34" fill="#f0b48c"/><path d="M-35 -42 Q-36 -82 4 -80 Q40 -76 34 -40 Q22 -46 18 -60 Q-6 -46 -35 -42Z" fill="#6b3f24"/><rect x="-26" y="86" width="24" height="10" rx="5" fill="#e2454f"/><rect x="2" y="86" width="24" height="10" rx="5" fill="#e2454f"/></g>`;
function chZoom(st){
  let lv=0;
  st.innerHTML=`<div class="two"><div class="lens" id="lens"></div><div class="sidecol"><div class="lvls" id="lvls"></div><button class="btn red" id="zb"></button></div></div>`;
  const tiles=()=>{let s='';for(let r=0;r<6;r++)for(let c=0;c<6;c++){const x=-110+c*44+(r%2)*22,y=-100+r*40;s+=`<g transform="translate(${x} ${y})"><path d="M-21 -10 L0 -21 L21 -10 V10 L0 21 L-21 10Z" fill="${(r+c)%2?'#ffd3bd':'#ffc4aa'}" stroke="#d98a68" stroke-width="2.5" stroke-linejoin="round"/><circle r="6" fill="#a77be0"/></g>`}return s};
  const L=[()=>`<svg viewBox="-110 -100 220 215">${KID}${eyes(12,-38,5)}${cheeks(22,-28)}${smile(-26,7)}</svg>`,
    ()=>`<svg viewBox="-100 -100 200 200"><rect x="-100" y="-100" width="200" height="200" fill="#ffdcc9"/><path d="M-46 110 V-10 Q-46 -76 0 -76 Q46 -76 46 -10 V110Z" fill="#f0b48c" stroke="#a5663f" stroke-width="4"/><path d="M-24 -20 Q-24 -60 0 -60 Q24 -60 24 -20 Q24 -12 0 -12 Q-24 -12 -24 -20Z" fill="#ffe3d4" stroke="#a5663f" stroke-width="3"/><path d="M-30 30 Q0 22 30 30 M-30 42 Q0 34 30 42" fill="none" stroke="#a5663f" stroke-width="3" stroke-linecap="round"/></svg>`,
    ()=>`<svg viewBox="-100 -100 200 200"><rect x="-100" y="-100" width="200" height="200" fill="#ffc4aa"/>${tiles()}</svg>`,
    ()=>`<svg viewBox="-74 -74 148 148">${A.gelli()}</svg>`];
  const T=[`Ecco un corpo intero. Sembra un pezzo unico, vero? Premi <b>Ingrandisci</b>!`,`Questo è un dito. La pelle sembra liscia... ma guardiamo ancora più da vicino!`,
    `Sorpresa! La pelle è fatta di tantissimi mattoncini vivi: le <b>cellule</b>. Tutto il corpo è costruito così.`,
    `Blop! E io sono una cellula: <b>Gelli</b>! La pallina viola è il <b>nucleo</b>, con le istruzioni. Quelle arancioni sono i <b>mitocondri</b>, le mie batterie.`];
  const draw=()=>{$('#lens').innerHTML=L[lv]();$('#lvls').innerHTML=L.map((_,i)=>`<span class="${i<=lv?'on':''}"></span>`).join('');$('#zb').textContent=lv<3?'Ingrandisci':'Ricomincia';say(T[lv])};
  $('#zb').onclick=()=>{plop();lv=(lv+1)%4;draw()};draw();
}
const EVO=[
  {k:'globix',n:'Globulo rosso',t:`<b>Globix</b>, globulo rosso! Per avere più posto per l'ossigeno, crescendo ha buttato via il nucleo.`,
    r:`<rect x="-60" y="-60" width="120" height="120" fill="#ffe3d9"/>${[[-26,-24],[24,-10],[-14,28],[36,36]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="22" ry="19" fill="#d93846" stroke="#8d1528" stroke-width="2"/><ellipse cx="${p[0]}" cy="${p[1]}" rx="10" ry="8" fill="#f08a8a"/>`).join('')}`},
  {k:'turbo',n:'Neurone',t:`Un neurone! Ha tanti rami e un filo lungo: lì dentro sfreccia <b>Turbo</b> con i messaggi.`,
    r:`<rect x="-60" y="-60" width="120" height="120" fill="#ece8ff"/><path d="M-24 -20 L-46 -46 M-24 -20 L-52 -14 M-24 -20 L-14 -52 M-24 -20 L-44 10 M-24 -20 Q10 0 20 26 M20 26 L46 30 M20 26 L30 50 M20 26 L4 48" fill="none" stroke="#6446e0" stroke-width="6" stroke-linecap="round"/><circle cx="-24" cy="-20" r="16" fill="#9a86f5" stroke="#6446e0" stroke-width="2"/><circle cx="-24" cy="-20" r="6" fill="#3b2a99"/>`},
  {k:'cubo',n:"Cellula dell'osso",t:`Un <b>osteoblasto</b>! È <b>Cubo</b>, che costruisce osso duro tutto intorno a sé.`,
    r:`<rect x="-60" y="-60" width="120" height="120" fill="#f7ecd0"/><path d="M-60 20 H60 V60 H-60Z" fill="#e0cd9c"/><path d="M-60 34 H60 M-60 48 H60" stroke="#c7b077" stroke-width="3"/>${[-40,0,40].map(x=>`<rect x="${x-18}" y="-14" width="36" height="32" rx="8" fill="#ffb562" stroke="#b86a00" stroke-width="2"/><circle cx="${x}" cy="-2" r="7" fill="#a77be0"/>`).join('')}`},
  {k:'gnammo',n:'Cellula della pancia',t:`Una cellula della pancia! Sta in fila con le amiche e aiuta <b>Gnammo</b> ad assorbire il cibo.`,
    r:`<rect x="-60" y="-60" width="120" height="120" fill="#fff3dc"/>${[-45,-15,15,45].map(x=>`<rect x="${x-14}" y="-22" width="28" height="90" fill="#ffb0a0" stroke="#b8503c" stroke-width="2"/><circle cx="${x}" cy="28" r="8" fill="#a77be0"/>${[-10,-5,0,5,10].map(d=>`<path d="M${x+d} -22 v-12" stroke="#b8503c" stroke-width="3" stroke-linecap="round"/>`).join('')}`).join('')}`},
  {k:'bibi',n:'Globulo bianco',t:`Un globulo bianco! È <b>Bibi</b>, una delle <b>Linfostar</b>: difende il corpo dagli invasori.`,
    r:`<rect x="-60" y="-60" width="120" height="120" fill="#ffe8f4"/><circle r="38" fill="#fff" stroke="#8f7bb0" stroke-width="3"/><circle r="27" fill="#a77be0" stroke="#6a3fb0" stroke-width="2"/>`},
];
function chEvolve(st){
  st.innerHTML=`<div class="two"><div class="list">${EVO.map((e,i)=>`<button class="item" data-i="${i}">${pic(e.k)}<span>${e.n}</span></button>`).join('')}</div>
    <div class="evo"><div class="who" id="who">${pic('gelli')}<h3>Gelli</h3></div><div id="real" hidden><div class="lens"></div><small>Al microscopio è più o meno così</small></div></div></div>`;
  const seen=new Set();let busy=false;
  $$('.item',st).forEach(b=>b.onclick=()=>{if(busy)return;busy=true;const e=EVO[+b.dataset.i];
    $$('.item',st).forEach(x=>x.classList.toggle('on',x===b));$('#real').hidden=true;
    $('#who').innerHTML=`${pic('gelli')}<h3>Gelli si evolve...</h3>`;tone(300,.9,'triangle',.15,900);
    later(()=>{busy=false;const w=$('#who');w.innerHTML=`${pic(e.k)}<h3>${e.n}</h3>`;w.classList.remove('flash');void w.offsetWidth;w.classList.add('flash');ok();
      $('#real .lens').innerHTML=`<svg viewBox="-60 -60 120 120">${e.r}</svg>`;$('#real').hidden=false;b.classList.add('done');seen.add(e.k);
      say(e.t+(seen.size===3&&!S.cards.gelli?' Hai già scoperto 3 evoluzioni!':''));if(seen.size>=3)card('gelli',4200)},900)});
}

/* =========================================================
   CAPITOLO 2 · Cuore e sangue
   ========================================================= */
const HEART=`<path d="M-18 -78 Q-22 -128 14 -124 Q44 -120 40 -76" fill="none" stroke="#e2454f" stroke-width="24"/><path d="M-62 -60 V-116" stroke="#8a3a5e" stroke-width="22"/><path d="M0 100 C-70 60 -112 14 -104 -34 C-96 -82 -36 -92 0 -50 C36 -92 100 -80 104 -32 C108 18 60 62 0 100Z" fill="#e2454f" stroke="#8d1528" stroke-width="6" stroke-linejoin="round"/><path d="M0 -50 C-36 -92 -96 -82 -104 -34 C-110 6 -84 44 -46 72 Q-8 20 0 -50Z" fill="#a03a5a"/>`;
function chHeart(st){
  const sv=scene(st,'#fff0ed',`<path d="M-400 250 H1200" stroke="#f7c6bd" stroke-width="70"/><g id="fl"></g><g transform="translate(400 235) scale(1.35)"><g class="beat" id="ht">${HEART}${eyes(26,-8,9)}${cheeks(46,10)}${smile(14,10,'#fff')}</g></g><text x="150" y="80" class="lbl big" id="bpm"></text><text x="150" y="108" class="lbl" id="bl"></text>`,
    `<button class="btn" data-m="72" data-t="Mentre dormi il cuore va piano piano, ma non si ferma <b>mai</b>.">Dormi</button><button class="btn" data-m="95" data-t="Quando cammini i muscoli chiedono un po' più di ossigeno: il cuore accelera.">Cammini</button><button class="btn" data-m="150" data-t="Corri! I muscoli vogliono tantissimo ossigeno e il cuore batte velocissimo!">Corri</button><button class="btn primary" id="polso">Misura il tuo polso</button>`);
  let n=0,mode=0,last=0,loop=0;const fl=$('#fl'),ht=$('#ht');
  const beat=()=>{thump();ht.classList.remove('go');void ht.getBoundingClientRect();ht.classList.add('go');
    for(let i=0;i<3;i++){const e=svgEl('g',{},fl),y=rnd(228,272);e.innerHTML=`<ellipse rx="15" ry="11" fill="#e2454f" stroke="#8d1528" stroke-width="2.5"/>`;const x0=440+i*26;place(e,x0,y);tween(1300,t=>place(e,x0+t*640,y),()=>e.remove(),t=>t)}};
  tap(ht,()=>{loop++;mode=0;$$('[data-m]',st).forEach(b=>b.setAttribute('aria-pressed','false'));beat();n++;const now=performance.now();
    if(last&&now-last<2500){$('#bpm').textContent=Math.round(60000/(now-last));$('#bl').textContent='battiti al minuto'}last=now;
    if(n===10)say(`Dieci battiti! Il tuo cuore ne fa circa <b>100 mila al giorno</b>. È un muscolo grande più o meno come il tuo pugno.`)});
  $$('[data-m]',st).forEach(b=>b.onclick=()=>{mode=+b.dataset.m;const id=++loop;$$('[data-m]',st).forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
    $('#bpm').textContent='circa '+mode;$('#bl').textContent='battiti al minuto';say(b.dataset.t);const f=()=>{if(id!==loop)return;beat();after(f,60000/mode)};f()});
  const misura=()=>{loop++;let s=15,c=20;const bar=$('#bar');$('#bpm').textContent=$('#bl').textContent='';
    say(`Appoggia due dita sul polso, sotto il pollice, oppure la mano sul petto. <b>Conta i battiti</b> finché il tempo finisce!`);
    bar.innerHTML=`<p>Conta i battiti: <b id="sec">15</b></p>`;
    const tick=()=>{s--;if(s>0){$('#sec').textContent=s;after(tick,1000);return}ok();
      bar.innerHTML=`<p>Quanti ne hai contati?</p><div class="stepper"><button class="btn round" id="mn" aria-label="meno">−</button><b id="cn">${c}</b><button class="btn round" id="pl" aria-label="più">+</button></div><button class="btn primary" id="fine">Calcola</button>`;
      const set=d=>{c=Math.max(5,Math.min(60,c+d));$('#cn').textContent=c};$('#mn').onclick=()=>set(-1);$('#pl').onclick=()=>set(1);
      $('#fine').onclick=()=>{$('#bpm').textContent=c*4;$('#bl').textContent='battiti al minuto';ok();say(`${c} battiti in 15 secondi. In un minuto ci sono 4 volte 15 secondi, quindi ${c} × 4 = <b>${c*4} battiti al minuto</b>! Prova a saltare 20 volte e rimisura.`);
        bar.innerHTML=`<button class="btn primary" id="ri">Rimisura</button><button class="btn" id="tor">Torna al cuore</button>`;$('#tor').onclick=()=>go(S.ch,S.step);$('#ri').onclick=misura}};
    after(tick,1000)};
  $('#polso').onclick=misura;
}
const PLACES={
  cervello:{x:130,y:95,n:'Cervello',why:'per pensare',d:`<path d="M-34 14 Q-46 -4 -32 -16 Q-28 -34 -8 -30 Q8 -40 22 -28 Q42 -24 38 -4 Q46 14 28 20 Q14 30 0 22 Q-22 30 -34 14Z" fill="#ffb3c7" stroke="#b34a6b" stroke-width="3.5"/><path d="M0 -30 V22 M-24 -8 q10 -8 14 4 M12 -12 q14 -4 14 8" fill="none" stroke="#b34a6b" stroke-width="3" stroke-linecap="round"/>`},
  muscolo:{x:130,y:345,n:'Muscoli',why:'per saltare',d:`<path d="M-38 20 Q-20 -30 6 -30 Q34 -26 38 16 Q10 36 -38 20Z" fill="#e8636b" stroke="#8d1528" stroke-width="3.5"/><path d="M-20 14 Q-6 -16 8 -20 M0 20 Q10 -4 20 -12" fill="none" stroke="#8d1528" stroke-width="3" stroke-linecap="round"/>`},
  pancia:{x:670,y:345,n:'Stomaco',why:'per digerire',d:`<path d="M-14 -36 V-12 Q-40 0 -30 20 Q-14 40 16 26 Q40 12 30 -12 Q20 -26 2 -14 V-36" fill="#f7a8b8" stroke="#b34a6b" stroke-width="3.5" stroke-linejoin="round"/>`},
  piede:{x:670,y:95,n:'Piedi',why:'per correre',d:`<path d="M-26 -34 H0 L4 -4 Q34 4 38 20 Q36 30 20 30 H-28Z" fill="#f0b48c" stroke="#a5663f" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 14 v8 M30 16 v8" stroke="#a5663f" stroke-width="3"/>`},
};
function chDeliver(st){
  const H=[400,255],LU=[400,85];
  const out=k=>{const p=PLACES[k];return [[400,240],[p.x<400?330:470,p.y<200?200:290],[p.x+(p.x<400?56:-56),p.y-14]]},back=k=>{const p=PLACES[k];return [[p.x+(p.x<400?50:-50),p.y+22],[p.x<400?318:482,p.y<200?236:326],[400,275]]};
  const P=a=>'M'+a.map(p=>p.join(' ')).join(' L');
  const sv=scene(st,'#fff0ed',`${Object.keys(PLACES).map(k=>`<path d="${P(back(k))}" fill="none" stroke="#a03a5a" stroke-width="22" stroke-linejoin="round" opacity=".75"/><path d="${P(out(k))}" fill="none" stroke="#ff8d86" stroke-width="22" stroke-linejoin="round"/>`).join('')}
    <path d="M378 240 V100" stroke="#a03a5a" stroke-width="22" opacity=".75"/><path d="M422 240 V100" stroke="#ff8d86" stroke-width="22"/>
    <g id="lung" transform="translate(400 75)"><path d="M-8 -34 Q-60 -50 -72 20 Q-74 52 -46 44 Q-10 34 -8 8Z M8 -34 Q60 -50 72 20 Q74 52 46 44 Q10 34 8 8Z" fill="#ffc3cf" stroke="#b34a6b" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -62 V-20 L-26 4 M0 -20 L26 4" fill="none" stroke="#5aa7d6" stroke-width="7" stroke-linecap="round"/><text y="8" x="140" class="lbl">Polmoni</text><ellipse class="ring" rx="88" ry="62"/></g>
    <g transform="translate(400 262) scale(.5)">${HEART}</g>
    ${Object.keys(PLACES).map(k=>{const p=PLACES[k];return `<g data-k="${k}" transform="translate(${p.x} ${p.y})"><circle r="58" fill="#fff" stroke="#f0cdc3" stroke-width="4"/>${p.d}<text y="82" class="lbl">${p.n}</text><g class="want" visibility="hidden"><circle class="ring" r="62"/>${gas(44,-46,'o2',21)}</g></g>`}).join('')}
    <g id="gx"></g>`,`<p id="cnt" class="msg"></p>`);
  const gx=$('#gx'),order=shuffle(Object.keys(PLACES));let i=0,busy=false,loaded=false;
  const draw=l=>{gx.innerHTML=`<g transform="scale(.62)">${A.globix(l)}</g>`};draw('');place(gx,LU[0],LU[1]+10);
  const cnt=()=>{$('#cnt').innerHTML=`Consegne: <b>${i}</b> su ${order.length}`};cnt();
  const ring=()=>{$('#lung .ring').style.display=!loaded&&i<4?'':'none';$$('[data-k]',sv).forEach(g=>$('.want',g).setAttribute('visibility',loaded&&g.dataset.k===order[i]?'visible':'hidden'))};ring();
  const fly=(pts,ms,done)=>tween(ms,t=>{const p=along(pts,t);place(gx,p[0],p[1])},done);
  tap($('#lung'),()=>{if(busy||loaded||i>3)return;loaded=true;draw('o2');plop();ring();const p=PLACES[order[i]];say(`Zaino pieno di <b>O₂</b>, l'ossigeno! Chi lo sta chiedendo? Gli serve ${p.why}!`)});
  $$('[data-k]',sv).forEach(g=>tap(g,()=>{const k=g.dataset.k;if(busy)return;if(!loaded){say(`Lo zaino è vuoto! Prima tocca i <b>polmoni</b> per caricare l'ossigeno.`);return}
    if(k!==order[i]){no();say(`Qui l'ossigeno basta ancora. Cerca chi ha la bolla azzurra con scritto <b>O₂</b>!`);return}
    busy=true;$('.want',g).setAttribute('visibility','hidden');say(`Giù al cuore... pompa... e via nelle <b>arterie</b>!`);
    fly([LU,[422,140],[422,235]],900,()=>{thump();fly(out(k),1200,()=>{draw('co2');ok();say(`Consegnato! Al ritorno il sangue passa dalle <b>vene</b> e riporta indietro l'<b>anidride carbonica</b>, il gas da buttare.`);
      later(()=>fly(back(k),1300,()=>{thump();fly([[378,240],[378,130],[400,95]],900,()=>{draw('');busy=false;loaded=false;i++;cnt();ring();
        if(i<4)say(`Anidride carbonica scaricata nei polmoni. Ricarica: tocca i <b>polmoni</b>!`);
        else{say(`Tutte consegnate${nm()}! Hai visto? Il sangue passa <b>due volte</b> dal cuore a ogni giro.`);card('globix',3500)}})}),1100)})})}));
}

/* =========================================================
   CAPITOLO 3 · Respiro
   ========================================================= */
function chBreath(st){
  const sv=scene(st,'#e9f6ff',`<path d="M400 -10 V110" stroke="#9cc9e8" stroke-width="40"/><path d="M400 -10 V110" stroke="#dff1ff" stroke-width="26"/>
    <path d="M200 440 Q170 180 270 130 Q400 80 530 130 Q630 180 600 440" fill="#ffe3d4" stroke="#d98a68" stroke-width="5"/><path d="M400 60 V140" stroke="#9cc9e8" stroke-width="34"/><path d="M400 0 V146" stroke="#dff1ff" stroke-width="22"/>
    <g id="lg"><path d="M-18 -40 Q-110 -76 -138 60 Q-146 130 -90 112 Q-20 96 -18 50Z M18 -40 Q110 -76 138 60 Q146 130 90 112 Q20 96 18 50Z" fill="#ffb3c7" stroke="#b34a6b" stroke-width="5" stroke-linejoin="round"/><path d="M0 -110 V-20 L-60 20 M-30 0 L-44 60 M0 -20 L60 20 M30 0 L44 60" fill="none" stroke="#5aa7d6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>
    <path id="dia" fill="none" stroke="#e8636b" stroke-width="16" stroke-linecap="round"/><text x="690" y="396" class="lbl" fill="#8d1528">Diaframma</text><path d="M632 390 H606" stroke="#2b2140" stroke-width="3"/>
    <g id="nj"></g><text x="105" y="70" class="lbl big" id="br">0 su 3</text><text x="105" y="98" class="lbl">respiri</text>`,
    `<button class="btn red" id="in" style="min-width:280px;touch-action:none">Tieni premuto: inspira</button>`);
  let v=0,down=false,full=false,n=0;const nj=$('#nj');nj.innerHTML=`<g transform="scale(.6)">${A.soffio()}</g>`;
  const draw=()=>{const k=.95+.33*v;$('#lg').setAttribute('transform',`translate(400 ${228+v*14}) scale(${k.toFixed(3)})`);const y=378,h=60*(1-v);$('#dia').setAttribute('d',`M210 ${y+18} Q400 ${y-h} 590 ${y+18}`);place(nj,400,v<.5?-60+v*2*190:130+(v-.5)*150)};draw();
  const id=RUN;let t0=performance.now();
  const f=now=>{if(id!==RUN)return;const dt=Math.max(0,Math.min(.1,(now-t0)/1000));t0=now;v=Math.max(0,Math.min(1,v+(down?dt/1.8:-dt/2)));
    if(v===1&&!full){full=true;plop();$('#in').textContent='Lascia: espira';say(`Polmoni pieni! Il <b>diaframma</b> si è abbassato e ha fatto posto all'aria. Ora <b>lascia</b> il bottone e soffia.`)}
    if(v===0&&full){full=false;n++;$('#br').textContent=Math.min(n,3)+' su 3';$('#in').textContent='Tieni premuto: inspira';
      say(n<3?`Fuori! Il diaframma è tornato su e ha spinto via l'aria. <b>Ancora una volta</b>, respira insieme a me.`:`Tre respiri da ninja! Tu ne fai circa <b>20 al minuto</b>, anche quando dormi e non ci pensi. Premi <b>Avanti</b>.`)}
    draw();requestAnimationFrame(f)};requestAnimationFrame(f);
  const b=$('#in'),on=e=>{e.preventDefault();audioCtx();down=true},off=()=>{down=false};b.onpointerdown=e=>{on(e);try{b.setPointerCapture(e.pointerId)}catch(x){}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=off;b.oncontextmenu=e=>e.preventDefault();
  b.onkeydown=e=>{if(e.key===' '||e.key==='Enter')on(e)};b.onkeyup=off;b.onblur=off;
}
function chAlveo(st){
  const sv=scene(st,'#e9f6ff',`<path d="M400 -20 V60" stroke="#ffb3c7" stroke-width="90"/><circle cx="400" cy="170" r="150" fill="#ffb3c7"/><circle cx="400" cy="170" r="132" fill="#f4fbff"/><path d="M400 -20 V80" stroke="#f4fbff" stroke-width="62"/>
    <path d="M-400 390 H1200" stroke="#f08a8a" stroke-width="112"/><path d="M-400 390 H1200" stroke="#ffd0ca" stroke-width="96"/><path d="M280 330 Q400 344 520 330" fill="none" stroke="#b34a6b" stroke-width="6" stroke-dasharray="14 10"/>
    <text x="640" y="90" class="lbl">Alveolo</text><text x="640" y="114" class="lbl" style="font-size:17px;font-weight:500">palloncino d'aria</text><text x="130" y="318" class="lbl">Capillare</text>
    ${at('globix',250,392,.62,'')}${at('globix',550,392,.62,'')}<g id="bb"></g>`,`<p class="msg" id="cnt"></p>`);
  const bb=$('#bb');let o=0,c=0;const cnt=()=>{$('#cnt').innerHTML=`Ossigeno dentro: <b>${o}</b> su 5 · Anidride carbonica fuori: <b>${c}</b> su 5`};cnt();
  const mk=(t,x,y,to)=>{const g=svgEl('g',{},bb);g.innerHTML=`<g class="jig" style="animation-delay:-${rnd(0,1).toFixed(2)}s">${gas(0,0,t,22)}<circle r="32" fill="transparent"/></g>`;place(g,x,y);g.setAttribute('aria-label',t==='o2'?'ossigeno':'anidride carbonica');
    tap(g,()=>{if(g.dataset.x)return;g.dataset.x=1;plop();tween(900,k=>place(g,x+(to[0]-x)*k,y+(to[1]-y)*k),()=>{if(t==='o2')o++;else{c++;g.remove()}cnt();
      if(o+c===10){ok();say(`Scambio perfetto! La parete dell'alveolo è <b>sottilissima</b>: l'ossigeno passa nel sangue e l'anidride carbonica esce con il respiro.`);card('soffio',3500)}
      else if(o+c===1)say(t==='o2'?`L'<b>ossigeno</b> attraversa la parete ed entra nel sangue. Continua!`:`L'<b>anidride carbonica</b> esce dal sangue e va via con il respiro. Continua!`)})})};
  for(let i=0;i<5;i++){const a=(200+i*35)*Math.PI/180;mk('o2',400+92*Math.cos(a),180+80*Math.sin(a)*(i%2?1:.55),[350+i*25,392+(i%2?22:-22)]);mk('co2',[60,140,400,660,740][i],[400,372,404,372,400][i],[380+i*10,-50])}
}

/* =========================================================
   CAPITOLO 4 · Cibo
   ========================================================= */
const dots=(n,col,f)=>Array.from({length:n},(_,i)=>{const p=f(i);return `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${p[2]||9}" fill="${Array.isArray(col)?col[i%col.length]:col}" stroke="#2b2140" stroke-width="2"/>`}).join('');
const NUTR=['#ffc531','#e2454f','#29b9c9','#9ddb5a'];
const GUT=[
  {k:'bocca',n:'Bocca',at:[200,92],taps:5,btn:'Mastica!',say:`Gnam, una mela! In <b>bocca</b> i denti la tritano e la saliva la bagna. <b>Tocca la lente</b> per masticare!`,
    d:n=>`<rect x="-120" y="-120" width="240" height="240" fill="#c94a5e"/><path d="M-90 120 Q0 40 90 120Z" fill="#ff8d9c"/>${n<2?`<g transform="scale(${1-n*.12})"><path d="M0 -26 Q-46 -46 -44 6 Q-34 48 0 38 Q34 48 44 6 Q46 -46 0 -26Z" fill="#e2454f" stroke="#8d1528" stroke-width="4"/><path d="M0 -26 Q2 -44 12 -50" fill="none" stroke="#6b4529" stroke-width="5"/>${n?'<circle cx="38" cy="-14" r="20" fill="#fff3dc"/>':''}</g>`:dots(4+n*3,['#fff3dc','#e2454f'],i=>[Math.cos(i*2.4)*(12+i*3),10+Math.sin(i*2.4)*(8+i*2),18-n*2.4])}
      <g fill="#fff" stroke="#8d6b6b" stroke-width="2.5" transform="translate(0 ${n%2?26:0})">${[-84,-50,-17,17,50,84].map(x=>`<path d="M${x-16} -124 h32 v${x*x>5000?48:58} q-16 14 -32 0z"/>`).join('')}</g>`},
  {k:'esofago',n:'Esofago',at:[200,150],taps:3,btn:'Spingi!',say:`Ora si scende nell'<b>esofago</b>, un tubo con i muscoli che spingono la pappa. Funziona anche a testa in giù! <b>Tocca</b> per spingere.`,
    d:n=>`<rect x="-120" y="-120" width="240" height="240" fill="#ffd0ca"/><path d="M-56 -130 Q${-56+(n%2?34:0)} ${-60+n*50} -56 130 H56 Q${56-(n%2?34:0)} ${-60+n*50} 56 -130Z" fill="#c94a5e" stroke="#8d1528" stroke-width="5"/>${dots(12,['#fff3dc','#e2454f'],i=>[Math.cos(i*2.4)*(6+i*2),-70+n*52+Math.sin(i*2.4)*(6+i*2),11])}`},
  {k:'stomaco',n:'Stomaco',at:[232,222],taps:5,btn:'Mescola!',say:`Ecco casa mia, lo <b>stomaco</b>! È un frullatore con un succo acido che scioglie il cibo e sconfigge tanti microbi. <b>Mescola!</b>`,
    d:n=>`<rect x="-120" y="-120" width="240" height="240" fill="#f7a8b8"/><path d="M-120 ${-10+(n%2?14:0)} Q-60 ${-34+(n%2?40:0)} 0 -10 T120 ${-10-(n%2?14:0)} V120 H-120Z" fill="#e6e36a"/>${dots(14-n*2,['#fff3dc','#e2454f'],i=>[Math.cos(i*2.4+n)*(20+i*5),40+Math.sin(i*2.4+n)*(10+i*3),13-n*1.6])}${dots(6,'#f7f5b8',i=>[-90+i*36,20+((i*37+n*23)%60),5])}<g transform="translate(0 -52) scale(.62)">${A.gnammo()}</g>`},
  {k:'tenue',n:'Intestino tenue',at:[205,312],taps:4,btn:'Assorbi!',say:`L'<b>intestino tenue</b> ha tante piccole dita, i <b>villi</b>. Prendono il buono del cibo, i <b>nutrienti</b>, e lo passano al sangue. <b>Tocca</b>!`,
    d:n=>`<rect x="-120" y="-120" width="240" height="240" fill="#ffe7c9"/>${[-80,-27,27,80].map(x=>`<path d="M${x-20} 130 V0 Q${x-20} -28 ${x} -28 Q${x+20} -28 ${x+20} 0 V130Z" fill="#ff9d8f" stroke="#b8503c" stroke-width="4"/><path d="M${x} 130 V0" stroke="#e2454f" stroke-width="10" stroke-linecap="round"/>`).join('')}${dots(8,NUTR,i=>{const x=[-80,-27,27,80][i%4];return i<n*2?[x+(i<4?-1:1)*2,20+(i%3)*26,9]:[-88+i*25,-68+(i%2)*24,10]})}`},
  {k:'crasso',n:'Intestino crasso',at:[262,300],taps:3,btn:"Recupera l'acqua!",say:`Nell'<b>intestino crasso</b> il corpo recupera l'<b>acqua</b>. Qui vivono anche miliardi di batteri <b>buoni</b> che ci aiutano! <b>Tocca</b>.`,
    d:n=>`<rect x="-120" y="-120" width="240" height="240" fill="#ffd0ca"/><path d="M-130 -50 q32 -28 64 0 q32 -28 66 0 q32 -28 64 0 q32 -28 64 0 V60 q-32 28 -64 0 q-32 28 -66 0 q-32 28 -64 0 q-32 28 -64 0Z" fill="#c98a5a" stroke="#7a4a28" stroke-width="5"/><ellipse cy="6" rx="${84-n*8}" ry="${36-n*4}" fill="#8a5a33"/>${Array.from({length:6},(_,i)=>`<path transform="translate(${-80+i*32} ${i<n*2?-86-(i%2)*8:4})" d="M0 -14 Q12 4 0 9 Q-12 4 0 -14Z" fill="#5bc0ff" stroke="#1b6fb5" stroke-width="2"/>`).join('')}<g transform="translate(76 30) scale(.32)">${A.slaim().replace('#5fd39a','#ffd66b')}</g>`},
  {k:'fine',n:'E alla fine...',at:[200,392],taps:1,btn:"Tira l'acqua!",say:`Quello che non serve esce: è la <b>cacca</b>! Tutto il viaggio dura da uno a tre giorni. Ora <b>tira l'acqua</b> e lava le mani!`,
    d:n=>`<rect x="-120" y="-120" width="240" height="240" fill="#d9f0ff"/><path d="M-70 -20 H70 Q66 60 30 66 V104 H-30 V66 Q-66 60 -70 -20Z" fill="#fff" stroke="#6d7f96" stroke-width="5" stroke-linejoin="round"/><ellipse cy="-20" rx="74" ry="20" fill="#eaf3fb" stroke="#6d7f96" stroke-width="5"/>${n?`<path d="M-40 -20 q20 -16 40 0 t40 0" fill="none" stroke="#5bc0ff" stroke-width="7" stroke-linecap="round"/>${sparkle(-60,-70)}${sparkle(54,-84)}${sparkle(0,-60)}`:`<g transform="translate(0 -38)"><path d="M-36 20 Q-44 2 -26 0 Q-30 -18 -12 -20 Q-10 -36 6 -44 Q4 -30 14 -20 Q30 -16 24 0 Q44 4 36 20Z" fill="#8a5a33" stroke="#5a3617" stroke-width="4" stroke-linejoin="round"/>${eyes(9,-6,5)}${smile(6,6)}</g>`}`},
];
const sparkle=(x,y)=>`<path d="${STAR}" transform="translate(${x} ${y})" fill="#ffc531" stroke="#e3a400" stroke-width="2"/>`;
function chGut(st){
  const org=(k,d,col)=>`<g class="org" data-o="${k}">${d.replace(/COL/g,col)}</g>`;
  const sv=scene(st,'#fff3ea',`<path d="M120 440 V210 Q110 160 172 150 V128 A70 64 0 1 1 228 128 V150 Q296 160 286 210 V440Z" fill="#ffe0cf" stroke="#d98a68" stroke-width="4"/><circle cx="178" cy="62" r="6" fill="#2b2140"/><circle cx="222" cy="62" r="6" fill="#2b2140"/>
    ${org('bocca','<ellipse cx="200" cy="94" rx="24" ry="12" fill="COL" stroke="#8d1528" stroke-width="3"/>','#c94a5e')}${org('esofago','<path d="M200 106 V196" stroke="#8d1528" stroke-width="16"/><path d="M200 106 V198" stroke="COL" stroke-width="10"/>','#f08a8a')}
    ${org('crasso','<path d="M150 392 V272 H254 V372 Q254 392 200 392 V414" fill="none" stroke="#7a4a28" stroke-width="28" stroke-linejoin="round"/><path d="M150 390 V272 H254 V372 Q254 392 200 392 V414" fill="none" stroke="COL" stroke-width="21" stroke-linejoin="round"/>','#d9a070')}
    ${org('stomaco','<path d="M193 190 V206 Q174 230 192 246 Q240 262 262 226 Q266 192 236 192 Q216 194 207 208 V190Z" fill="COL" stroke="#b34a6b" stroke-width="3.5" stroke-linejoin="round"/>','#f7a8b8')}
    ${org('tenue','<path d="M178 300 H226 Q238 312 226 322 H178 Q166 334 178 344 H226 Q236 354 226 364 H180" fill="none" stroke="#b8503c" stroke-width="17" stroke-linecap="round"/><path d="M178 300 H226 Q238 312 226 322 H178 Q166 334 178 344 H226 Q236 354 226 364 H180" fill="none" stroke="COL" stroke-width="11" stroke-linecap="round"/>','#ff9d8f')}
    <g id="mk"><circle class="ring" r="26"/><circle r="10" fill="#e2454f" stroke="#fff" stroke-width="3"/></g>
    <path id="beam" fill="#6d4b8f" opacity=".14"/><clipPath id="cl"><circle cx="560" cy="205" r="165"/></clipPath><g id="ln"><circle cx="560" cy="205" r="165" fill="#fff"/><g clip-path="url(#cl)"><g transform="translate(560 205) scale(1.42)" id="in"></g></g><circle cx="560" cy="205" r="165" fill="none" stroke="#6d4b8f" stroke-width="12"/></g>
    <text x="560" y="418" class="lbl big" id="nm"></text>`,`<div class="meter"><i id="mt"></i></div><button class="btn red" id="act" style="min-width:230px"></button>`);
  let s=0,n=0,busy=false;
  const inside=()=>{const g=GUT[s];$('#in').innerHTML=`<g class="popin">${g.d(n)}</g>`;$('#mt').style.width=(n/g.taps*100)+'%'};
  const enter=()=>{const g=GUT[s];n=0;busy=false;inside();$('#nm').textContent=g.n;$('#act').textContent=g.btn;$('#act').disabled=false;place($('#mk'),g.at[0],g.at[1]);$('#beam').setAttribute('d',`M${g.at[0]} ${g.at[1]} L528 45 L528 365Z`);
    $$('.org',sv).forEach(o=>o.setAttribute('opacity',o.dataset.o===g.k?'1':'.55'));say(g.say)};
  const hit=()=>{if(busy)return;const g=GUT[s];n++;tone(200+n*50,.12,'sine',.3,140+n*40);inside();if(n<g.taps)return;busy=true;$('#act').disabled=true;ok();
    if(s===GUT.length-1){say(`Missione gnam completata${nm()}! Da una mela hai ricavato <b>energia</b>, vitamine e acqua.`);card('gnammo',2800);after(()=>{const b=$('#act');b.disabled=false;b.textContent='Rifai il viaggio';b.onclick=()=>go(S.ch,S.step)},1500);return}
    const a=g.at,b=GUT[s+1].at;later(()=>tween(700,t=>place($('#mk'),a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t),()=>{s++;enter()}),700)};
  tap($('#ln'),hit);$('#act').onclick=hit;enter();
}
const FOODS=[
  {n:'Pane e pasta',w:'turbo',t:`Dentro ci sono i <b>carboidrati</b>: benzina per <b>Turbo</b>, il cervello e i muscoli!`,d:`<path d="M-24 14 Q-32 -18 0 -20 Q32 -18 24 14Z" fill="#e8a94e" stroke="#9a5f17" stroke-width="3"/><path d="M-12 -10 l6 12 M0 -12 l6 12 M12 -10 l5 10" stroke="#9a5f17" stroke-width="3" stroke-linecap="round"/>`},
  {n:'Latte e yogurt',w:'cubo',t:`Il <b>calcio</b>! <b>Cubo</b> lo usa per fare ossa e denti robusti.`,d:`<path d="M-14 -22 H14 L18 -8 V24 H-18 V-8Z" fill="#fff" stroke="#3b7fb5" stroke-width="3" stroke-linejoin="round"/><path d="M-18 2 H18 V16 H-18Z" fill="#5bc0ff"/>`},
  {n:'Lenticchie',w:'globix',t:`Le lenticchie hanno il <b>ferro</b>: serve a <b>Globix</b> per tenere stretto l'ossigeno.`,d:`<path d="M-26 -2 H26 Q24 24 0 24 Q-24 24 -26 -2Z" fill="#e2454f" stroke="#8d1528" stroke-width="3"/>${dots(5,'#8a5a33',i=>[-18+i*9,-7-(i%2)*5,6])}`},
  {n:'Arance e kiwi',w:'bibi',t:`Piene di <b>vitamina C</b>, che aiuta le difese delle <b>Linfostar</b>.`,d:`<circle r="22" fill="#ff9d2e" stroke="#b86a00" stroke-width="3"/><circle r="15" fill="#ffd08a"/><path d="M0 -15 V15 M-13 -7 L13 7 M13 -7 L-13 7" stroke="#ff9d2e" stroke-width="3"/>`},
  {n:'Pesce e uova',w:'gelli',t:`Le <b>proteine</b>: mattoncini per far crescere i muscoli e costruire cellule nuove come <b>Gelli</b>.`,d:`<path d="M-26 0 Q-6 -22 14 0 L28 -14 V14 L14 0 Q-6 22 -26 0Z" fill="#7fb8ea" stroke="#1b4f7f" stroke-width="3" stroke-linejoin="round"/><circle cx="-13" cy="-3" r="3" fill="#2b2140"/>`},
  {n:'Verdure',w:'gnammo',t:`Le <b>fibre</b>! <b>Gnammo</b> le adora: fanno scorrere tutto bene nell'intestino.`,d:`<path d="M-6 0 H6 V24 H-6Z" fill="#a8d86a" stroke="#3f7d1f" stroke-width="3"/><g fill="#4f932a" stroke="#2f5f16" stroke-width="3"><circle cx="-13" cy="-4" r="12"/><circle cx="13" cy="-4" r="12"/><circle cy="-14" r="13"/></g>`},
];
function chFood(st){
  st.innerHTML=`<div class="two"><div class="foods">${FOODS.map((f,i)=>`<button class="item" data-i="${i}"><svg viewBox="-34 -34 68 68" aria-hidden="true">${f.d}</svg><span>${f.n}</span></button>`).join('')}</div><div class="evo"><div class="who" id="who">${pic('gnammo')}<h3>Cosa si mangia?</h3></div></div></div>`;
  $$('.item',st).forEach(b=>b.onclick=()=>{const f=FOODS[+b.dataset.i],w=$('#who');b.classList.add('done');w.innerHTML=`${pic(f.w)}<h3>Grazie da ${NAMES[f.w]}!</h3>`;w.classList.remove('flash');void w.offsetWidth;w.classList.add('flash');plop();
    say(f.t+($$('.item.done',st).length===6?' Ecco perché conviene mangiare <b>un po\' di tutto</b>!':''),f.w)});
}

/* =========================================================
   CAPITOLO 5 · Ossa e muscoli
   ========================================================= */
const bone=(x1,y1,x2,y2,w=9)=>{const a=Math.atan2(y2-y1,x2-x1),px=-Math.sin(a)*w*.5,py=Math.cos(a)*w*.5,k=[[x1,y1],[x2,y2]].map(p=>[[p[0]+px,p[1]+py],[p[0]-px,p[1]-py]]).reduce((q,r)=>q.concat(r),[]);
  const c=(r,f)=>k.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${f}"/>`).join('');
  return c(w*.62+2.5,'#8a7448')+`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#8a7448" stroke-width="${w+5}"/>`+c(w*.62,'#fdf4da')+`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#fdf4da" stroke-width="${w}"/>`};
const mir=(f)=>f(1)+f(-1);
const hand=(x,y,s)=>[-8,-3,2,7].map(d=>`<path d="M${x+d*.7} ${y} L${x+d*1.5+s*2} ${y+17}" stroke="#8a7448" stroke-width="6" stroke-linecap="round"/><path d="M${x+d*.7} ${y} L${x+d*1.5+s*2} ${y+17}" stroke="#fdf4da" stroke-width="3" stroke-linecap="round"/>`).join('');
const SK={
  gambe:{n:'Gambe',hit:[-52,246,104,180],vb:'-70 236 140 200',say:`Il <b>femore</b>, nella coscia, è l'osso più lungo del corpo!`,d:mir(s=>bone(s*24,250,s*28,326,10)+bone(s*28,342,s*28,406,8)+bone(s*37,344,s*36,404,4)+`<path d="M${s*26} 416 H${s*52}" stroke="#8a7448" stroke-width="14" stroke-linecap="round"/><path d="M${s*26} 416 H${s*52}" stroke="#fdf4da" stroke-width="9" stroke-linecap="round"/>`)},
  braccia:{n:'Braccia',hit:[-100,112,200,62],vb:'-108 100 216 170',say:`Nelle <b>mani</b> e nei polsi ci sono 54 ossa: più di un quarto di tutto lo scheletro!`,d:mir(s=>bone(s*54,120,s*70,180,8)+bone(s*72,192,s*84,240,5)+bone(s*66,193,s*77,241,4)+hand(s*83,248,s))},
  colonna:{n:'Colonna vertebrale',hit:[-20,196,40,28],vb:'-60 92 120 130',say:`La <b>colonna</b> è una torre di ossicini, le vertebre: per questo puoi piegarti.`,d:Array.from({length:12},(_,i)=>`<rect x="${-8-i*.25}" y="${94+i*10.4}" width="${16+i*.5}" height="8.5" rx="3" fill="#fdf4da" stroke="#8a7448" stroke-width="2.5"/>`).join('')},
  gabbia:{n:'Gabbia toracica',hit:[-46,112,92,84],vb:'-64 96 128 100',say:`Le <b>costole</b> sono uno scudo che protegge cuore e polmoni.`,d:mir(s=>`<path d="M${s*4} 112 Q${s*30} 100 ${s*54} 112" fill="none" stroke="#8a7448" stroke-width="9" stroke-linecap="round"/><path d="M${s*4} 112 Q${s*30} 100 ${s*54} 112" fill="none" stroke="#fdf4da" stroke-width="5" stroke-linecap="round"/>`+[0,1,2,3,4].map(i=>{const w=36+i*3-(i>3?5:0),y=122+i*13,p=`M${s*4} ${y} C${s*w*1.1} ${y-10} ${s*w*1.25} ${y+18} ${s*(i>3?22:6)} ${y+(i>3?14:12)}`;return `<path d="${p}" fill="none" stroke="#8a7448" stroke-width="8.5" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#fdf4da" stroke-width="4.5" stroke-linecap="round"/>`}).join(''))+`<rect x="-6" y="112" width="12" height="60" rx="5" fill="#fdf4da" stroke="#8a7448" stroke-width="2.5"/>`},
  bacino:{n:'Bacino',hit:[-46,222,92,34],vb:'-60 206 120 60',say:`Il <b>bacino</b> collega la schiena alle gambe e ti serve anche per sederti.`,d:`<path d="M0 226 Q-20 206 -42 216 Q-46 240 -24 254 Q-16 258 -12 246 Q0 240 12 246 Q16 258 24 254 Q46 240 42 216 Q20 206 0 226Z" fill="#fdf4da" stroke="#8a7448" stroke-width="3"/><circle cx="-19" cy="238" r="5" fill="#8a7448" opacity=".5"/><circle cx="19" cy="238" r="5" fill="#8a7448" opacity=".5"/>`},
  cranio:{n:'Cranio',hit:[-42,4,84,86],vb:'-52 0 104 96',say:`Il <b>cranio</b> è un casco che protegge il cervello. Lo portiamo sempre!`,d:`<path d="M-38 44 Q-40 6 0 6 Q40 6 38 44 Q38 58 26 62 V78 Q0 90 -26 78 V62 Q-38 58 -38 44Z" fill="#fdf4da" stroke="#8a7448" stroke-width="3"/><circle cx="-15" cy="44" r="10" fill="#2b2140"/><circle cx="15" cy="44" r="10" fill="#2b2140"/><circle cx="-12" cy="41" r="3" fill="#fff"/><circle cx="18" cy="41" r="3" fill="#fff"/><path d="M0 52 l-4 8 h8z" fill="#2b2140"/><path d="M-16 70 H16 M-10 65 V76 M-3 65 V76 M4 65 V76 M11 65 V76" stroke="#8a7448" stroke-width="2.5"/>`},
};
function chSkel(st){
  const keys=Object.keys(SK),done=new Set();let sel=null;
  st.innerHTML=`<div class="two" style="gap:20px"><div class="list">${shuffle(keys).map(k=>`<button class="item" data-k="${k}"><svg viewBox="${SK[k].vb}" aria-hidden="true">${SK[k].d}</svg><span>${SK[k].n}</span></button>`).join('')}</div>
    <div class="scene" style="align-self:stretch;min-width:0;width:100%;min-height:340px;background:#e9f0fb;border-radius:20px;overflow:hidden"><svg viewBox="-160 -6 320 442" id="sk">${keys.map(k=>`<g data-g="${k}" opacity=".16" style="filter:grayscale(1)">${SK[k].d}</g>`).join('')}${keys.map(k=>{const h=SK[k].hit;return `<rect data-h="${k}" aria-label="${SK[k].n}" x="${h[0]}" y="${h[1]}" width="${h[2]}" height="${h[3]}" fill="transparent"/>`}).join('')}</svg></div></div>`;
  $$('.item',st).forEach(b=>b.onclick=()=>{sel=b.dataset.k;$$('.item',st).forEach(x=>x.classList.toggle('on',x===b));plop();say(`Hai preso: <b>${SK[sel].n}</b>. Ora tocca il punto dello scheletro dove va!`)});
  /* la colonna sta dietro alla gabbia: il suo bersaglio è la parte bassa, quello delle braccia i lati */
  const h=$('#sk');$$('[data-h]',h).forEach(r=>tap(r,e=>{if(!sel){say(`Prima scegli un pezzo a sinistra.`);return}
    let k=r.dataset.h;if(sel==='colonna'&&k==='gabbia'){const m=h.getScreenCTM(),x=e.clientX?(e.clientX-m.e)/m.a:0;if(Math.abs(x)<18)k='colonna'}
    if(k!==sel){no();say(`Mmm, lì non si incastra. Prova da un'altra parte!`);return}
    const g=$(`[data-g="${k}"]`,h),b=$(`.item[data-k="${k}"]`,st);g.setAttribute('opacity','1');g.style.filter='';g.classList.add('popin');r.remove();b.classList.remove('on');b.classList.add('done');b.disabled=true;done.add(k);sel=null;ok();
    say(SK[k].say+(done.size===keys.length?' <b>Scheletro completo!</b>':''));if(done.size===keys.length)confetti()}));
}
function chFract(st){
  const HOLE=[[5,0],[6,0],[6,1],[7,1],[7,2],[6,2],[8,2],[7,3],[8,3],[7,0],[8,1],[6,3]],B=40;let s='';
  const inb=(c,r)=>!((c===2||c===13)&&(r===0||r===3));
  const blk=(c,r,f,st2)=>`<rect x="${c*B}" y="${100+r*B}" width="${B}" height="${B}" fill="${f}" stroke="${st2}" stroke-width="3"/>`;
  const hole=(c,r)=>HOLE.some(h=>h[0]===c&&h[1]===r);
  for(let c=1;c<15;c++)for(let r=0;r<4;r++){if(!inb(c,r)||hole(c,r))continue;s+=blk(c,r,(c*3+r*5)%4?'#fdf4da':'#efe2ba','#c9b683')}
  s+=[[0,0],[0,1],[0,2],[0,3],[1,-1],[1,4],[15,0],[15,1],[15,2],[15,3],[14,-1],[14,4]].map(p=>blk(p[0],p[1],'#fdf4da','#c9b683')).join('');
  const sv=scene(st,'#e9f0fb',`<g transform="translate(80 0)"><g>${s}</g><g id="ho"></g></g><g id="cb">${at('cubo',0,0,.85)}</g>`,`<p class="msg" id="cnt"></p><button class="btn primary" id="wk" hidden>Passano 6 settimane</button>`);
  place($('#cb'),400,365);let n=0;const cnt=()=>{$('#cnt').innerHTML=`Blocchi: <b>${n}</b> su ${HOLE.length}`};cnt();const cells=[];
  const put=(g,c,r)=>{if(g.dataset.x)return;g.dataset.x=1;n++;tone(260+n*30,.08,'square',.06);g.innerHTML=`<g class="popin">${blk(c,r,'#ffb9a8','#d9836d')}</g>`;place($('#cb'),80+c*B+20,365);cnt();
    if(n===5)say(`Questo è il <b>callo osseo</b>: un tappo ancora morbido che unisce i due pezzi. Continua!`);
    if(n===HOLE.length){ok();$('#wk').hidden=false;say(`Buco chiuso! Ma è ancora morbido: ecco perché serve il <b>gesso</b>, per stare fermi. Fai passare il tempo!`)}};
  HOLE.forEach(([c,r])=>{const g=svgEl('g',{'aria-label':'blocco mancante'},$('#ho'));g.innerHTML=`<rect x="${c*B+2}" y="${102+r*B}" width="${B-4}" height="${B-4}" fill="#fff" stroke="#ffb300" stroke-width="3" stroke-dasharray="7 5"/>`;g.dataset.c=c+','+r;cells.push(g);tap(g,()=>put(g,c,r))});
  /* si può anche passare il dito sopra i buchi */
  sv.style.touchAction='none';sv.onpointermove=e=>{if(e.pointerType==='mouse'&&!e.buttons)return;const el=document.elementFromPoint(e.clientX,e.clientY),g=el&&el.closest?el.closest('[data-c]'):null;if(g)put(g,...g.dataset.c.split(',').map(Number))};
  $('#wk').onclick=()=>{$('#wk').hidden=true;cells.forEach((g,i)=>later(()=>{const [c,r]=g.dataset.c.split(',').map(Number);g.innerHTML=`<g class="popin">${blk(c,r,(c*3+r*5)%4?'#fdf4da':'#efe2ba','#c9b683')}</g>`;tone(500+i*40,.08)},i*110));
    later(()=>{say(`Osso riparato, forte come prima! Le ossa sono <b>vive</b>: si rinnovano per tutta la vita.`);card('cubo',2600)},1500)};
}
function chMuscle(st){
  const sv=scene(st,'#fff0ed',`<path d="M-400 170 H170 V330 H-400Z" fill="#ffe0cf"/><path id="tri" fill="#f08a8a" stroke="#8d1528" stroke-width="4"/><g id="fa"><g transform="translate(0 0)">${bone(10,0,215,0,15)}</g><path d="M205 -22 q44 -8 52 14 q2 26 -22 30 q-34 4 -40 -14z" fill="#f0b48c" stroke="#a5663f" stroke-width="4"/><g stroke="#2b2140" stroke-width="3"><rect x="224" y="-62" width="14" height="124" fill="#8d93a8"/><rect x="206" y="-84" width="50" height="26" rx="6" fill="#33507d"/><rect x="206" y="58" width="50" height="26" rx="6" fill="#33507d"/></g></g>
    <g>${bone(140,250,410,250,19)}</g><path id="bi" fill="#e2454f" stroke="#8d1528" stroke-width="4"/><circle cx="420" cy="250" r="14" fill="#c9d6e6" stroke="#5f7391" stroke-width="4"/>
    <text id="tb" class="lbl"></text><text id="tt" class="lbl"></text>`,`<button class="btn red" id="pi">Piega il braccio</button><button class="btn" id="ste">Stendi il braccio</button>`);
  sv.setAttribute('viewBox','0 -34 800 440');let k=0,busy=false;const draw=()=>{const a=-105*k;$('#fa').setAttribute('transform',`translate(420 250) rotate(${a})`);const h=22+44*k,x2=410-30*k;$('#bi').setAttribute('d',`M150 236 Q${(150+x2)/2} ${232-h*2} ${x2+30} 238 Q${(150+x2)/2} ${226-h*.3} 150 236Z`);
    const g=56-34*k;$('#tri').setAttribute('d',`M150 264 Q275 ${268+g*2} 432 262 Q275 ${270+g*.2} 150 264Z`);const b=$('#tb'),t=$('#tt');b.setAttribute('x',240);b.setAttribute('y',206-h);b.textContent='Bicipite: '+(k>.5?'si accorcia':'riposa');t.setAttribute('x',262);t.setAttribute('y',306+g);t.textContent='Tricipite: '+(k>.5?'riposa':'si accorcia')};draw();
  let c=0;const mv=(to,txt)=>{if(busy||k===to)return;busy=true;tone(to?220:330,.5,'sine',.2,to?330:220);const f=k;tween(900,t=>{k=f+(to-f)*t;draw()},()=>{k=to;draw();busy=false;c++;say(c===4?`I muscoli sanno solo <b>tirare</b>, mai spingere: per questo lavorano in coppia. Ne hai più di <b>600</b>!`:txt)})};
  $('#pi').onclick=()=>mv(1,`Il <b>bicipite</b> si accorcia, diventa cicciotto e tira su il braccio. Prova anche tu e tocca il muscolo!`);
  $('#ste').onclick=()=>mv(0,`Ora tocca al <b>tricipite</b>: si accorcia lui e il braccio si stende, mentre il bicipite riposa.`);
}

/* =========================================================
   CAPITOLO 6 · Cervello e nervi
   ========================================================= */
const BRAIN=[
  {k:'fronte',n:'Pensare',l:[222,215],c:'#8ec5ff',d:'M100 0 H322 L306 252 L100 330Z',t:`Davanti c'è il <b>lobo frontale</b>: qui pensi, scegli e fai progetti. Dietro alla fronte!`},
  {k:'mov',n:'Muovere',l:[368,130],c:'#ff9d8f',d:'M322 0 H434 L400 234 L306 252Z',t:`Questa striscia comanda i <b>muscoli</b>. La parte destra muove il lato sinistro del corpo, e viceversa!`},
  {k:'tatto',n:'Toccare',l:[490,170],c:'#ffd66b',d:'M434 0 H565 L540 220 L400 234Z',t:`Qui arrivano i messaggi della <b>pelle</b>: caldo, freddo, solletico...`},
  {k:'vista',n:'Vedere',l:[600,225],c:'#a6e39a',d:'M565 0 H740 V340 H520 L540 220Z',t:`Sorpresa: la <b>vista</b> si elabora <b>dietro</b> la testa, dalla parte opposta degli occhi!`},
  {k:'udito',n:'Ascoltare',l:[410,272],c:'#d5b3ff',d:'M100 330 L306 252 L400 234 L540 220 L520 360 H100Z',t:`Vicino all'orecchio c'è il <b>lobo temporale</b>: riconosce suoni, musica e parole.`},
];
function chBrain(st){
  const O='M170 250 C140 130 240 48 380 44 C540 38 662 110 660 222 C658 276 610 296 556 290 C500 340 380 344 318 306 C250 312 184 304 170 250Z';
  scene(st,'#efeaff',`<clipPath id="bc"><path d="${O}"/></clipPath>
    <g data-b="tronco"><path d="M430 300 Q470 340 462 436 H514 Q512 360 508 300Z" fill="#ffb562" stroke="#3b2a99" stroke-width="5"/></g>
    <g data-b="cerv"><path d="M492 316 Q540 270 610 288 Q650 316 612 352 Q560 384 510 354Z" fill="#7fe0dd" stroke="#3b2a99" stroke-width="5"/><path d="M516 322 Q560 306 618 312 M514 338 Q560 328 616 336" fill="none" stroke="#3b2a99" stroke-width="3" opacity=".5"/></g>
    <g clip-path="url(#bc)">${BRAIN.map(b=>`<g data-b="${b.k}"><path d="${b.d}" fill="${b.c}" stroke="#3b2a99" stroke-width="4"/></g>`).join('')}<g fill="none" stroke="#3b2a99" stroke-width="4" opacity=".22" stroke-linecap="round" pointer-events="none"><path d="M210 170 q30 -30 50 0 t50 -10 M250 100 q20 30 60 10 M200 250 q40 -20 70 4 M430 80 q30 30 60 0 t60 30 M440 190 q30 -24 56 0 M570 150 q20 30 50 10 M560 262 q30 -10 60 0 M300 296 q50 -30 90 0 t90 -14"/></g></g><path d="${O}" fill="none" stroke="#3b2a99" stroke-width="6"/>
    ${BRAIN.map(b=>`<text data-t="${b.k}" x="${b.l[0]}" y="${b.l[1]}" class="lbl" pointer-events="none">${b.n}</text>`).join('')}<text data-t="cerv" x="702" y="332" class="lbl">Equilibrio</text><text data-t="tronco" x="604" y="420" class="lbl">Respiro e battito</text>
    <text x="85" y="250" class="lbl" style="font-size:17px">fronte</text><path d="M120 245 h30" stroke="#2b2140" stroke-width="3"/><g id="tb2" pointer-events="none"></g>`,`<p class="msg" id="cnt"></p>`);
  const X={tronco:{t:`Il <b>tronco encefalico</b> non dorme mai: fa battere il cuore e respirare i polmoni senza che tu ci pensi.`,l:[486,370]},cerv:{t:`Il <b>cervelletto</b> ti tiene in <b>equilibrio</b>: vai in bici grazie a lui!`,l:[560,326]}};
  BRAIN.forEach(b=>X[b.k]={t:b.t,l:b.l});const seen=new Set();const cnt=()=>{$('#cnt').innerHTML=`Zone scoperte: <b>${seen.size}</b> su 7`};cnt();
  $$('[data-b]',st).forEach(g=>tap(g,()=>{const x=X[g.dataset.b];seen.add(g.dataset.b);cnt();plop();const et=$(`[data-t="${g.dataset.b}"]`);if(!/✓/.test(et.textContent))et.textContent='✓ '+et.textContent;$('#tb2').innerHTML=`<g transform="translate(${x.l[0]} ${x.l[1]-48}) scale(.5)"><g class="popin">${A.turbo()}</g></g>`;
    say(x.t+(seen.size===7?' Le hai scoperte tutte! Ora <b>Avanti</b>, in pista!':''))}));
}
function chRace(st){
  const TR=[[95,150],[190,90],[330,90],[400,150],[400,250],[470,330],[640,330],[712,300]];
  scene(st,'#efeaff',`<path d="M${TR.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#9a86f5" stroke-width="58" stroke-linejoin="round" stroke-linecap="round"/><path d="M${TR.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="16 14" stroke-linejoin="round"/>
    <g transform="translate(70 170)"><ellipse rx="48" ry="30" fill="#fff" stroke="#2b2140" stroke-width="5"/><circle r="19" fill="#4aa3e0"/><circle r="9" fill="#2b2140"/><text y="58" class="lbl">Occhio</text></g>
    <g transform="translate(400 200) scale(.95)">${PLACES.cervello.d}<text y="8" x="96" class="lbl">Cervello</text></g>
    <g transform="translate(735 290)"><path d="M-30 44 V0 Q-34 -12 -24 -12 Q-16 -12 -16 0 V-34 Q-10 -46 -2 -34 V-40 Q6 -50 12 -38 V-32 Q20 -40 26 -28 V16 Q26 44 6 50Z" fill="#f0b48c" stroke="#a5663f" stroke-width="4" stroke-linejoin="round"/><text y="78" x="-8" class="lbl">Dito</text></g>
    <g id="lt" transform="translate(460 14)"><rect width="310" height="70" rx="16" fill="#2b2140"/>${[0,1,2,3,4].map(i=>`<circle cx="${39+i*58}" cy="35" r="21" fill="#544a6e"/>`).join('')}</g><g id="car"></g>
    <text x="180" y="330" class="lbl big" id="ms"></text><text x="180" y="362" class="lbl" id="mb"></text>`,`<button class="btn primary" id="go1" style="min-width:300px;min-height:64px;touch-action:none">Accendi i semafori</button>`);
  const car=$('#car');car.innerHTML=`<g transform="scale(.72)">${A.turbo()}</g>`;const home=()=>place(car,TR[0][0]+5,TR[0][1]-50);home();
  const L=$$('#lt circle'),bt=$('#go1');let mode='idle',t0=0,tok=0,n=0;const lights=k=>L.forEach((c,i)=>c.setAttribute('fill',i<k?'#ff3b4e':'#544a6e'));
  const best=()=>{$('#mb').textContent=S.best?`Record: ${S.best} millesimi`:''};best();
  const press=()=>{
    if(mode==='idle'){mode='wait';const id=++tok;home();lights(0);$('#ms').textContent='';bt.textContent='Tocca quando si spengono!';say(`Occhio ai semafori... quando si <b>spengono tutti</b>, tocca il bottone!`);
      const step=i=>{if(id!==tok)return;if(i<=5){lights(i);tone(440,.12,'square',.05);after(()=>step(i+1),i===5?rnd(900,2800):650)}else requestAnimationFrame(()=>{if(id!==tok)return;lights(0);t0=performance.now();mode='go'})};after(()=>step(1),500);return}
    /* sotto i 100 millesimi nessuno può aver visto e reagito: è partito prima, come nell'atletica */
    if(mode==='wait'||(mode==='go'&&performance.now()-t0<100)){tok++;mode='idle';no();lights(0);bt.textContent='Riprova';say(`Falsa partenza! Il tuo cervello ha tirato a indovinare. Aspetta che si spengano <b>tutti</b>.`);return}
    if(mode==='go'){const ms=Math.max(1,Math.round(performance.now()-t0));mode='run';n++;$('#ms').textContent=ms+' millesimi';const rec=!S.best||ms<S.best;if(rec){S.best=ms;save()}best();tone(120,.8,'sawtooth',.08,600);bt.disabled=true;
      tween(1100,t=>{const p=along(TR,t);place(car,p[0],p[1]-14)},()=>{mode='idle';bt.disabled=false;bt.textContent='Un altro giro';ok();
        say((rec&&n>1?'<b>Nuovo record!</b> ':'')+(ms<300?'Riflessi da campione! ':'Arrivato! ')+(n===1?`In un attimo il messaggio è andato dall'<b>occhio</b> al <b>cervello</b> e poi al <b>dito</b>.`:n===2?`Ancora un giro e vinci la mia carta!`:`Più ti alleni e più il cervello diventa bravo: succede anche con le tabelline!`));if(n>=3)card('turbo',2600)})}};
  bt.onpointerdown=e=>{e.preventDefault();audioCtx();press()};bt.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();press()}};
  /* lettori di schermo: mandano solo il click, senza puntatore */
  bt.onclick=e=>{if(e.detail===0)press()};
}

/* =========================================================
   CAPITOLO 7 · Difese
   ========================================================= */
function chWound(st){
  scene(st,'#ffe3d4',`<rect x="-400" y="150" width="1600" height="300" fill="#ff9d95"/><rect x="-400" y="180" width="1600" height="230" fill="#ffd0ca"/><path d="M0 150 H290 L316 180 H0Z M800 150 H510 L484 180 H800Z" fill="#f0b48c"/><path d="M290 146 L322 186 H478 L510 146Z" fill="#ffe3d4"/><rect x="-400" y="-300" width="1600" height="450" fill="#dff1ff"/><path d="M-400 96 H270 L300 184 H-400Z M1200 96 H530 L500 184 H1200Z" fill="#f0b48c" stroke="#a5663f" stroke-width="4"/>
    <text x="130" y="140" class="lbl">Pelle</text><text x="690" y="386" class="lbl">Vaso sanguigno</text><g id="fl"></g><g id="ho"></g><g id="ba"></g>${at('piastrina',110,300,1)}<g id="mk"></g>`,`<p class="msg" id="cnt">Ferita aperta!</p>`);
  const spots=[[330,168],[378,168],[426,168],[472,168],[342,126],[396,126],[450,126]];let n=0,closed=false;
  const leak=()=>{const f=$('#fl');if(!f)return;const e=svgEl('g',{},f);e.innerHTML=`<ellipse rx="16" ry="12" fill="#e2454f" stroke="#8d1528" stroke-width="3"/>`;const out=!closed&&Math.random()<.65-n*.07,y=rnd(230,370);
    tween(2600,t=>{const p=out?along([[200,y],[400,240],[400,130],[400,-30]],t):[180+t*660,y];place(e,p[0],p[1])},()=>e.remove(),t=>t);after(leak,closed?700:380)};leak();
  spots.forEach((p,i)=>{const g=svgEl('g',{'aria-label':'buco'},$('#ho'));g.innerHTML=`<circle r="25" fill="#fff" fill-opacity=".8" stroke="#ffb300" stroke-width="4" stroke-dasharray="8 6"/>`;place(g,p[0],p[1]);
    tap(g,()=>{if(g.dataset.x)return;g.dataset.x=1;n++;tone(300+n*60,.12);g.innerHTML=`<g transform="scale(.62)">${A.piastrina()}</g>`;tween(450,t=>place(g,150+(p[0]-150)*t,300+(p[1]-300)*t),()=>{$('#cnt').innerHTML=`Piastrine al lavoro: <b>${n}</b> su 7`;if(n===7&&!closed)shut()})})});
  const shut=()=>{closed=true;ok();svgEl('path',{d:'M296 98 Q400 74 504 98 L486 190 H314Z',fill:'#a5503c','fill-opacity':'.45',stroke:'#7a2f1f','stroke-width':5,'stroke-dasharray':'3 5'},$('#ho'));
    say(`Ciurma, abbiamo tappato il buco! Fuori si forma la <b>crosta</b>: non grattarla, sotto sta nascendo pelle nuova.`);card('piastrina',2600);
    /* i batteri entrano solo dopo che la carta è stata raccolta */
    const wait=()=>{if($('.reveal',stage)||pack.length)after(wait,500);else bact()};after(wait,2700)};
  let ate=0;const bact=()=>{$('#cnt').innerHTML=`Batteri mangiati: <b>0</b> su 3`;say(`Tre <b>batteri</b> erano entrati dal taglio! Toccali: ci pensa <b>Maki</b>, che fa parte dei <b>macrofagi</b>, le cellule mangione.`,'maki');
    const m=$('#mk');m.innerHTML=at('maki',0,0,.95);place(m,400,310);let busy=false;
    [[250,240],[560,250],[640,330]].forEach(p=>{const g=svgEl('g',{'aria-label':'batterio'},$('#ba'));g.innerHTML=`<g class="jig"><g transform="scale(.75)">${A.slaim()}</g></g>`;place(g,p[0],p[1]);
      tap(g,()=>{if(busy||g.dataset.x)return;busy=true;g.dataset.x=1;const a=m._p||[400,310];tween(600,t=>place(m,a[0]+(p[0]-a[0])*t,a[1]+(p[1]-a[1])*t),()=>{m._p=p;g.remove();tone(200,.15,'square',.08,90);busy=false;ate++;$('#cnt').innerHTML=`Batteri mangiati: <b>${ate}</b> su 3`;
        if(ate===3)say(`Burp! Finiti. Se ti fai male, però, lava <b>subito</b> la ferita con l'acqua e chiama un adulto: così a Maki resta meno lavoro.`)})})})};
}
function chConcert(st){
  const sh=['tri','cer','qua'],nome={tri:'triangolo',cer:'cerchio',qua:'quadrato'};
  scene(st,'#2b2140',`<path d="M120 -10 L20 440 H330Z" fill="#ff8cc0" opacity=".18"/><path d="M420 -10 L240 440 H600Z" fill="#4fdbe0" opacity=".14"/><path d="M700 -10 L520 440 H800Z" fill="#ffd23f" opacity=".13"/><path d="M-400 380 H1200 V700 H-400Z" fill="#5a3a8a"/><path d="M-400 380 H1200" stroke="#ff8cc0" stroke-width="6"/>${Array.from({length:32},(_,i)=>`<circle cx="${-375+i*50}" cy="408" r="8" fill="${['#ffd23f','#4fdbe0','#ff8cc0'][i%3]}"/>`).join('')}
    ${at('titi',62,300,.95)}${at('maki',222,300,.95)}<g id="bb3">${at('bibi',142,312,1.15)}</g><g id="vv"></g><g id="yy"></g><text x="560" y="60" class="lbl big w" id="hd"></text>`,
    `<p style="margin-right:4px">Quale anticorpo si aggancia?</p>${sh.map(s=>`<button class="btn abtn" data-s="${s}" aria-label="Anticorpo ${nome[s]}"><svg viewBox="-34 -34 68 68">${antibody(s)}</svg></button>`).join('')}`);
  const vv=$('#vv'),yy=$('#yy'),NOTE=[523,587,659,784,880,1047,1175,1319];let list=[],hits=0,busy=false;const TOT=7;
  const add=(s,x)=>{const g=svgEl('g',{},vv);g.innerHTML=`<g transform="scale(1.1)">${A.glitch(s)}</g>`;place(g,x,230);list.push({s,g,x})};
  const kinds=shuffle([...sh,...sh,sh[Math.floor(Math.random()*3)]]);kinds.forEach((s,i)=>add(s,470+i*170));
  const hd=()=>{$('#hd').textContent=hits<TOT?`Virus fermati: ${hits} su ${TOT}`:''};hd();
  const shot=(s,done)=>{const y=svgEl('g',{},yy),tx=list[0].x-62;y.innerHTML=`<g transform="rotate(90)">${antibody(s,.8)}</g>`;tween(380,t=>place(y,190+(tx-190)*t,240-60*Math.sin(t*Math.PI)),()=>done(y))};
  const kill=y=>{const v=list.shift();v.g.innerHTML=`<g transform="scale(1.1)">${A.glitch(v.s,true)}</g>`;tone(NOTE[hits%8],.3,'triangle',.25);tone(NOTE[hits%8]/2,.3,'sine',.2);
    tween(550,t=>{place(v.g,v.x,230+t*260,` rotate(${t*90})`);y.setAttribute('opacity',1-t);list.forEach(o=>place(o.g,o.x-170*t,230))},()=>{v.g.remove();y.remove();list.forEach(o=>o.x-=170);hits++;hd();busy=false;
      if(hits===TOT){busy=true;$$('.abtn',st).forEach(b=>b.disabled=true);ok();say(`Che concerto! Ora le <b>Linfostar</b> si ricordano di Glitch. Vediamo se ci riprova...`,'bibi');
        $('#bar').innerHTML=`<button class="btn primary" id="rip">Glitch ci riprova</button>`;$('#rip').onclick=memo}})};
  $$('.abtn',st).forEach(b=>b.onclick=()=>{if(busy||!list.length)return;busy=true;const s=b.dataset.s;shot(s,y=>{if(s===list[0].s){kill(y);if(hits===0)say(`Agganciato! Il virus con l'anticorpo addosso non può più entrare nelle cellule.`)}
    else{no();const v=list[0];tween(420,t=>place(y,v.x-62-120*t,240+160*t,` rotate(${-200*t})`),()=>{y.remove();busy=false});say(`Non si incastra! Guarda la forma sulle <b>punte</b> del virus: ${nome[v.s]}. Funziona come una chiave nella serratura.`)}})});
  const memo=()=>{$('#bar').innerHTML=`<p class="msg">Memoria accesa: anticorpi già pronti!</p>`;$('#hd').textContent='';hits=0;[...sh,...sh].forEach((s,i)=>add(s,470+i*90));
    const next=()=>{if(!list.length){fanfare();confetti();$('#hd').textContent='Vittoria!';say(`Battuto in un lampo! Questa <b>memoria</b> ti protegge. I <b>vaccini</b> fanno proprio così: mostrano il cattivo alla squadra <b>prima</b> che arrivi davvero.`,'bibi');card('trio',4500);card('glitch');$('#bar').innerHTML='<button class="btn primary" id="bis">Rifai il concerto</button>';$('#bis').onclick=()=>go(S.ch,S.step);return}
      const s=list[0].s;shot(s,y=>{const v=list.shift();v.g.innerHTML=`<g transform="scale(1.1)">${A.glitch(v.s,true)}</g>`;tone(NOTE[hits++%8],.2);tween(260,t=>{place(v.g,v.x,230+t*260);y.setAttribute('opacity',1-t);list.forEach(o=>place(o.g,o.x-90*t,230))},()=>{v.g.remove();y.remove();list.forEach(o=>o.x-=90);next()})})};later(next,700)};
}

/* =========================================================
   CAPITOLO 8 · Quiz
   ========================================================= */
/* w: chi fa la domanda; la risposta giusta è sempre la prima, poi si rimescolano */
const QUIZ=[
  {w:'gelli',q:'Di cosa è fatto tutto il corpo?',o:['Di cellule','Di sabbia','Di plastica']},
  {w:'gelli',q:'Dove stanno le istruzioni della cellula?',o:['Nel nucleo','Nelle scarpe','Nei mitocondri']},
  {w:'gelli',q:'A cosa servono i mitocondri?',o:["A dare energia, come batterie",'A vedere al buio','A fare la cacca']},
  {w:'globix',q:'Cosa porta Globix nello zaino?',o:["L'ossigeno",'I compiti','I virus']},
  {w:'globix',q:'Cosa fa il cuore?',o:['Pompa il sangue in tutto il corpo','Digerisce il cibo','Inventa i sogni']},
  {w:'globix',q:'Quanti battiti fa il cuore in un giorno?',o:['Circa 100 mila','Circa 100','Uno solo']},
  {w:'globix',q:'Dove si carica di ossigeno il sangue?',o:['Nei polmoni','Nello stomaco','Nei piedi']},
  {w:'globix',q:'Quando corri, il cuore...',o:['Batte più veloce','Si ferma','Batte più piano']},
  {w:'soffio',q:'Come si chiamano i palloncini dentro i polmoni?',o:['Alveoli','Ravioli','Villi']},
  {w:'soffio',q:'Quale gas butti fuori quando espiri?',o:["Anidride carbonica in più",'Gas del fornello','Solo profumo']},
  {w:'soffio',q:'Quale muscolo si abbassa quando inspiri?',o:['Il diaframma','Il bicipite','La lingua']},
  {w:'gnammo',q:'Cosa fa lo stomaco?',o:['Mescola il cibo con un succo acido','Pompa il sangue','Conserva i ricordi']},
  {w:'gnammo',q:'Dove il corpo assorbe quasi tutti i nutrienti?',o:["Nell'intestino tenue",'In bocca','Nelle orecchie']},
  {w:'gnammo',q:"Cosa recupera l'intestino crasso?",o:["L'acqua","L'aria",'Il gelato']},
  {w:'gnammo',q:'Quale cibo ha tanto calcio per le ossa?',o:['Lo yogurt','Le caramelle','Le patatine']},
  {w:'cubo',q:"Qual è l'osso più lungo del corpo?",o:['Il femore','Il cranio','Una costola']},
  {w:'cubo',q:'Quante ossa ha un adulto?',o:['206','20','2 milioni']},
  {w:'cubo',q:'Cosa protegge la gabbia toracica?',o:['Il cuore e i polmoni','Il cervello','Le ginocchia']},
  {w:'cubo',q:'Se un osso si rompe, il corpo...',o:['Lo ripara costruendo osso nuovo','Lo butta via','Lo incolla con la saliva']},
  {w:'cubo',q:'Come lavorano i muscoli?',o:['Si accorciano e tirano','Spingono come molle','Soffiano aria']},
  {w:'turbo',q:'Chi porta i messaggi dal cervello ai muscoli?',o:['I nervi','I capelli','Le vene']},
  {w:'turbo',q:"Quale parte ti aiuta a stare in equilibrio in bici?",o:['Il cervelletto','Lo stomaco','Il gomito']},
  {w:'turbo',q:'In quale parte del cervello si elabora la vista?',o:['Dietro','Davanti','In nessuna: fanno tutto gli occhi']},
  {w:'piastrina',q:'Chi tappa le ferite?',o:['Le piastrine','I globuli rossi','I neuroni']},
  {w:'piastrina',q:'Cosa bisogna fare con la crosta?',o:['Lasciarla stare','Grattarla via','Colorarla']},
  {w:'bibi',q:'Cosa fanno gli anticorpi?',o:['Si agganciano ai virus e li bloccano','Portano la pizza','Fanno crescere i capelli']},
  {w:'maki',q:'Cosa fa Maki con i batteri cattivi?',o:['Se li mangia','Ci gioca a carte','Li porta a scuola']},
  {w:'titi',q:'A cosa serve un vaccino?',o:['A insegnare alle difese a riconoscere un nemico','A diventare più alti','A colorare il sangue']},
  {w:'smalto',q:'Quali denti tagliano il boccone?',o:['Gli incisivi','I molari','Le gengive']},
  {w:'smalto',q:'Quanti sono i denti da latte?',o:['20','32','8']},
  {w:'smalto',q:'Cosa provoca la carie?',o:["L'acido dei batteri che mangiano zucchero","L'acqua fredda",'Ridere troppo']},
  {w:'axo',q:'Con quale senso riconosci un profumo?',o:["L'olfatto","L'udito",'La vista']},
  {w:'axo',q:"Dove si trova l'osso più piccolo del corpo?",o:["Nell'orecchio",'Nel naso','Nel mignolo del piede']},
  {w:'axo',q:'Cosa fa la pupilla quando è buio?',o:['Si allarga','Si chiude','Cambia posto']},
  {w:'ronfo',q:'Cosa fa il cervello mentre dormi?',o:['Riordina i ricordi','Si spegne','Fa i compiti di domani']},
  {w:'ronfo',q:'Quante ore di sonno servono a 8 anni?',o:['Dalle 9 alle 12','4 o 5','Almeno 20']},
  {w:'ronfo',q:'Cosa aiuta ad addormentarsi?',o:['Una stanza buia e silenziosa','Un videogioco a letto','Una bibita alla cola']},
];
const QN=10;
function chQuiz(st){
  const QS=shuffle(QUIZ).slice(0,QN).map(Q=>{const ord=shuffle([0,1,2]);return {q:Q.q,w:Q.w,o:ord.map(i=>Q.o[i]),a:ord.indexOf(0)}});
  let qi=0,miss=false;const got=[];
  const stars=()=>`<div class="qstars" role="img" aria-label="${got.filter(Boolean).length} stelle">${QS.map((_,i)=>starSVG(got[i])).join('')}</div>`;
  const show=()=>{const Q=QS[qi];miss=false;let locked=false;
    st.innerHTML=`<div class="quiz">${stars()}<div class="qwho">${pic(Q.w)}</div><div class="qtext">${Q.q}</div><div class="qopts">${Q.o.map((o,i)=>`<button class="qopt" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`;
    say(`Domanda ${qi+1} di ${QN}: ${Q.q}`,Q.w);
    $$('.qopt',st).forEach(b=>b.onclick=()=>{if(locked||b.classList.contains('wrong'))return;
      if(+b.dataset.i===Q.a){locked=true;b.classList.add('right');got[qi]=!miss;$('.qstars',st).outerHTML=stars();ok();say(miss?`Giusto! Alla fine hai trovato la risposta: conta quello.`:`Esatto${nm()}! Una stella.`);if(!miss)confetti();later(()=>{qi++;qi<QN?show():end()},1500)}
      else{miss=true;b.classList.add('wrong');no();say(`Quasi! Prova un'altra risposta.`)}})};
  const end=()=>{const n=got.filter(Boolean).length;
    st.innerHTML=`<div class="quiz"><div class="diploma">${stars()}<h2>Diploma del Super Corpo</h2>${S.name?`<p class="name">${esc(S.name)}</p>`:''}<p>ha conquistato <b>${n} stelle su ${QN}</b> e ora fa parte della squadra!</p><div class="crew">${CREW.map(k=>`<span>${pic(k)}</span>`).join('')}</div><button class="btn primary" id="redo">Rifai il quiz (domande nuove)</button></div></div>`;
    $('#redo').onclick=()=>go(S.ch,S.step);confetti();say(`Complimenti${nm()}! Ora sai che squadra lavora dentro di te, giorno e notte.`,'globix');card('squadra',2500)};
  show();
}

/* =========================================================
   CAPITOLO 9 · Album
   ========================================================= */
const WHERE={smalto:'Denti',axo:'Sensi',ronfo:'Sonno',gelli:'Cellule',globix:'Cuore',soffio:'Respiro',gnammo:'Cibo',cubo:'Ossa',turbo:'Cervello',piastrina:'Difese',trio:'Difese',glitch:'Difese',squadra:'Quiz'};
function chAlbum(st){
  const have=CARDS.filter(c=>S.cards[c.id]);
  st.innerHTML=`<div class="album"><div class="grid">${CARDS.map(c=>{const on=S.cards[c.id];return `<button class="mini ${on?'':'off'}" data-id="${c.id}" aria-pressed="false" style="--c:${c.c};--b:${c.b}">${pic(c.id).replace(NAMES[c.id],on?NAMES[c.id]:'carta segreta')}${on?NAMES[c.id].replace('Capitan ',''):'???'}</button>`}).join('')}</div><div id="det"></div></div>`;
  const show=id=>{$$('.mini',st).forEach(m=>m.setAttribute('aria-pressed',m.dataset.id===id?'true':'false'));$('#det').innerHTML=bigCard(CARDS.find(c=>c.id===id))};
  $$('.mini',st).forEach(m=>m.onclick=()=>{const id=m.dataset.id;plop();if(S.cards[id]){show(id);say(CARDS.find(c=>c.id===id).rec)}else{const sp=SPECIAL.find(c=>c.id===id);say(sp?`Carta <b>speciale</b>! La vinci con ${sp.n===1?'la prima <b>sfida del giorno</b>':`<b>${sp.n} sfide del giorno</b>`}. Finora ne hai fatte ${S.day.n}.`:`Questa carta è ancora segreta! La trovi nel capitolo <b>${WHERE[id]}</b>.`)}});
  if(have.length)show(have[have.length-1].id);
  say(have.length===CARDS.length?`Collezione completa${nm()}! Hai tutte le <b>${CARDS.length} carte</b>. La squadra è fiera di te!`:have.length?`Hai <b>${have.length} cart${have.length>1?'e':'a'} su ${CARDS.length}</b>. Tocca una carta per leggerla, oppure un'ombra per sapere dove trovarla.`:`Qui finiranno le carte che vinci. Tocca un'<b>ombra</b> per sapere dove si nasconde!`,'globix');
}

/* =========================================================
   Capitoli e navigazione
   ========================================================= */
const CH=[
  {title:'Ciao!',who:'globix',steps:[{say:`Ehi! Sono <b>Globix</b> e vivo nel sangue. Dentro il tuo corpo lavora una <b>squadra segreta</b>: vuoi conoscerla? Come ti chiami?`,render:chHello}]},
  {title:'Cellule',who:'gelli',cards:['gelli'],steps:[{render:chZoom},{say:`Sono una cellula <b>staminale</b>: posso ancora diventare tante cose diverse. <b>Scegli</b> la mia evoluzione!`,render:chEvolve}]},
  {title:'Cuore',who:'globix',cards:['globix'],steps:[{say:`Il <b>cuore</b> è la pompa che ci fa correre nei tubi del sangue. <b>Tocca il cuore</b> per farlo battere, oppure scegli cosa stai facendo!`,render:chHeart},{say:`Si parte con le consegne! Tocca i <b>polmoni</b> per riempirmi lo zaino di ossigeno.`,render:chDeliver}]},
  {title:'Respiro',who:'soffio',cards:['soffio'],steps:[{say:`Io sono <b>Soffio</b>, ninja dell'aria. <b>Tieni premuto</b> il bottone per farmi entrare e lascialo per farmi uscire.`,render:chBreath},{say:`Siamo dentro un <b>alveolo</b>, un palloncino minuscolo. <b>Tocca le bolle</b>: ossigeno nel sangue, anidride carbonica fuori!`,render:chAlveo}]},
  {title:'Denti',who:'smalto',cards:['smalto'],steps:[{say:`Bip! Sono <b>Smalto</b>. Ogni dente ha il suo mestiere: <b>tocca</b> quelli che vuoi conoscere.`,render:chTeeth},{say:`Allarme placca! <b>Strofina</b> lo spazzolino sulle macchie finché i denti brillano.`,render:chBrush}]},
  {title:'Cibo',who:'gnammo',cards:['gnammo'],steps:[{render:chGut},{say:`Ogni cibo aiuta qualcuno della squadra. <b>Tocca un cibo</b> e scopri chi ti ringrazia!`,render:chFood}]},
  {title:'Ossa',who:'cubo',cards:['cubo'],steps:[{say:`Mi serve una mano a montare lo <b>scheletro</b>! Scegli un pezzo e poi tocca il punto dove va.`,render:chSkel},{say:`Crac! Un osso rotto. Niente panico: <b>tocca gli spazi vuoti</b> e lo ripariamo blocco dopo blocco.`,render:chFract},{say:`Le ossa da sole non si muovono: servono i <b>muscoli</b>. Premi <b>Piega il braccio</b>!`,render:chMuscle}]},
  {title:'Cervello',who:'turbo',cards:['turbo'],steps:[{say:`Benvenuti alla centrale di comando: il <b>cervello</b>! Ogni zona ha un lavoro. <b>Toccale</b> tutte e 7.`,render:chBrain},{say:`Gara di <b>riflessi</b>! Quando i semafori si spengono, tocca più in fretta che puoi. Fai 3 giri per vincere la carta.`,render:chRace}]},
  {title:'Sensi',who:'axo',cards:['axo'],steps:[{say:`Il cervello sta al buio dentro la testa: come fa a sapere cosa succede fuori? Con i <b>5 sensi</b>! <b>Tocca</b> la parte giusta del corpo.`,render:chSenses},{render:chIllusion}]},
  {title:'Sonno',who:'ronfo',cards:['ronfo'],steps:[{say:`Yaaawn... Mentre dormi la squadra lavora ancora! <b>Tocca le stelle</b> e scopri chi fa il turno di notte.`,render:chNight},{say:`Aiutami a prendere sonno! Questa cosa <b>fa dormire bene</b> oppure <b>tiene svegli</b>?`,render:chBedtime}]},
  {title:'Difese',who:'piastrina',cards:['piastrina','trio','glitch'],steps:[{say:`Allarme, un taglio! Il sangue scappa. <b>Tocca i buchi</b> e mando la mia ciurma di <b>piastrine</b> a tapparli!`,render:chWound},{who:'bibi',say:`Arriva <b>Glitch</b>, il virus! Io sono <b>Bibi</b>: scegli l'<b>anticorpo</b> con la stessa forma delle sue punte. Musica!`,render:chConcert}]},
  {title:'Quiz',who:'globix',cards:['squadra'],steps:[{render:chQuiz}]},
  {title:'Sfida del giorno',who:'globix',top:'daily',steps:[{render:chDaily}]},
  {title:'Carte',who:'globix',top:'album',steps:[{render:chAlbum}]},
];
function renderNav(){
  const n=CARDS.filter(c=>S.cards[c.id]).length;
  $('#extra').innerHTML=CH.map((c,i)=>c.top?`<button class="iconbtn go" data-i="${i}" ${i===S.ch?'aria-current="step"':''}>${c.title}${c.top==='album'?` ${n}/${CARDS.length}`:S.day.last===today()?' ✓':'<i class="new"></i>'}</button>`:'').join('');
  $$('#extra .go').forEach(b=>b.onclick=()=>go(+b.dataset.i,0));
  $('#chapters').innerHTML=CH.map((c,i)=>c.top?'':`<button class="chap" data-i="${i}" ${i===S.ch?'aria-current="step"':''}>${c.cards?`<span class="dot ${c.cards.every(k=>S.cards[k])?'on':''}"></span>`:''}${c.title}</button>`).join('');
  $$('#chapters .chap').forEach(b=>b.onclick=()=>go(+b.dataset.i,0));
  const last=S.ch===CH.length-1,end=S.step===CH[S.ch].steps.length-1;
  $('#prev').disabled=S.ch===0&&S.step===0;$('#next').disabled=last;
  $('#next').textContent=last?'Fine':end?`Avanti: ${CH[S.ch+1].title}`:'Avanti';
}
function go(ch,step=0){
  RUN++;stopSpeak();pack=[];
  ch=Math.max(0,Math.min(CH.length-1,ch|0));step=Math.max(0,Math.min(CH[ch].steps.length-1,step|0));
  S.ch=ch;S.step=step;save();renderNav();
  const sp=CH[ch].steps[step];stage.innerHTML='';lastWho='';mascotEl.innerHTML=pic(sp.who||CH[ch].who);lastWho=sp.who||CH[ch].who;
  try{if(sp.say)say(sp.say);sp.render(stage)}
  catch(err){console.error(err);stage.innerHTML=`<p class="placeholder">Ops, qualcosa si è inceppato. Prova il capitolo successivo!</p>`}
}
$('#next').onclick=()=>{const c=CH[S.ch];if(S.step<c.steps.length-1)go(S.ch,S.step+1);else if(S.ch<CH.length-1)go(S.ch+1,0)};
$('#prev').onclick=()=>{if(S.step>0)go(S.ch,S.step-1);else if(S.ch>0)go(S.ch-1,CH[S.ch-1].steps.length-1)};

/* avvio */
$('#brand').innerHTML=`${pic('globix')}<h1>Super Corpo</h1>`;
$('#resetBtn').onclick=()=>{if($('.confirm-box',stage))return;const c=document.createElement('div');c.className='reveal';
  c.innerHTML=`<div class="confirm-box" role="dialog" aria-label="Ricominciare da capo?"><h2>Ricominciare da capo?</h2><p>Si cancellano il nome, il record, le sfide completate e tutte le carte vinte.</p>
    <div class="row"><button class="btn" id="rNo">No, continua</button><button class="btn primary" id="rYes">Sì, ricomincia</button></div></div>`;
  stage.appendChild(c);$('#rNo').onclick=()=>c.remove();$('#rYes').onclick=()=>{Object.assign(S,{name:'',ch:0,step:0,cards:{},seen:{},best:0,day:{last:0,n:0}});save();go(0,0)}};
if(ridotto){const b=$('#animBtn');b.hidden=false;b.textContent='Animazioni '+(reduce?'no':'sì');b.setAttribute('aria-pressed',reduce?'false':'true');b.onclick=()=>{S.anim=reduce;save();location.reload()}}
go(S.ch,S.step);
if(canSpeak)try{
  const vb=$('#voiceBtn'),ls=$('#listen');vb.hidden=false;ls.hidden=false;ls.innerHTML=SPEAKER;
  const upd=()=>{vb.innerHTML=`${SPEAKER}<span>Voce ${S.voice?'sì':'no'}</span>`;vb.setAttribute('aria-pressed',S.voice?'true':'false')};
  vb.onclick=()=>{S.voice=!S.voice;save();upd();if(S.voice)speak(lastSay);else stopSpeak()};ls.onclick=()=>speak(lastSay);upd();
  const sel=document.createElement('select');sel.className='iconbtn';sel.setAttribute('aria-label','Scegli la voce');sel.hidden=true;vb.after(sel);
  const fill=()=>{const vs=itVoices();if(!vs.length){sel.hidden=true;return}const cur=pickVoice();
    sel.innerHTML=vs.map(v=>`<option value="${esc(v.name)}" ${cur&&v.name===cur.name?'selected':''}>${esc(v.name.replace(/\s*\(.*\)$/,''))}${voiceScore(v)>=20?' ★':''}</option>`).join('');sel.hidden=false};
  sel.onchange=()=>{S.voiceName=sel.value;save();speak(lastSay)};
  try{speechSynthesis.getVoices();speechSynthesis.addEventListener('voiceschanged',fill)}catch(e){}
  fill();setTimeout(fill,800);
}catch(e){}
