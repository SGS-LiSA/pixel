import json,re,html
import os
D=os.path.dirname(os.path.abspath(__file__))+'/';R=os.path.dirname(os.path.dirname(D[:-1]))+'/'
s=open(D+'orig.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rd=lambda n:open(D+''+n).read()
rep('le <b>pubblicità travestite</b>!"]\n]</script>','le <b>pubblicità travestite</b>!"],\n\n'+rd('lines.txt').rstrip()+',\n\n'+rd('lines2.txt').rstrip()+'\n]</script>')
rep('.toast{position:fixed',rd('css.txt')+rd('css2.txt')+'\n.toast{position:fixed')
rep('''/* =========================================================
   Tappe e navigazione''',rd('js.txt')+rd('js2.txt').replace('/*FOTO*/',json.dumps([{k:f[k] for k in('vera','ia','autore')} for f in json.loads(rd('foto.json'))],ensure_ascii=False))+'''/* =========================================================
   Tappe e navigazione''')
rep("{id:'foto',name:'Occhio di lince',color:'#2f8fe0'},","{id:'foto',name:'Occhio di lince',color:'#2f8fe0'},\n  {id:'spot',name:'Smascheratrice di spot',color:'#ff8a3d'},\n  {id:'vero',name:'Cercatrice di verità',color:'#2fa36b'},\n  {id:'ia',name:'Allenatrice di robot',color:'#14a3a3'},\n  {id:'errore',name:'Acchiappa-errori',color:'#d94f8a'},\n  {id:'occhio',name:'Investigatrice di immagini',color:'#5b5fc7'},\n  {id:'dati',name:'Guardiana del tesoro',color:'#b8860b'},\n  {id:'schermo',name:'Capitana dello schermo',color:'#8e63d2'},\n  {id:'autrice',name:'Autrice digitale',color:'#ffb300'},")
rep('const OPEN=2;','const OPEN=10;')
rep("steps:[t2Guess,t2Frame,t2Retouch,t2Together]},","steps:[t2Guess,t2Frame,t2Retouch,t2Together]},\n  {id:'t3',title:'3 · Pubblicità',medal:'spot',steps:[t3Find,t3Clues,t3Spot,t3Together]},\n  {id:'t4',title:'4 · Vero o inventato?',medal:'vero',steps:[t4Cake,t4Questions,t4Sort,t4Check,t4Together]},\n  {id:'t5',title:'5 · Com\\'è fatta un\\'IA',medal:'ia',steps:[t5Word,t5Train,t5What,t5Voice,t5Together]},\n  {id:'t6',title:'6 · Anche l\\'IA sbaglia',medal:'errore',steps:[t6Error,t6Who,t6Check,t6Together]},\n  {id:'t7',title:'7 · L\\'ha fatto l\\'IA?',medal:'occhio',steps:[t7Clues,t7Pairs,t7Photos,t7Gold,t7Together]},\n  {id:'t8',title:'8 · Il mio tesoro',medal:'dati',steps:[t8Chest,t8Reply,t8Pass,t8Together]},\n  {id:'t9',title:'9 · Io e lo schermo',medal:'schermo',steps:[t9Thermo,t9Auto,t9Kind,t9Together]},\n  {id:'t10',title:'10 · Divento autrice',medal:'autrice',steps:[t10Make,t10Compare,t10Test,t10Pact]},")
rep('si ritocca un panino da pubblicità. Colori','si ritocca un panino da pubblicità. Poi si scoprono le pubblicità travestite da video, si costruisce uno spot esagerato e si controlla se una notizia è vera. Poi si scopre com\'è fatta un\'IA, perché sbaglia e come proteggersi, fino al patentino. Colori')
i=s.index('@media (max-width:640px){.app{height:auto}');j=s.index('.toast{position:fixed',i);blk=s[i:j];s=s[:i]+s[j:]
rep('@media (prefers-reduced-motion:reduce){\n  *,',blk+'@media (prefers-reduced-motion:reduce){\n  *,')
# con 10 tappe la barra mostra solo i numeri: il titolo intero sta sulla tappa aperta
rep('''>${c.medal?`<span class="dot ${S.medals[c.medal]?'on':''}"></span>`:''}${esc(c.title)}</button>`''','''aria-label="${esc(c.title)}">${c.medal?`<span class="dot ${S.medals[c.medal]?'on':''}"></span>`:''}${i===ci||!i?esc(c.title):i}</button>`''')
rep("Object.assign(S,{name:'',cid:'ciao',step:0,medals:{},hunt:{}})","Object.assign(S,{name:'',cid:'ciao',step:0,medals:{},hunt:{},opera:null})")
# Safari 15 perde le variabili dentro un blocco { }: serve una funzione
rep("<script>\n{\n'use strict';","<script>\n/* una funzione e non un semplice blocco { }: Safari 15 (iPad Air 2) nel blocco perde le variabili */\n(function(){\n'use strict';")
rep("go(chIndex(),S.step);\n}\n</script>","go(chIndex(),S.step);\n})();\n</script>")
# la voce si prepara dopo i giochi e non può bloccarli
i=s.index("if(canSpeak){\n  const vb=");j=s.index("$('#resetBtn').onclick",i);voce=s[i:j];s=s[:i]+s[j:]
voce=voce.replace("if(canSpeak){","if(canSpeak)try{",1).rstrip()
assert voce.endswith('}');voce=voce[:-1]+"}catch(e){console.warn('voce',e)}\n"
rep("renderMedals();\ngo(chIndex(),S.step);\n","renderMedals();\ngo(chIndex(),S.step);\n/* la voce per ultima: se l'iPad non la offre bene, i giochi vanno lo stesso */\n"+voce)
rep("speechSynthesis.getVoices().filter(v=>v.lang&&","speechSynthesis.getVoices().filter(v=>v&&v.name&&v.lang&&")
rep("fill();setTimeout(fill,800);","fill();setTimeout(()=>{try{fill()}catch(e){}},800);")
L=json.loads(re.search(r'id="lines">(.*?)</script>',s,re.S).group(1))
codes=[c for c,_ in L];assert len(codes)==len(set(codes))
desc=re.search(r'claude:search" content="(.*?)"',s).group(1);assert len(desc)<600,len(desc)
open(D+'pagina.html','w').write(s)
print(len(L),'battute',len(desc))

# ---- copione da registrare ----
import glob
style=rd('copione.css')
G=[('Benvenuto','Pixel Ciao','C'),('Tappa 1 · I messaggi intorno a noi','Pixel Tappa 1','ADGEI'),("Tappa 2 · Cosa c'è fuori dalla foto",'Pixel Tappa 2','PRKJ'),('Tappa 3 · Pubblicità travestite','Pixel Tappa 3','LMNO'),('Tappa 4 · Vero, sbagliato o inventato?','Pixel Tappa 4','TUVWX'),("Tappa 5 · Com'è fatta un'IA",'Pixel Tappa 5','5'),("Tappa 6 · Anche l'IA sbaglia",'Pixel Tappa 6','6'),("Tappa 7 · L'ha fatto l'IA?",'Pixel Tappa 7','7'),('Tappa 8 · I miei dati sono un tesoro','Pixel Tappa 8','8'),('Tappa 9 · Io e lo schermo','Pixel Tappa 9','9'),('Tappa 10 · Divento autrice','Pixel Tappa 10','0')]
def txt(t):
    t=re.sub(r'</?b>','',t).replace('{robot}','Pixel');return html.escape(t,quote=False).replace('{nome}','<span class="nome">[nome]</span>')
secs=[];tot=0
for title,rec,let in G:
    it=[(c,t) for c,t in L if c[0] in let];tot+=len(it)
    secs.append(f'<h2>{html.escape(title,quote=False)}</h2>\n<p class="rec">Registrazione: <span class="file">{rec}</span> · {len(it)} battute</p>\n<ol class="lines">\n'+'\n'.join(f'<li><span class="code">{c}</span><span class="t">{txt(t)}</span></li>' for c,t in it)+'\n</ol>')
assert tot==len(L)
files=', '.join(f'<span class="file">{r}</span>' for _,r,_ in G)
open(D+'Copione Pixel.html','w').write(f"""<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copione di Pixel</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Lexend:wght@300;400;500&display=swap">
<style>{style}</style></head><body><main>
<h1>Il copione di Pixel</h1>
<p class="sub">{tot} battute per le dieci tappe dei Detective digitali, in {len(G)} registrazioni. Le battute delle tappe 1-4 non sono cambiate.</p>
<section class="how"><h3>Come registrare</h3><ol>
<li>Usa l'app <b>Memo Vocali</b> su iPhone o iPad, in una stanza silenziosa, con il telefono a circa 20 cm dalla bocca.</li>
<li>Fai <b>una registrazione per gruppo</b> e rinominale così: {files}.</li>
<li>Leggi le battute <b>nell'ordine</b>, senza dire il codice (A01, A02…).</li>
<li>Tra una battuta e l'altra fai <b>3 secondi di silenzio</b>: servono per separare le frasi.</li>
<li>Se sbagli una frase, <b>ricomincia la registrazione di quel gruppo</b>.</li>
<li>Dove c'è <span class="nome">[nome]</span> di' il nome di tua figlia.</li>
<li>Pixel è un robottino allegro e curioso: leggi con calma, sorridendo. Non serve fare la voce da robot.</li>
</ol></section>
{chr(10).join(secs)}
</main></body></html>
""")
# ---- versione app, senza internet ----
import os,base64,subprocess,hashlib
A=R;os.makedirs(A,exist_ok=True)
fc=D+'fonts.css'
if not os.path.exists(fc):
    subprocess.run(['curl','-sSf','-A','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36','-o',fc,'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Lexend:wght@300;400;500;600&display=swap'],check=True)
faces={}
for sub,body in re.findall(r'/\* ([\w-]+) \*/\s*@font-face \{(.*?)\}',open(fc).read(),re.S):
    if sub=='latin':
        fam=re.search(r"font-family: '(.*?)'",body).group(1);w=re.search(r'font-weight: (\d+)',body).group(1);u=re.search(r'url\((.*?)\)',body).group(1)
        faces.setdefault((fam,u),[]).append(int(w))
ff=''
for (fam,u),ws in faces.items():
    b=subprocess.run(['curl','-sSf',u],check=True,capture_output=True).stdout
    ff+=f"@font-face{{font-family:'{fam}';font-weight:{min(ws)} {max(ws)};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b).decode()}) format('woff2')}}\n"
a=re.sub(r'<link rel="(?:preconnect|stylesheet)"[^>]*>\n','',s)
a=re.sub(r'<meta name="claude:[^>]*>\n','',a)
a=a.replace('<title>Detective digitali con Pixel</title>','''<title>Pixel</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#ece8ff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Pixel">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icona-180.png">
<link rel="icon" href="icona-192.png">''',1).replace('<style>','<style>\n'+ff,1)
a=a.replace('</body>',"<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('sw.js').catch(()=>{});/* se l'avvio era fallito, riparte da solo con la versione nuova */navigator.serviceWorker.addEventListener('controllerchange',()=>{if(document.querySelector('.aiuto'))location.reload()})}</script>\n</body>")
def ra(x,y):
    global a
    assert a.count(x)==1,x; a=a.replace(x,y)
ra('<main class="stage" id="stage"></main>',"""<main class="stage" id="stage"><div class="aiuto"><h2>Pixel dorme ancora</h2>
<p>Se questa scritta resta, i giochi su questo iPad sono spenti: i bottoni non possono funzionare.</p>
<ol><li>Pixel va aperto con <b>Safari</b>, scrivendo in alto <b>sgs-lisa.github.io/pixel</b>. Non dall'app File, da un messaggio o da AirDrop.</li>
<li>In Impostazioni, cerca <b>JavaScript</b>: deve essere acceso (Safari, Avanzate).</li></ol>
<p id="spia">Codice: script spenti</p></div></main>""")
ra('<span>Ricomincia</span></button>','<span>Ricomincia</span></button><span class="ver">versione 7</span>')
ra('.toast{position:fixed','.ver{font-size:14px;color:var(--ink2)}\n@media (min-width:821px) and (max-height:760px){.stage .park{min-height:180px}.stage .pol{width:122px}}\n.toast{position:fixed')
ra('.toast{position:fixed','.aiuto{margin:auto;padding:24px;max-width:620px;opacity:0;animation:svela .3s 1.5s forwards}.aiuto h2{color:var(--main2);font-size:1.7rem}.aiuto li{margin:8px 0}@keyframes svela{to{opacity:1}}\n#guasto{position:fixed;left:12px;right:12px;bottom:12px;z-index:99;background:#1f2a44;color:#fff;border-radius:14px;padding:12px 16px;font-size:15px}\n.toast{position:fixed')
ra('<script type="application/json" id="lines">',"""<script>
/* spia: se qualcosa si rompe, lo scrive sullo schermo insieme al tipo di iPad */
(function(){var s=document.getElementById('spia');if(s)s.textContent='Codice: script accesi, avvio non finito. '+navigator.userAgent;
window.onerror=function(m,f,l){var g=document.getElementById('guasto');if(!g){g=document.createElement('div');g.id='guasto';document.body.appendChild(g)}
g.textContent='Pixel si è inceppato. Manda una foto di questa scritta: '+m+' (riga '+l+') '+navigator.userAgent}})();
</script>
<script type="application/json" id="lines">""")
assert 'https://' not in a and 'claude' not in a.lower()
open(A+'index.html','w').write(a)
json.dump({'name':'Detective digitali con Pixel','short_name':'Pixel','lang':'it','start_url':'./','scope':'./','display':'standalone','background_color':'#ece8ff','theme_color':'#ece8ff','icons':[{'src':'icona-192.png','sizes':'192x192','type':'image/png'},{'src':'icona-512.png','sizes':'512x512','type':'image/png'}]},open(A+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
v=hashlib.sha1(a.encode()).hexdigest()[:8]
open(A+'sw.js','w').write("""/* Con internet apre sempre la versione più nuova; senza internet (o se la rete è lenta) usa la copia salvata. */
const CACHE='pixel-%s';
const FILES=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pixel-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode!=='navigate'){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));return}
  /* le altre app stanno in sottocartelle e si gestiscono da sole */
  const casa=new URL('./',location).pathname,qui=new URL(e.request.url).pathname;if(qui!==casa&&qui!==casa+'index.html')return;
  const rete=fetch('./',{cache:'no-cache'}).then(async r=>{if(!r.ok)throw new Error('rete');const c=await caches.open(CACHE);await c.put('./',r.clone());return r});
  const salvata=()=>caches.match('./');
  e.respondWith(Promise.race([rete,new Promise(ok=>setTimeout(ok,4000))]).then(r=>r||salvata()).catch(salvata).then(r=>r||rete));
  e.waitUntil(rete.catch(()=>{}));});
"""%v)
print('app',len(a)//1024,'KB',v,len(faces),'font')
