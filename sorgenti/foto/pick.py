from PIL import Image,ImageDraw
import csv,base64,io,json,os
# nome, IA, vera, ritaglio della vera (centro x, centro y, lato) in frazioni del lato corto; None = tutta su bianco
P=[('orologio','409_1','0cf1810cce054319',(.6,.5,1)),('tazza','504_1','c88aa18f9fffa58d',(.5,.5,1)),('telecomando','761_2','fa50309ada7120e0',None),('libri','453_1','2310a9d90806ca38',(.5,.5,1)),
('mongolfiera','417_5','5cf7d26c6086634c',(.5,0,.78)),('pizza','963_1','a6d31d4df7e598f0',(.5,.5,1)),('arancia','950_3','79f629405dd16464',(.5,.5,1)),('montagna','970_2','80ef414438fefa65',(.5,.45,1))]
M={r['ImageID']:r for r in csv.DictReader(open('img.csv'))};out=[];S=Image.new('RGB',(8*300,600));N=440
for i,(n,g,r,c) in enumerate(P):
    a=Image.open(f'gen/{g}.png').convert('RGB').resize((N,N),Image.LANCZOS);b=Image.open(f'real/{r}.png').convert('RGB')
    if c:
        W,H=b.size;L=min(W,H)*c[2];x=min(max(c[0]*W-L/2,0),W-L);y=min(max(c[1]*H-L/2,0),H-L);b=b.resize((N,N),Image.LANCZOS,(x,y,x+L,y+L))
    else:
        L=max(b.size);q=Image.new('RGB',(L,L),b.getpixel((3,3)));q.paste(b,((L-b.width)//2,(L-b.height)//2));b=q.resize((N,N),Image.LANCZOS)
    f=[]
    for im in(b,a):
        o=io.BytesIO();im.save(o,'JPEG',quality=78,optimize=True,progressive=True);f.append(base64.b64encode(o.getvalue()).decode())
    m=M[r];out.append(dict(n=n,vera=f[0],ia=f[1],autore=m['Author'],lic=m['License'],url=m['OriginalLandingURL'],titolo=m['Title']))
    print(n,m['Author'],'|',m['License'],'|',m['Title'],'|',len(f[0])//1365,len(f[1])//1365)
    S.paste(b.resize((300,300)),(i*300,0));S.paste(a.resize((300,300)),(i*300,300))
S.save('coppie.png');json.dump(out,open('../pixel/foto.json','w'),ensure_ascii=False)
