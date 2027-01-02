# Convierte el recorrido real (ruta.pkl, *.json de Overture Maps y el relieve de Terrarium) en datos.js.
import json,math,pickle,random,sys,os,io,urllib.request
import numpy as np,shapely
from PIL import Image
D=sys.argv[1];random.seed(7);rng=np.random.default_rng(7)
E,meta=pickle.load(open(D+'/ruta.pkl','rb'))
LA,LO=43.24,-2.80;KX=111320*math.cos(math.radians(LA));KY=111195
xy=lambda p:((p[0]-LO)*KX,(p[1]-LA)*KY)
line=[xy(E[0][0])]+[xy(e[1]) for e in E]
x0,y0=line[0];line=[(x0,y0+70-i*10) for i in range(7)]+line      # salida: 70 m antes, en Kareaga Goikoa
ax,ay=np.subtract(line[-1],line[-8]);am=math.hypot(ax,ay);bx,by=line[-1];line+=[(bx+ax/am*t,by+ay/am*t) for t in range(10,131,10)]   # patio del caserío
P=np.array(line);seg=np.hypot(*np.diff(P,axis=0).T);keep=np.r_[True,seg>1e-6];P=P[keep];S=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
SAL,GIRO=12150,15440       # entre estos dos puntos la carretera real rodea Amorebieta: se resume en una curva a la izquierda
# nombre, final en metros reales, escala del largo, media anchura, radio minimo
Z=[('kareaga',78,1,6.5,16),('arizgoiti',405,1,6,18),('bares',706,1,4.8,18),('lehendakari',960,1,6,24),('ariz',1168,1,6,30),
 ('enlace',2336,.42,6,45),('a8',11828,.155,10.5,170),('salida',SAL,.5,6.5,46),('subida',17111,.5,7.5,90),
 ('tunel',18587,.2,7,200),('desvio',19315,.4,5.5,34),('bosque',S[-1]-165,.9,4.2,30),('finca',S[-1],1,8,60)]
real=np.arange(0,S[-1],1.0);fac=np.zeros(len(real));zon=np.zeros(len(real),int);a=0
for i,(n,e,f,w,r) in enumerate(Z):
    m=(real>=a)&(real<=e);fac[m]=f;zon[m]=i;a=e
fac[(real>SAL-40)&(real<GIRO)]=.0015
ker=np.exp(-np.linspace(-2,2,61)**2);ker/=ker.sum()
fs=np.convolve(np.pad(fac,30,'edge'),ker,'valid');g=np.r_[0,np.cumsum(fs)[:-1]]
pos=np.c_[np.interp(real,S,P[:,0]),np.interp(real,S,P[:,1])]
L=g[-1];ST=2.0;gs=np.arange(0,L,ST);rs=np.interp(gs,g,real)
dx=np.gradient(pos[:,0]);dy=np.gradient(pos[:,1]);th=np.unwrap(np.arctan2(dy,dx))
k2=np.ones(9)/9;th=np.convolve(np.pad(th,4,'edge'),k2,'valid')
T=np.interp(rs,real,th);zi=np.array([zon[min(int(r),len(zon)-1)] for r in rs])
k=np.diff(T,append=T[-1])/ST;lim=np.array([1/Z[i][4] for i in zi])
bq=np.where(zi==11)[0];k[bq[0]+45:bq[-1]-20]*=.06           # el camino de arboles va en linea recta
for _ in range(6000):
    s=np.convolve(np.pad(k,1,'edge'),[.25,.5,.25],'valid')
    over=np.abs(k)>lim*.97
    if not over.any():break
    w=np.convolve(over,np.ones(9),'same')>0
    fl=np.where(w[:-1]|w[1:],.25*(k[1:]-k[:-1]),0)           # difusion: conserva el giro total
    k=k+np.r_[fl,0]-np.r_[0,fl]
for _ in range(6):k=np.convolve(np.pad(k,1,'edge'),[.25,.5,.25],'valid')
print('radio min por zona',[(Z[i][0],round(1/np.abs(k[zi==i]).max())) for i in range(len(Z))],'largo',round(L))
T=T[0]+np.r_[0,np.cumsum(k)[:-1]]*ST
X=np.r_[0,np.cumsum(np.cos(T))[:-1]]*ST;Y=np.r_[0,np.cumsum(np.sin(T))[:-1]]*ST
half=np.array([Z[i][3] for i in zi]);half=np.convolve(np.pad(half,10,'edge'),np.ones(21)/21,'valid')
# cruces
c=[]
for i in range(0,len(X),5):
    d=np.hypot(X-X[i],Y-Y[i]);j=np.where((d<40)&(np.abs(np.arange(len(X))-i)>110))[0]
    if len(j):c.append((round(gs[i]),round(gs[j[np.argmin(d[j])]]),round(d[j].min())))
print('cercanias',c[:30])
# relieve
os.makedirs(D+'/dem',exist_ok=True)
def tile(z,x,y):
    f=f'{D}/dem/{z}_{x}_{y}.png'
    if not os.path.exists(f):open(f,'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=30).read())
    a=np.asarray(Image.open(f).convert('RGB')).astype(float);return a[...,0]*256+a[...,1]+a[...,2]/256-32768
C={}
def dem(px,py,z):
    lon=px/KX+LO;lat=np.radians(py/KY+LA);n=2**z*256
    u=(lon+180)/360*n;v=(1-np.log(np.tan(lat)+1/np.cos(lat))/math.pi)/2*n
    out=np.zeros(u.shape);iu=u.astype(int);iv=v.astype(int)
    for t in set(zip((iu//256).ravel(),(iv//256).ravel())):
        if (z,)+t not in C:C[(z,)+t]=tile(z,*t)
        m=(iu//256==t[0])&(iv//256==t[1]);out[m]=C[(z,)+t][iv[m]%256,iu[m]%256]
    return out
RX=np.interp(rs,real,pos[:,0]);RY=np.interp(rs,real,pos[:,1]);RT=np.interp(rs,real,th)
H=dem(RX,RY,14)
def sm(a,n):
    w=np.hanning(n*2+3)[1:-1];w/=w.sum();return np.convolve(np.pad(a,n,'edge'),w,'valid')
base=sm(H,30);gr=np.gradient(base)/ST
gm=np.array([{'a8':.035,'enlace':.05,'salida':.05,'tunel':.02}.get(Z[i][0],.09) for i in zi]);gr=sm(np.clip(gr*.75,-gm,gm),25)
Hg=base[0]+np.r_[0,np.cumsum(gr)[:-1]]*ST
OFF=[-170,-90,-45,-20,20,45,90,170];sd=[]
nx,ny=-np.sin(RT),np.cos(RT)             # izquierda positiva
for o in OFF:sd.append(sm(np.clip((dem(RX+nx*o,RY+ny*o,14)-H)*.8,-45,90),14))
sd=np.array(sd)
# cobertura del suelo
def load(t):
    out=[]
    for r in json.load(open(f'{D}/{t}.json')):
        q=shapely.from_wkt(r['g'])
        if 'olygon' in q.geom_type:out.append((shapely.Polygon([xy(p) for p in q.exterior.coords]) if q.geom_type=='Polygon' else shapely.MultiPolygon([shapely.Polygon([xy(p) for p in z.exterior.coords]) for z in q.geoms]),r))
    return out
land=[g for g,r in load('land') if r.get('subtype')=='forest' or r.get('class') in('wood','forest')]
tr=shapely.STRtree(land)
wat=[g for g,r in load('water')];tw=shapely.STRtree(wat)
N10=range(0,len(X),5);cov=[]
for o in (-110,-60,-28,28,60,110):
    row=''
    for i in N10:
        q=shapely.Point(RX[i]+nx[i]*o,RY[i]+ny[i]*o)
        row+='1' if len(tr.query(q,'intersects')) else '3' if len(tw.query(q,'intersects')) else '0'
    cov.append(row)
# edificios
near=shapely.LineString(np.c_[RX,RY]);B=[];used=[]
bl=load('building')
for q,r in bl:
    ce=q.centroid;
    if near.distance(ce)>130 or q.area<35:continue
    ob=q.minimum_rotated_rectangle
    if ob.geom_type!='Polygon':continue
    d=np.hypot(RX-ce.x,RY-ce.y);i=int(d.argmin());zn=Z[zi[i]];lat=(ce.x-RX[i])*nx[i]+(ce.y-RY[i])*ny[i]
    city=zi[i]<=4
    if abs(lat)>(95 if city else 120):continue
    c4=list(ob.exterior.coords);e1=np.subtract(c4[1],c4[0]);e2=np.subtract(c4[2],c4[1])
    w,dp=math.hypot(*e1),math.hypot(*e2);an=math.atan2(e1[1],e1[0])-RT[i]
    fill=q.area/max(ob.area,1)
    if fill<.6:w*=.85;dp*=.85
    if not city:w=min(w,46);dp=min(dp,46)
    fl=r.get('num_floors') or (r.get('height') or 0)/3
    if not fl:fl=(rng.integers(5,8) if q.area>140 else 2) if city else (2 if q.area<450 else 2.6)
    dd=-1 if lat<0 else 1
    ok=False
    for push in range(0,16,3):
        la=lat+dd*push;cx=X[i]-math.sin(T[i])*la;cy=Y[i]+math.cos(T[i])*la;A=an+T[i]
        ux,uy=math.cos(A),math.sin(A)
        rx=(X-cx)*ux+(Y-cy)*uy;ry=-(X-cx)*uy+(Y-cy)*ux
        dist=np.hypot(np.maximum(np.abs(rx)-w/2,0),np.maximum(np.abs(ry)-dp/2,0))-half
        if dist.min()>(2.6 if city else 7):ok=True;break
    if not ok:continue
    rad=.5*min(w,dp)+ .22*max(w,dp)
    if not city and any(math.hypot(cx-u[0],cy-u[1])<rad+u[2]+3 for u in used):continue
    used.append((cx,cy,rad));B.append([round(cx,1),round(cy,1),round(w,1),round(dp,1),round(A%math.pi,2),round(float(fl),1),int(zi[i]),i*2])
# huecos entre fachadas en las calles del centro
for i in range(0,len(X),8):
    z=Z[zi[i]][0]
    if z not in('bares','lehendakari') :continue
    for sd_ in(-1,1):
        wi=15;dp=12;la=sd_*(half[i]+5.2+dp/2);cx=X[i]-math.sin(T[i])*la;cy=Y[i]+math.cos(T[i])*la
        if any(math.hypot(cx-b[0],cy-b[1])<(min(b[2],b[3])/2+.28*max(b[2],b[3])+6.5) for b in B):continue
        if (np.hypot(X-cx,Y-cy)-half).min()<dp/2+3:continue
        B.append([round(cx,1),round(cy,1),wi,dp,round(T[i]%math.pi,2),float(rng.integers(5,8)),int(zi[i]),i*2])
B=[b for b in B if b[7]<L-150]
print('edificios',len(B),{Z[i][0]:sum(b[6]==i for b in B) for i in range(len(Z))})
# horizonte real de montes, cada 400 m
SK=[];az=np.linspace(0,2*math.pi,96,endpoint=False);ds=np.r_[np.arange(500,3000,120),np.arange(3000,14000,300)]
for i in range(0,len(X),200):
    h0=H[i]+2;rot=T[i]-RT[i];A=az[:,None]-rot
    e=np.degrees(np.arctan((dem(RX[i]+np.cos(A)*ds,RY[i]+np.sin(A)*ds,11)-h0)/ds)).max(1);SK.append([round(float(v),1) for v in np.clip(e,.3,18)])
r1=lambda a,n=1:[round(float(v),n) for v in a]
# lugares reales: metro del recorrido y lado (izquierda positiva)
HIT=dict(hospital=(-2.81787,43.22352),repsol=(-2.72937,43.22945),basoa=(-2.88589,43.23656),estrellas=(-2.87961,43.23575),social=(-2.8893,43.23504),iglesia=(-2.8887,43.23568),ayuntamiento=(-2.8915,43.2353),caserio=(-2.71031,43.24934));hi={}
for n,p in HIT.items():
    px,py=xy(p);d=np.hypot(RX-px,RY-py);i=int(d.argmin());hi[n]=[round(float(gs[i])),round(float((px-RX[i])*nx[i]+(py-RY[i])*ny[i]))]
print(hi)
O=dict(hitos=hi,paso=ST,zonas=[[z[0],round(float(gs[zi==i].min()))] for i,z in enumerate(Z)],x=r1(X[::2]),y=r1(Y[::2]),h=r1(Hg[::2]),w=r1(half[::2]),off=OFF,lado=[r1(r[::5],0) for r in sd],suelo=cov,casas=B,montes=SK)
O['lado']=[[int(v) for v in r] for r in O['lado']]
open(sys.argv[2],'w').write('// Generado con datos.py. Mapa: © colaboradores de OpenStreetMap y Overture Maps (ODbL). Relieve: Terrain Tiles (Mapzen).\nexport default '+json.dumps(O,separators=(',',':'))+';\n')
print(O['zonas'],'alt',round(Hg.min()),round(Hg.max()),round(Hg[-1]),os.path.getsize(sys.argv[2]))
