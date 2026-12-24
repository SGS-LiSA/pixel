/* gioca da sola le tappe 5-10 dentro la pagina; a ogni schermata controlla che nessun bottone resti tagliato */
(async function(){
 const w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>document.querySelector(s),qa=s=>[].slice.call(document.querySelectorAll(s));
 const log=[],say=()=>q('#say').textContent.slice(0,62);let where='';
 const cl=e=>{if(!e)throw new Error('manca un elemento in '+where);e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))};
 const look=()=>{const st=q('#stage'),r=st.getBoundingClientRect(),bad=[];
  qa('#stage button,#stage h2,#stage .cap,#stage img,#stage input').forEach(e=>{const b=e.getBoundingClientRect();
   if(b.width&&(b.right>r.right+2||b.left<r.left-2))bad.push('LARGO '+(e.id||e.className||e.tagName));
   if(b.width&&(b.bottom>r.bottom+3||b.top<r.top-3)){let p=e.parentElement,ok=false;while(p&&p!==st.parentElement){const o=getComputedStyle(p).overflowY;if((o==='auto'||o==='scroll')&&p.scrollHeight>p.clientHeight)ok=true;p=p.parentElement}bad.push((ok?'scorre ':'TAGLIATO ')+(e.id||e.className||e.tagName)+' '+Math.round(b.bottom-r.bottom))}});
  if(bad.length&&!/together/.test(st.innerHTML))log.push('  ? '+where+': '+bad.slice(0,3).join(' | '))};
 const nx=async n=>{where=n;cl(q('#next'));await w(80);look()};
 const giro=async n=>{for(let g=0;g<n;g++){cl(q('#ask .opt[data-ok="0"]')||q('#ask .opt[data-ok="1"]'));cl(q('#ask .opt[data-ok="1"]'));await w(20);look();cl(q('#ask .btn'));await w(20);look()}log.push(where+' '+q('#stage h2').textContent+' / '+say())};
 const todo=()=>{qa('.todo button').forEach(cl);log.push(where+' '+say())};
 try{
  qa('.chap')[5].click();await w(100);where='5a';look();await giro(4);
  await nx('5b');cl(q('#go5'));await w(20);look();cl(q('#go5'));await w(20);look();const t1=qa('.test').map(e=>e.className).join();while(q('.exb')){cl(q('.exb'));await w(5)}look();cl(q('#go5'));await w(20);look();const t2=qa('.test').map(e=>e.className).join();cl(q('#go5'));await w(20);look();const t3=q('.test').textContent;cl(q('#go5'));log.push('5b '+t1+' -> '+t2+' -> '+t3);
  await nx('5c');await giro(6);await nx('5d');await giro(3);await nx('5e');todo();
  await nx('6a');for(let g=0;g<5;g++){for(const o of qa('#ask .opt')){if(q('#ask .btn'))break;cl(o)}look();cl(q('#ask .btn'));await w(20);look()}log.push('6a '+say());
  await nx('6b');await giro(6);await nx('6c');await giro(3);await nx('6d');todo();
  await nx('7a');qa('.hot').forEach(cl);log.push('7a '+say());
  await nx('7b');for(let g=0;g<4;g++){cl(g===3?q('#boh'):q('.duob[data-ia="1"]'));await w(20);look();cl(q('#nx'));await w(20);look()}log.push('7b '+say());
  await nx('7c');for(let g=0;g<8;g++){await w(60);if(qa('.ph7 img').some(i=>!i.naturalWidth))log.push('FOTO NON CARICATA '+g);cl(q('.duob[data-ia="0"]'));if(!q('#nx'))cl(q('.duob[data-ia="1"]'));await w(20);look();cl(q('#nx'));await w(20);look()}log.push('7c '+say());
  await nx('7d');await giro(4);await nx('7e');todo();
  await nx('8a');await giro(9);await nx('8b');await giro(4);await nx('8c');for(let r=0;r<4;r++)cl(q('.tool[data-r="'+r+'"]'));await w(20);look();log.push('8c '+q('#pw').textContent+' / '+q('#fn').textContent);await nx('8d');todo();
  await nx('9a');for(let g=0;g<6;g++){cl(qa('#ask .opt')[g%4]);await w(720);look()}log.push('9a '+say());
  await nx('9b');await w(3500);look();log.push('9b '+say());await w(6300);log.push('9b '+say());await w(3000);cl(q('#stop9'));look();log.push('9b '+say());await w(1500);log.push('9b fermo: '+!!q('#tr9'));cl(q('#tr9'));await w(30);look();qa('.hot').forEach(cl);log.push('9b '+say());
  await nx('9c');await giro(4);await nx('9d');todo();
  await nx('10a');cl(q('.toy'));await w(20);look();qa('.maker .tool').forEach(cl);q('#tit').value='Il coniglio sulla Luna';q('#tit').dispatchEvent(new Event('input'));cl(q('#fin10'));log.push('10a '+q('.opera h3').textContent+' / '+say());
  await nx('10b');await giro(3);await nx('10c');for(let g=0;g<10;g++){if(g===2)cl(q('.exam .opt[data-ok="0"]'));cl(q('.exam .opt[data-ok="1"]'));await w(1560);look()}log.push('10c '+q('#stage h2').textContent+' '+q('.qstars').getAttribute('aria-label')+' / '+say());
  await nx('10d');todo();
  const m=JSON.parse(localStorage.getItem('detective-digitali-v1')).medals;log.push('medaglie '+Object.keys(m).length+' '+Object.keys(m).join());
 }catch(e){log.push('ERRORE '+e+' in '+where+' dopo '+say())}
 log.push('guasto: '+(q('#guasto')?q('#guasto').textContent:'nessuno'));window.__log=log;
})();
