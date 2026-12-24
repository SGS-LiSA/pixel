import re,sys
s=open('/t/prova.py').read()
s=s.replace("G=[(0,1),(2,2),(3,3),(4,5),(6,7),(8,8),(9,9)]","G=[(1024,768),(768,1024)]").replace('1100x800x24','1200x1200x24')
i=s.index("        c('POST',s+'/execute/sync',{'script':\"window.GUASTI");j=s.index("        c('DELETE',s)")
s=s[:i]+"""        import base64
        c('POST',s+'/window/rect',{'width':A,'height':B});time.sleep(.5)
        o=[str(c('POST',s+'/execute/sync',{'script':"return innerWidth+'x'+innerHeight",'args':[]}))]
        J='''const st=document.querySelector('#stage'),S=st.getBoundingClientRect(),bad=[];
          st.querySelectorAll('svg,button,h2,h3,p,li,input').forEach(e=>{if(e.closest('#guasto')||e.closest('svg')&&e.tagName!=='svg')return;const r=e.getBoundingClientRect();if(!r.width||!r.height)return;let q=e.parentElement,sc=false;while(q&&q!==st){const o=getComputedStyle(q).overflowY;if(o==='auto'||o==='scroll')sc=true;q=q.parentElement}
            if(e.parentElement.closest('.bench,.scene-wrap')&&e.tagName!=='svg')return;const v=Math.round(Math.max(r.bottom-S.bottom,S.top-r.top,r.right-S.right,S.left-r.left));if(v>3)bad.push((sc?'(scorre) ':'')+(e.id||e.className.baseVal||e.className||e.tagName)+' '+v)});
          const c=document.querySelector('.chap[aria-current]');return {cap:[...document.querySelectorAll('.chap')].indexOf(c),bad:[...new Set(bad)].slice(0,4),pag:document.documentElement.scrollHeight-innerHeight,ult:document.querySelector('#next').disabled}'''
        n=c('POST',s+'/execute/sync',{'script':"return document.querySelectorAll('.chap').length",'args':[]})
        for ch in range(n):
            c('POST',s+'/execute/sync',{'script':"document.querySelectorAll('.chap')[arguments[0]].click()",'args':[ch]})
            for st in range(8):
                time.sleep(.25);v=c('POST',s+'/execute/sync',{'script':J,'args':[]})
                if v['cap']!=ch:break
                if ch==1 and st==0 and 'app' in url:
                    for a in ['H','O','C','N','Na','Cl']:
                        c('POST',s+'/execute/sync',{'script':"document.querySelector('.atom-card[data-s='+arguments[0]+']').click()",'args':[a]});time.sleep(.3)
                        x=c('POST',s+'/execute/sync',{'script':J,'args':[]});o.append(f"atomo {a}: tagliati {x['bad']} pagina {x['pag']}")
                        open(f'/t/at{k}{a}{sys.argv[2]}.png','wb').write(base64.b64decode(c('GET',s+'/screenshot')))
                if v['bad'] or v['pag']>30:o.append(f"{ch}.{st} tagliati {v['bad']} pagina {v['pag']}")
                open(f'/t/p{sys.argv[2]}{k}_{ch}_{st}.png','wb').write(base64.b64decode(c('GET',s+'/screenshot')))
                if v['ult']:break
                c('POST',s+'/execute/sync',{'script':"document.querySelector('#next').click()",'args':[]})
        out[k]=o
"""+s[j:]
exec(s)
