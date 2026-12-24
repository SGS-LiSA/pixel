
/* --- minigiochi arrivati con la versione 3 --- */
/* Ripeti la melodia: come Simon, da 2 a 5 note */
function gSimon(el,r,done){
  const P=[['bibi',523,'#ff8cc0'],['titi',659,'#4fdbe0'],['maki',784,'#ff9d3f'],['axo',392,'#b3a5ff']],seq=[Math.floor(r()*4)];while(seq.length<5)seq.push((seq[seq.length-1]+1+Math.floor(r()*3))%4);/* mai due note uguali di fila */let len=2,pos=0,play=true;
  el.innerHTML=`<div class="simon">${P.map((p,i)=>`<button data-i="${i}" style="--k:${p[2]}">${pic(p[0])}<span>${NAMES[p[0]]}</span></button>`).join('')}</div><p class="msg" id="sm" style="text-align:center;margin-top:16px"></p>`;
  const B=$$('.simon button',el),lit=i=>{B[i].classList.add('lit');tone(P[i][1],.35,'triangle',.25);after(()=>B[i].classList.remove('lit'),380)};
  const show=()=>{play=true;pos=0;$('#sm').innerHTML='Ascolta e guarda...';for(let k=0;k<len;k++)after(()=>lit(seq[k]),700+k*620);after(()=>{play=false;$('#sm').innerHTML=`Tocca a te: <b>${len} note</b>`},700+len*620)};
  say(`Il concerto delle <b>Linfostar</b>! Guarda chi canta e <b>ripeti la melodia</b> nello stesso ordine.`,'bibi');show();
  B.forEach((b,i)=>b.onclick=()=>{if(play)return;lit(i);if(i!==seq[pos]){play=true;say(`Quasi! Riascoltala con calma.`);after(()=>{no();show()},500);return}
    if(++pos<len)return;play=true;if(len===5){$('#sm').innerHTML='Melodia completa!';say(`Applausi! Hai tenuto a mente <b>5 note</b>: è la <b>memoria a breve termine</b>.`);after(done,500);return}len++;after(()=>{ok();show()},600)});
}
/* Chi è? si riconosce il personaggio dalla sua ombra */
function gShadow(el,r,done){
  const all=['globix','gelli','soffio','smalto','gnammo','cubo','turbo','axo','ronfo','piastrina','maki','glitch'],Q=mix(all,r).slice(0,5);let i=0;
  const show=()=>{const k=Q[i],o=mix([k,...mix(all.filter(x=>x!==k),r).slice(0,2)],r);let lock=false;
    el.innerHTML=`<div class="shadow">${pic(k).replace(`aria-label="${NAMES[k]}"`,'aria-label="ombra misteriosa"')}</div><div class="qopts" style="margin:14px auto 0">${o.map(x=>`<button class="qopt" data-k="${x}">${NAMES[x]}</button>`).join('')}</div>`;say(`Di chi è quest'<b>ombra</b>? ${i+1} di 5`,'axo');
    $$('.qopt',el).forEach(b=>b.onclick=()=>{if(lock||b.classList.contains('wrong'))return;if(b.dataset.k!==k){b.classList.add('wrong');no();return}lock=true;b.classList.add('right');$('.shadow',el).classList.add('on');ok();
      const c=CARDS.find(x=>x.id===k);say(`È <b>${NAMES[k]}</b>! ${c?c.who:'È un globulo bianco.'}`);after(()=>{if(++i<5)show();else done()},1900)})};show();
}
/* Trova l'intruso: nell'elenco l'intruso è sempre il primo */
const ODD=[
  ['Ginocchio','Cuore','Polmone','Stomaco','Gli altri sono organi interni; il ginocchio è un\'articolazione.'],
  ['Bicipite','Femore','Cranio','Costola','Gli altri sono ossa; il bicipite è un muscolo.'],
  ['Forchetta','Vista','Udito','Olfatto','Gli altri sono sensi!'],
  ['Unghia','Incisivo','Canino','Molare','Gli altri sono denti.'],
  ['Alveoli','Esofago','Stomaco','Intestino','Gli altri fanno viaggiare il cibo; gli alveoli stanno nei polmoni.'],
  ['Virus','Globulo rosso','Globulo bianco','Piastrina','Gli altri vivono nel sangue; il virus è un intruso vero!'],
  ['Caramelle','Mela','Carota','Arancia','Le altre hanno vitamine e fibre; le caramelle hanno soprattutto zucchero.'],
  ['Stomaco','Cervello','Nervi','Midollo spinale','Gli altri portano messaggi; lo stomaco digerisce.'],
  ['Tablet a letto','Stanza buia','Orari regolari','Un libro','Gli altri aiutano a dormire bene.'],
  ['Femore','Pupilla','Palpebra','Ciglia','Le altre parti stanno negli occhi o intorno; il femore è nella gamba.'],
];
function gOdd(el,r,done){
  const Q=mix(ODD,r).slice(0,4);let i=0;
  const show=()=>{const q=Q[i];let lock=false;el.innerHTML=`<div class="qtext" style="margin:14px auto 20px">Chi non c'entra con gli altri?</div><div class="qopts two2">${mix([0,1,2,3],r).map(k=>`<button class="qopt" data-k="${k}">${q[k]}</button>`).join('')}</div>`;say(`Trova l'<b>intruso</b>! ${i+1} di 4`,'maki');
    $$('.qopt',el).forEach(b=>b.onclick=()=>{if(lock||b.classList.contains('wrong'))return;if(b.dataset.k!=='0'){b.classList.add('wrong');no();say(`Lui fa parte del gruppo. Cosa hanno in comune gli altri tre?`);return}lock=true;b.classList.add('right');ok();say('Trovato! '+q[4]);
      const nb=document.createElement('button');nb.className='btn primary';nb.id='nx';nb.style.cssText='display:flex;margin:16px auto 0';nb.textContent=i<3?'Prossimo':'Finito!';nb.onclick=()=>{if(++i<4)show();else{nb.remove();done()}};el.appendChild(nb)})};show();
}
/* Colpo d'occhio: quanti ce n'erano? */
function gCount(el,r,done){
  const T=mix(['globix','piastrina','gelli','smalto','axo'],r).slice(0,4);let i=0;
  const show=()=>{const k=T[i],n=3+Math.floor(r()*3)+(i>1?1:0),tot=10+i*2,rest=mix(['globix','piastrina','gelli','smalto','axo','cubo','ronfo'].filter(x=>x!==k),r),cells=mix([...Array(n).fill(k),...Array.from({length:tot-n},(_,j)=>rest[j%4]),...Array(18-tot).fill('')],r),o=mix([n,n+1,n-1],r);
    const look=()=>{el.innerHTML=`<div class="qtext" style="margin:0 auto 6px">Conta: <b>${NAMES[k]}</b></div><div class="crowd">${cells.map(c=>`<span>${c?pic(c):''}</span>`).join('')}</div>`;say(`Hai <b>4 secondi</b>: conta quante volte vedi <b>${NAMES[k]}</b>! ${i+1} di 4`,k);after(ask,4200)};
    const ask=()=>{let lock=false;el.innerHTML=`<div class="qwho" style="width:120px;margin:16px auto 0">${pic(k)}</div><div class="qtext" style="margin:12px auto 18px">Quanti erano?</div><div class="qopts three">${o.map(x=>`<button class="qopt" data-k="${x}" data-ok="${x===n?1:0}">${x}</button>`).join('')}</div>`;
      $$('.qopt',el).forEach(b=>b.onclick=()=>{if(lock)return;lock=true;if(+b.dataset.k!==n){b.classList.add('wrong');no();say(`Riguarda con calma...`);after(look,1100);return}b.classList.add('right');ok();say(i===3?`Che occhio! La vista e l'<b>attenzione</b> hanno lavorato insieme.`:`Esatto, erano <b>${n}</b>!`);after(()=>{if(++i<4)show();else done()},1300)})};look()};show();
}
/* Labirinto dei vasi sanguigni: 9x5, uno diverso per ogni giorno, sempre con un'unica strada */
function gMaze(el,r,done){
  const W=9,H=5,C=72,open=Array.from({length:W*H},()=>new Set()),id=(x,y)=>y*W+x,seen=new Set([0]),stack=[[0,0]];
  while(stack.length){const [x,y]=stack[stack.length-1],nb=mix([[1,0],[-1,0],[0,1],[0,-1]],r).map(d=>[x+d[0],y+d[1]]).filter(p=>p[0]>=0&&p[1]>=0&&p[0]<W&&p[1]<H&&!seen.has(id(p[0],p[1])));if(!nb.length){stack.pop();continue}const p=nb[0];open[id(x,y)].add(id(p[0],p[1]));open[id(p[0],p[1])].add(id(x,y));seen.add(id(p[0],p[1]));stack.push(p)}
  const cx=i=>C/2+(i%W)*C,cy=i=>C/2+Math.floor(i/W)*C;let ed='';open.forEach((s,i)=>s.forEach(j=>{if(j>i)ed+=`M${cx(i)} ${cy(i)} L${cx(j)} ${cy(j)} `}));
  el.style.alignSelf='stretch';el.innerHTML=`<div class="scene" style="background:#fff0ed;border-radius:18px;overflow:hidden"><svg viewBox="-8 -8 ${W*C+16} ${H*C+16}" id="mz" tabindex="0" aria-label="labirinto, si usa il dito o le frecce"><path d="${ed}" fill="none" stroke="#c94a5e" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="${ed}" fill="none" stroke="#ffc4bd" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/><path id="tr" fill="none" stroke="#ff8d86" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(${cx(W*H-1)} ${cy(W*H-1)}) scale(.62)" pointer-events="none"><circle r="42" fill="#fff"/>${PLACES.muscolo.d}</g><g id="gx" pointer-events="none"><g transform="scale(.4)">${A.globix()}</g></g></svg></div>`;
  const sv=$('#mz'),gx=$('#gx');let cur=0,way=[0],down=false,fin=false;const draw=()=>{place(gx,cx(cur),cy(cur));$('#tr').setAttribute('d','M'+way.map(i=>cx(i)+' '+cy(i)).join(' L'))};draw();
  say(`Il <b>muscolo</b> in fondo ha finito l'ossigeno! <b>Trascinami</b> con il dito lungo i vasi sanguigni.`,'globix');
  const step=j=>{if(fin||!open[cur].has(j))return false;if(way.length>1&&way[way.length-2]===j)way.pop();else way.push(j);cur=j;draw();tone(330+way.length*12,.05,'sine',.12);
    if(cur===W*H-1){fin=true;say(`Consegna fatta! Nel corpo i vasi più sottili, i <b>capillari</b>, sono così stretti che i globuli rossi passano in <b>fila indiana</b>.`);done()}return true};
  /* il dito può saltare qualche casella: si avanza dritti finché la strada è aperta */
  const to=e=>{const p=svgPt(sv,e),x=Math.max(0,Math.min(W-1,Math.floor(p[0]/C))),y=Math.max(0,Math.min(H-1,Math.floor(p[1]/C)));for(let n=0;n<W;n++){const a=cur%W,b=Math.floor(cur/W);if(a===x&&b===y)return;if(a!==x&&b!==y){if(Math.abs(a-x)+Math.abs(b-y)!==2)return;if(!step(id(x,b))&&!step(id(a,y)))return;continue}if(!step(id(a+Math.sign(x-a),b+Math.sign(y-b))))return}};
  sv.style.touchAction='none';sv.onpointerdown=e=>{e.preventDefault();audioCtx();down=true;to(e);try{sv.setPointerCapture(e.pointerId)}catch(x){}};sv.onpointermove=e=>{if(down)to(e)};sv.onpointerup=sv.onpointercancel=()=>{down=false};
  sv.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:W,ArrowUp:-W}[e.key];if(d){e.preventDefault();step(cur+d)}};
}
/* Puzzle: si scambiano due tessere toccandole */
function gPuzzle(el,r,done){
  const k=mix(['gnammo','cubo','turbo','piastrina','axo','ronfo','smalto','bibi'],r)[0],c=CARDS.find(x=>x.id===k)||CARDS.find(x=>x.id==='trio');let ord=mix([0,1,2,3,4,5,6,7,8],r),sel=-1,mv=0,fin=false;if(ord.every((v,i)=>v===i))ord=[1,0,2,3,4,5,6,7,8];
  const art=`<rect x="-66" y="-66" width="132" height="132" fill="${c.b}"/>${Array.from({length:12},(_,i)=>`<path d="M0 0 L-12 -100 H12Z" transform="rotate(${i*30})" fill="${c.c}" opacity="${i%2?.16:.34}"/>`).join('')}${A[k]()}`,tile=v=>`<svg viewBox="${-66+(v%3)*44} ${-66+Math.floor(v/3)*44} 44 44" aria-hidden="true">${art}</svg>`;
  el.innerHTML=`<div class="puz"><div class="pz"></div><div class="pt"><svg viewBox="-66 -66 132 132" role="img" aria-label="modello">${art}</svg><p>Il modello</p></div></div>`;
  const draw=()=>{$('.pz',el).innerHTML=ord.map((v,i)=>`<button data-i="${i}" class="${v===i?'fit':''} ${i===sel?'sel':''}" aria-label="tessera ${i+1}${v===i?', a posto':''}">${tile(v)}</button>`).join('');$$('.pz button',el).forEach(b=>b.onclick=()=>pick(+b.dataset.i))};
  const pick=i=>{if(fin)return;plop();if(sel<0){sel=i;draw();return}if(sel===i){sel=-1;draw();return}[ord[sel],ord[i]]=[ord[i],ord[sel]];mv++;const good=ord[i]===i||ord[sel]===sel;sel=-1;fin=ord.every((v,j)=>v===j);draw();if(good)ok();
    if(fin){$('.pz',el).classList.add('all');say(`<b>${NAMES[k]}</b> ricomposto in ${mv} mosse! Gli occhi vedono i pezzi, il <b>cervello</b> li mette insieme.`);after(done,600)}};
  draw();say(`<b>Puzzle</b>! Tocca <b>due tessere</b> per scambiarle di posto.`,k);
}
/* l'ordine dei giorni: mai due giochi simili di fila */
const GAMES=[gMemory,gMaze,gTrue,gSimon,gOrder,gPuzzle,gCatch,gOdd,gShadow,gCount];
