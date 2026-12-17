from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import urllib.request as u,time
root=Path('.cache');root.mkdir(exist_ok=True)
def get(pair):
 x,y=pair
 p=root/f'{x}-{y}.png'
 for i in range(4):
  try:
   if not p.exists():u.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/6/{x}/{y}.png',p)
   return
  except Exception as e:time.sleep(1)
 print(pair,'failed')
with ThreadPoolExecutor(12) as t:list(t.map(get,[(x,y) for x in range(48,59) for y in range(29,36)]))
if not (root/'land.json').exists():u.urlretrieve('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',root/'land.json')
