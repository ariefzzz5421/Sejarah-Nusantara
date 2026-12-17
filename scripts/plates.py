"""Build chapter relief plates using the same geographic sources as the atlas."""
import json, math
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlretrieve
from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage as nd
plates=json.load(open('src/data/plates.json'))
cache=Path('.cache')
out=Path('public/maps')
out.mkdir(exist_ok=True)
rings=[]
for f in json.load(open(cache/'land.json'))['features']:
 g=f['geometry']
 for poly in g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]:
  for i,r in enumerate(poly):
   a=np.array(r)
   if a[:,0].max()>3 and a[:,0].min()<150:
    rings.append((i,a,a.min(0),a.max(0)))
def tile(k):
 z,x,y=k
 dest=cache/f'plate-{z}-{x}-{y}.png'
 if z==6 and (cache/f'{x}-{y}.png').exists():dest=cache/f'{x}-{y}.png'
 if not dest.exists():
  for _ in range(3):
   try:
    urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',dest)
    break
   except OSError:pass
 return np.asarray(Image.open(dest).convert('RGB')).astype(float)
def render(name,geo,pool):
 lon,lat,span=geo
 w,h=1080,720
 z=min(13,max(6,round(math.log2(1050/span))))
 n=2**z
 left,top=lon-span/2,lat+span/3
 ys,xs=np.mgrid[0:h,0:w]
 u=(180+left+xs*span/w)*n/360
 v=n*(.5-np.arcsinh(np.tan(np.radians(top-ys*span/w)))/(2*np.pi))
 x0,y0=int(u.min()),int(v.min())
 cols=range(x0,int(u.max())+1)
 rows=range(y0,int(v.max())+1)
 it=iter(pool.map(tile,[(z,x,y) for y in rows for x in cols]))
 a=np.vstack([np.hstack([next(it) for x in cols]) for y in rows])
 elev=nd.map_coordinates(a[:,:,0]*256+a[:,:,1]+a[:,:,2]/256-32768,[(v-y0)*256,(u-x0)*256],order=1,mode='nearest')
 mask=Image.new('L',(w,h));d=ImageDraw.Draw(mask)
 for i,ring,lo,hi in rings:
  if lo[0]>left+span or hi[0]<left or lo[1]>top or hi[1]<top-span*2/3:continue
  d.polygon(((ring-[left,top])*[w/span,-w/span]).flatten().tolist(),fill=int(i==0))
 m=np.asarray(mask).astype(bool)
 dist=nd.distance_transform_edt(~m)
 t=np.clip(elev,0,4000)
 y,x=np.gradient(nd.gaussian_filter(t,1.45))
 noise=np.random.default_rng(5).normal(0,5,t.shape)
 grain=noise+nd.gaussian_filter(noise,14)*56
 sea=np.array([192,213,206])+ (grain+11*np.cos(dist/3)*np.exp(-dist/24)-82*(dist<2))[:,:,None]
 relief=38*np.tanh((x+y)/max(2,min(42,np.std(x))))+12*np.tanh((t-nd.gaussian_filter(t,6))/55)
 contour=(nd.gaussian_filter(t,2)%140<6)&(t>80)
 land=np.array([241,225,187])+(grain+relief-54*np.minimum(1,t/1300)**.59-20*contour-38*(nd.distance_transform_edt(m)<2))[:,:,None]
 img=np.where(m[:,:,None],land,sea)
 Image.fromarray(np.uint8(np.clip(img,0,255))).save(out/(name+'.webp'),quality=87)
 print(name,flush=True)
with ThreadPoolExecutor(9) as pool:
 for name,geo in plates.items():
  if not (out/(name+'.webp')).exists():
   try:render(name,geo,pool)
   except Exception as e:print(name,e,flush=True)

