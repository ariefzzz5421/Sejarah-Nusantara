# Natural Earth coastline and AWS Terrain Tiles, equirectangular plate
import numpy as np,json
from scipy import ndimage as nd
from PIL import Image, ImageDraw
import sys
mobile="mobile" in sys.argv
pixels=22 if mobile else 44
north,south=(15,-20) if mobile else (7,-12)
w,h=56*pixels,(north-south)*pixels
rng=np.random.default_rng(12)
a=np.vstack([np.hstack([np.asarray(Image.open(f'.cache/{x}-{y}.png')).astype(float) for x in range(48,59)]) for y in range(29,36)])
lat,lon=np.mgrid[north:south:h*1j,90:146:w*1j]
z=nd.map_coordinates(a[:,:,0]*256+a[:,:,1]+a[:,:,2]/256-32768,[768-8192/np.pi*np.arcsinh(np.tan(np.radians(lat))), (lon-90)*16384/360],order=1)
mask=Image.new('L',(w,h))
d=ImageDraw.Draw(mask)
for f in json.load(open('.cache/land.json'))['features']:
 geom=f['geometry']
 for poly in geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]:
  for i,ring in enumerate(poly):
   d.polygon([((x-90)*pixels,(north-y)*pixels) for x,y in ring],fill=int(i==0))
m=np.asarray(mask).astype(bool)
distance=nd.distance_transform_edt(~m)
noise=rng.standard_normal(m.shape)
def rgb(r,g,b):return np.array([r,g,b],float)
def dim(x):return x[:,:,None]
sea=rgb(218,228,220)+dim(9*np.exp(-distance/22)+noise*3+nd.gaussian_filter(noise,18)*175-np.minimum(distance/50,1)*4)
for r in [4,9,15,22]:
 sea-=dim(np.exp(-((distance-r)/.8)**2)*(18-r*.6))
sea-=dim(np.exp(-((distance-1)/1.25)**2)*74)
topo=np.maximum(0,z)
y,x=np.gradient(nd.gaussian_filter(topo,.68))
relief=37*np.tanh((x+y)/95)+12*np.tanh((topo-nd.gaussian_filter(topo,4))/90)
t=dim(np.clip((topo/1250)**.55,0,1))
land=rgb(222,211,169)*(1-t)+rgb(140,148,104)*t+dim(relief+noise*6+nd.gaussian_filter(noise,4)*72)
land-=dim(nd.distance_transform_edt(m)<1.1)*37
out=np.where(dim(m),land,sea)
Image.fromarray(out.clip(0,255).astype('uint8')).save('public/small.webp' if mobile else 'public/atlas.webp',quality=91)

