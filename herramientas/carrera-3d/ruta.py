import json,shapely,math,heapq,collections,pickle
nm=lambda r:(r.get('names') or {}).get('primary') or ''
K=math.cos(math.radians(43.24))
def dist(a,b):return math.hypot((a[0]-b[0])*K*111320,(a[1]-b[1])*111195)
SP=dict(motorway=115,trunk=80,primary=55,secondary=50,tertiary=42,unclassified=32,residential=25,living_street=15,pedestrian=18,service=12,unknown=12)
G=collections.defaultdict(list);meta=[]
for r in json.load(open('segment.json')):
    if r['class'] not in SP or r['subtype']!='road':continue
    pts=list(shapely.from_wkt(r['g']).coords);fw=bw=True
    for a in r.get('access_restrictions') or []:
        w=a.get('when') or {}
        if a['access_type']!='denied' or w.get('during') or w.get('mode') or w.get('using') or w.get('recognized') or w.get('vehicle'):continue
        if w.get('heading')=='backward':bw=False
        elif w.get('heading')=='forward':fw=False
    city=pts[0][0]<-2.879
    if -2.7125<pts[0][0]<-2.704 and 43.2425<pts[0][1]<43.2475: fw=bw=True
    if city and r['class']!='motorway' and r['class']!='trunk': fw=bw=True
    fl=','.join(v for f in r.get('road_flags') or [] for v in f['values'])
    rt=','.join(str(x.get('ref')) for x in r.get('routes') or [] if x.get('ref'))
    meta.append((r['class'],nm(r),fl,rt));m=len(meta)-1
    for a,b in zip(pts,pts[1:]):
        d=dist(a,b);t=d/SP[r['class']]*3.6
        if fw:G[a].append((b,t,d,m))
        if bw:G[b].append((a,t,d,m))
def near(p):return min((n for n in G if G[n]),key=lambda n:dist(n,p))
def path(a,b):
    D={a:0};P={};q=[(0,a)]
    while q:
        t,u=heapq.heappop(q)
        if u==b:break
        if t>D[u]:continue
        for v,w,d,m in G[u]:
            if t+w<D.get(v,1e18):D[v]=t+w;P[v]=(u,d,m);heapq.heappush(q,(t+w,v))
    out=[];u=b
    while u!=a:
        v=u;u,d,m=P[u];out.append((u,v,d,m))
    return out[::-1]
WP=[(-2.89127,43.2353),(-2.8907,43.23528),(-2.8880,43.2355),(-2.88665,43.2365),(-2.8815,43.23609),(-2.8802,43.23576)]
# AP-8 hasta la salida; a la izquierda por la BI-635 (gasolinera), tunel de Urdinbide y el camino recto de Agirre auzoa
WP+=[(-2.73981,43.22659),(-2.71997,43.23778),(-2.69916,43.24943),(-2.710769,43.249204)]
E=[]
N=[near(p) for p in WP]
for a,b in zip(N,N[1:]):E+=path(a,b)
pickle.dump((E,meta),open('ruta.pkl','wb'))
run=[];tot=0
for u,v,d,m in E:
    if not run or run[-1][0]!=meta[m]:run.append([meta[m],0,u])
    run[-1][1]+=d;tot+=d
print(round(tot));[print(round(x[1]),x[0],[round(c,5) for c in x[2]]) for x in run]
