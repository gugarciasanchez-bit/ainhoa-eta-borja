import sys,time,json,os,pyarrow.dataset as ds,pyarrow.compute as pc,shapely
from pyarrow import fs
theme,t=sys.argv[1:]
s=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=os.environ.get('HTTPS_PROXY'),**({'tls_ca_file_path':os.environ['SSL_CERT_FILE']} if os.environ.get('SSL_CERT_FILE') else {}))
t0=time.time()
d=ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme={theme}/type={t}/',filesystem=s,format='parquet')
f=lambda *k:pc.field('bbox',*k)
flt=(f('xmin')<-2.66)&(f('xmax')>-2.92)&(f('ymin')<43.30)&(f('ymax')>43.19)
want=['names','class','subtype','height','num_floors','roof_shape','geometry','road_flags','level_rules','width_rules','speed_limits','routes','access_restrictions','surface','road_surface','facade_color','roof_color','categories','level']
cols=[c for c in want if c in d.schema.names]
tb=d.scanner(columns=cols,filter=flt,batch_readahead=2,fragment_readahead=32).to_table()
out=[]
for r in tb.to_pylist():
    r['g']=shapely.from_wkb(r.pop('geometry')).wkt; out.append(r)
json.dump(out,open(t+'.json','w'),default=str);print(t,len(out),round(time.time()-t0))
