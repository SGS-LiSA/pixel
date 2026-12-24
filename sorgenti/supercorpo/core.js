const NS='http://www.w3.org/2000/svg';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const stage=$('#stage'), sayEl=$('#say'), mascotEl=$('#mascot');
const ridotto=matchMedia('(prefers-reduced-motion: reduce)').matches;
let reduce=ridotto;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- stato (solo nel browser di chi usa la pagina) ---------- */
const KEY='supercorpo-v1';
const S={name:'',ch:0,step:0,voice:false,cards:{},seen:{},best:0,day:{last:0,n:0}};
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(o&&typeof o==='object')Object.assign(S,o)}catch(e){}
/* v2: sono arrivati Denti, Sensi, Sonno e la Sfida: i numeri dei capitoli sono cambiati, si riparte dal primo tenendo le carte */
if(S.v!==2){S.v=2;S.ch=S.step=0}
if(ridotto&&S.anim)reduce=false;
document.documentElement.classList.toggle('calmo',reduce);
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const nm=()=>S.name?', '+esc(S.name):'';

/* ---------- animazioni annullabili: cambiando pagina RUN aumenta e quelle vecchie si fermano ---------- */
let RUN=0;
function after(fn,ms){const id=RUN;setTimeout(()=>{if(id===RUN)fn()},ms)}
const later=(fn,ms)=>after(fn,reduce?Math.min(ms,200):ms);
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function tween(ms,fn,done,e=ease){const id=RUN;if(reduce)ms=Math.min(ms,200);const t0=performance.now();
  const f=now=>{if(id!==RUN)return;const t=Math.max(0,Math.min(1,(now-t0)/ms));fn(e(t));if(t<1)requestAnimationFrame(f);else if(done)done()};
  requestAnimationFrame(f)}
function svgEl(tag,attrs={},parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function place(e,x,y,extra=''){e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})${extra}`)}
function along(pts,t){const seg=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
  let d=t*tot,i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++}const k=seg[i]?Math.min(1,d/seg[i]):1;
  return [pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k]}
const rnd=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* tocco o tastiera su un pezzo di disegno */
function tap(el,fn){el.classList.add('hot');el.setAttribute('role','button');el.setAttribute('tabindex','0');el.onclick=fn;
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(e)}}}

/* ---------- suoni ---------- */
let AC=null;
function audioCtx(){try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function tone(f0,dur=.15,type='triangle',vol=.2,f1=f0,dt=0){const ac=audioCtx();if(!ac)return;try{const t=ac.currentTime+.01+dt,o=ac.createOscillator(),g=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
const thump=()=>{tone(95,.14,'sine',.6,45);tone(75,.12,'sine',.4,40,.16)};
const ok=()=>{tone(660,.1);tone(990,.16,'triangle',.2,990,.09)};
const no=()=>tone(180,.2,'square',.05,120);
const plop=()=>tone(420,.1,'sine',.25,760);
const fanfare=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.2,f,i*.12));

/* ---------- icone ---------- */
const CHECK=`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#2fa36b"/><path d="M6.5 12.5l3.8 3.8 7.2-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SPEAKER=`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const STAR=(()=>{let p='';for(let i=0;i<10;i++){const r=i%2?6:14,a=-Math.PI/2+i*Math.PI/5;p+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)}return p+'Z'})();
const starSVG=on=>`<svg viewBox="-16 -16 32 32" aria-hidden="true"><path d="${STAR}" fill="${on?'#ffc531':'#f3e7e3'}" stroke="${on?'#e3a400':'#dcc6bf'}" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* ---------- voce ---------- */
const canSpeak='speechSynthesis' in window && typeof SpeechSynthesisUtterance!=='undefined';
function toSpeech(html){const d=document.createElement('div');d.innerHTML=html;let t=d.textContent||'';
  for(const [a,b] of [['CO₂','ci o due'],['O₂','o due'],['km/h','chilometri orari']])t=t.split(a).join(b);return t}
const FUNNY=/eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|nonn/i;
function voiceScore(v){const n=v.name||'';let s=0;
  if(/premium/i.test(n))s+=30;else if(/enhanced|avanzat|migliorat|neural|natural|online/i.test(n))s+=20;else if(/google/i.test(n))s+=12;
  if(/federica|alice|emma|paola|elsa|isabella|luca/i.test(n))s+=3;if(FUNNY.test(n))s-=40;return s}
function itVoices(){try{return speechSynthesis.getVoices().filter(v=>v.name&&v.lang&&v.lang.toLowerCase().replace('_','-').startsWith('it'))
  .sort((a,b)=>voiceScore(b)-voiceScore(a))}catch(e){return []}}
function pickVoice(){const vs=itVoices();return vs.find(v=>v.name===S.voiceName)||vs[0]||null}
function speak(html){if(!canSpeak)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(toSpeech(html));u.lang='it-IT';
  const v=pickVoice();if(v)u.voice=v;const good=v&&voiceScore(v)>=12;u.rate=good?1:.95;u.pitch=good?1.05:1.1;speechSynthesis.speak(u)}catch(e){}}
function stopSpeak(){if(canSpeak)try{speechSynthesis.cancel()}catch(e){}}
let lastSay='',lastWho='';
/* chi: il personaggio che parla; se manca, continua quello di prima */
function say(html,chi){lastSay=html;sayEl.innerHTML=html;if(chi&&chi!==lastWho){lastWho=chi;mascotEl.innerHTML=pic(chi)}
  mascotEl.classList.remove('talk');void mascotEl.offsetWidth;mascotEl.classList.add('talk');if(S.voice)speak(html)}

/* ---------- premi ---------- */
function confetti(){if(reduce)return;const cols=['#ffc531','#e2454f','#29b9c9','#9ddb5a','#ff8cc0','#7a5cff'];
  for(let i=0;i<40;i++){const d=document.createElement('i');d.className='conf';d.style.left=rnd(2,98)+'%';d.style.background=cols[i%cols.length];
    d.style.animationDelay=rnd(0,.45)+'s';d.style.setProperty('--dx',rnd(-80,80)+'px');stage.appendChild(d);setTimeout(()=>d.remove(),2600)}}
/* la carta è salvata subito; la sorpresa a tutto schermo arriva dopo un attimo, una alla volta */
let pack=[];
function card(id,wait=1800){if(S.cards[id])return;S.cards[id]=true;save();renderNav();pack.push(id);if(pack.length===1)after(reveal,wait)}
function reveal(){const id=pack[0];if(!id)return;const c=CARDS.find(x=>x.id===id),o=document.createElement('div');o.className='reveal';
  o.innerHTML=`<h2>Nuova carta!</h2>${bigCard(c)}<button class="btn primary">Nella collezione!</button>`;
  $('button',o).onclick=()=>{o.remove();pack.shift();reveal()};stage.appendChild(o);fanfare();confetti()}
