import hashlib,os,json
Q=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(Q))+'/';O=R+'supercorpo/';os.makedirs(O,exist_ok=True)
g=open(R+'gocciolina/index.html').read().split('\n')
fonts='\n'.join(l for l in g if l.startswith('@font-face'))
assert fonts.count('@font-face')==2
f=lambda n:open(Q+'/'+n).read()
html=f'''<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Super Corpo</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#ffe8e1">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Super Corpo">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icona-180.png">
<link rel="icon" href="icona-192.png">
<style>
{fonts}
{f('style.css')}</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="arco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9db3"/><stop offset=".3" stop-color="#ffe08a"/><stop offset=".6" stop-color="#9fe8c8"/><stop offset="1" stop-color="#b3a5ff"/></linearGradient></defs></svg>
<div class="app">
  <header class="top">
    <div class="brand" id="brand"></div>
    <nav class="chapters" id="chapters" aria-label="Capitoli"></nav>
    <div class="tools">
      <div id="extra"></div>
      <button class="iconbtn" id="voiceBtn" aria-pressed="false" hidden></button>
      <button class="iconbtn" id="animBtn" hidden></button>
      <button class="iconbtn" id="resetBtn">Ricomincia</button><span class="ver">versione 3</span>
    </div>
  </header>
  <main class="stage" id="stage"></main>
  <footer class="guide">
    <div class="mascot" id="mascot"></div>
    <div class="bubble"><div id="say" aria-live="polite"></div><button class="btn round" id="listen" aria-label="Ascolta" hidden></button></div>
    <div class="navbtns"><button class="btn" id="prev">Indietro</button><button class="btn primary" id="next">Avanti</button></div>
  </footer>
</div>

<script>
/* spia: se qualcosa si rompe, lo scrive sullo schermo insieme al tipo di iPad */
window.onerror=function(m,f,l){{var g=document.getElementById('guasto');if(!g){{g=document.createElement('div');g.id='guasto';document.body.appendChild(g)}}
g.textContent='Super Corpo si è inceppato. Manda una foto di questa scritta: '+m+' (riga '+l+') '+navigator.userAgent}};
</script>
<script>
(()=>{{
'use strict';
{f('core.js')}
{f('chars.js')}{f('chars2.js')}{f('new.js')}{f('games.js')}
{f('app.js')}}})();
</script>
<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{{}});</script>
</body></html>
'''
open(O+'index.html','w').write(html)
sw=open(R+'gocciolina/sw.js').read()
import re
sw=re.sub(r"gocciolina-[0-9a-f]{8}",'supercorpo-'+hashlib.sha256(html.encode()).hexdigest()[:8],sw).replace("'gocciolina-'","'supercorpo-'")
assert 'gocciolina' not in sw
open(O+'sw.js','w').write(sw)
m=json.load(open(R+'gocciolina/manifest.webmanifest'))
m.update(name='Super Corpo: la squadra dentro di te',short_name='Super Corpo',background_color='#ffe8e1',theme_color='#ffe8e1')
json.dump(m,open(O+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
