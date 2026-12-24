import json,sys,time,re
src=open('/t/full.py').read()
port,x,y,mode=sys.argv[2],sys.argv[3],sys.argv[4],sys.argv[5]
J=open('/t/gioca7.js').read()
src=src.replace('4478',port).replace("glob.glob('/usr/lib","glob.glob('/usr/lib")
cut=src.index("    s='/session/'")
body=src[cut:]
if mode=='7':
    body=body[:body.index("    open('/t/f0.png'")]+f"""    c('POST',s+'/window/rect',{{'width':{x},'height':{y}}});time.sleep(.5)
    c('POST',s+'/execute/sync',{{'script':JJ+';return 1','args':[]}})
    for _ in range(75):
        time.sleep(1);L=c('POST',s+'/execute/sync',{{'script':'return window.__log||null','args':[]}})
        if L:break
    print(c('POST',s+'/execute/sync',{{'script':'return innerWidth+"x"+innerHeight+" "+navigator.userAgent.slice(-28)','args':[]}}));print('\\n'.join(L or ['NON FINITO']))
    for ch,st in ((5,1),(7,2),(8,2),(10,0),(10,1)):
        c('POST',s+'/execute/sync',{{'script':f"document.querySelectorAll('.chap')[{{ch}}].click();for(let i=0;i<{{st}};i++)document.querySelector('#next').click();return 1",'args':[]}});time.sleep(.5)
        open(f'/t/s7/w{x}_{{ch}}_{{st}}.png','wb').write(base64.b64decode(c('GET',s+'/screenshot')))
    c('DELETE',s)
finally:d.terminate()
"""
exec(compile(src[:cut]+body,'x','exec'),{'__name__':'__main__','JJ':J})
