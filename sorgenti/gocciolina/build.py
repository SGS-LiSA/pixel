import re,json,hashlib,os
D=os.path.dirname(os.path.abspath(__file__))+'/';R=os.path.dirname(os.path.dirname(D[:-1]))+'/';A=R+'gocciolina/';os.makedirs(A,exist_ok=True)
s=open(D+'orig.html').read()
def rep(x,y):
    global s
    assert s.count(x)==1,(s.count(x),x[:80]); s=s.replace(x,y)
# --- correzioni
rep('@keyframes spin{to{transform:rotate(360deg)}}','/* la partenza va scritta: senza, Safari 15 (iPad Air 2) legge il giro completo come "fermo" */\n@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}')
rep('@keyframes fall{to{','@keyframes fall{from{transform:translate(0,0) rotate(0deg)}to{')
rep("const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;","""const ridotto=matchMedia('(prefers-reduced-motion: reduce)').matches;
let reduce=ridotto;""")
rep("Object.assign(S,o)}catch(e){}","Object.assign(S,o)}catch(e){}\n/* se l'iPad ha \"Riduci movimento\" acceso, le animazioni partono ferme ma si possono riaccendere con il bottone */\nif(ridotto&&S.anim)reduce=false;document.documentElement.classList.toggle('calmo',reduce);")
i=s.index('@media (prefers-reduced-motion:reduce){');j=s.index('</style>',i)
s=s[:i]+'.calmo *,.calmo *::before,.calmo *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}\n'+s[j:]
rep('<button class="iconbtn" id="resetBtn">','<button class="iconbtn" id="animBtn" hidden></button>\n      <button class="iconbtn" id="resetBtn">')
rep('.atom-big{width:min(330px,60vw);height:auto;max-width:100%}','/* altezza scritta e niente "a capo": Safari 15 altrimenti calcola un riquadro troppo alto e taglia l\'atomo */\n.atom-big{width:min(330px,60vw,42vh);height:min(330px,60vw,42vh);flex:none}\n@media (min-width:641px){.atom-detail .detail-in,.stage .charge-lab{flex-wrap:nowrap}}\n.atom-card{position:relative}.atom-card>svg{width:42px;height:42px;flex:none}.atom-card .seen{position:absolute;top:4px;right:4px}.atom-card .seen svg{width:20px;height:20px;display:block}')
# righe flessibili al posto delle griglie: Safari 15 calcola troppo alte le griglie con colonne 1fr e il fondo finisce tagliato
rep('.atoms-layout{flex:1;display:grid;grid-template-columns:minmax(0,330px) minmax(0,1fr);gap:16px;padding:16px}','.atoms-layout{flex:1;display:flex;gap:16px;padding:16px}\n.atoms-layout>.atom-cards{flex:0 0 330px}.atoms-layout>.atom-detail{flex:1 1 0}')
rep('.lab{flex:1;display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:14px;padding:14px}','.lab{flex:1;display:flex;gap:14px;padding:14px}\n.lab>.missions{flex:0 0 230px;min-width:0}.lab>.bench-wrap{flex:1 1 0}')
rep('.pools{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:14px;align-content:center}','.pools{flex:1;display:flex;gap:12px;padding:14px;align-items:center}\n.pools>.pool{flex:1 1 0}')
rep('.pools{grid-template-columns:minmax(0,1fr)}','.pools{flex-direction:column;align-items:stretch}.pools>.pool{flex:none}')
rep('  .atoms-layout,.lab{grid-template-columns:minmax(0,1fr)}','  .atoms-layout,.lab{flex-direction:column}.atoms-layout>.atom-cards,.lab>.missions{flex:none}.atoms-layout>.atom-detail,.lab>.bench-wrap{flex:1 0 auto}')
# la voce si prepara dopo i giochi e non può bloccarli
rep("v=>v.lang&&","v=>v.name&&v.lang&&")
i=s.index('if(canSpeak){\n');j=s.index("$('#resetBtn').onclick",i);voce=s[i:j];s=s[:i]+s[j:]
rep("renderMedals();\ngo(S.ch,S.step);\n","""if(ridotto){const b=$('#animBtn');b.hidden=false;b.textContent='Animazioni '+(reduce?'no':'sì');b.setAttribute('aria-pressed',reduce?'false':'true');b.onclick=()=>{S.anim=reduce;save();location.reload()}}
renderMedals();
go(S.ch,S.step);
"""+voce.replace('if(canSpeak){\n','if(canSpeak)try{\n',1).rstrip()+'catch(e){}\n')
# --- app
b=open(R+'index.html').read();ff='\n'.join(re.findall(r'@font-face\{.*?\}',b,re.S));assert ff.count('@font-face')==2
i=s.index('<title>');s='<!doctype html>\n<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+s[i:]
s=re.sub(r'<link rel="(?:preconnect|stylesheet)"[^>]*>\n','',s);s=re.sub(r'<meta name="claude:[^>]*>\n','',s)
rep('<title>Il viaggio di Gocciolina</title>\n','''<title>Gocciolina</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#dcefff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Gocciolina">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icona-180.png">
<link rel="icon" href="icona-192.png">
<style>body{margin:0}</style>
''')
rep('<style>\n/* Libro','<style>\n'+ff+'\n/* Libro')
rep('</style>\n\n<svg width="0"','''.ver{font-size:14px;color:var(--ink2)}
.app{padding-top:max(12px,env(safe-area-inset-top,0px));padding-bottom:max(12px,env(safe-area-inset-bottom,0px))}
@media (min-width:821px) and (max-height:740px){.app{gap:8px;padding-top:max(8px,env(safe-area-inset-top,0px));padding-bottom:max(8px,env(safe-area-inset-bottom,0px))}.stage{min-height:360px}.scene-wrap{min-height:260px}.bench{min-height:240px}.top{gap:6px 12px}.lens{width:min(300px,70vw)}}
#guasto{position:fixed;left:12px;right:12px;bottom:12px;z-index:99;background:#1f2a44;color:#fff;border-radius:14px;padding:12px 16px;font-size:15px}
</style></head><body>

<svg width="0"''')
rep('<span>Ricomincia</span></button>','<span>Ricomincia</span></button><span class="ver">versione 2</span>')
rep('<script>\n(()=>{','''<script>
/* spia: se qualcosa si rompe, lo scrive sullo schermo insieme al tipo di iPad */
window.onerror=function(m,f,l){var g=document.getElementById('guasto');if(!g){g=document.createElement('div');g.id='guasto';document.body.appendChild(g)}
g.textContent='Gocciolina si è inceppata. Manda una foto di questa scritta: '+m+' (riga '+l+') '+navigator.userAgent};
</script>
<script>
(()=>{''')
rep('</body>',"<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});</script>\n</body>")
assert 'https://' not in s and 'claude' not in s.lower()
open(A+'index.html','w').write(s)
m=json.load(open(R+'manifest.webmanifest'));m.update(name='Il viaggio di Gocciolina',short_name='Gocciolina',background_color='#dcefff',theme_color='#dcefff');json.dump(m,open(A+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
v=hashlib.sha1(s.encode()).hexdigest()[:8]
w=open(R+'sw.js').read();w=re.sub(r"'pixel-\w{8}'",f"'gocciolina-{v}'",w).replace("startsWith('pixel-')","startsWith('gocciolina-')");assert 'pixel' not in w
open(A+'sw.js','w').write(w);print('app',len(s)//1024,'KB',v)
