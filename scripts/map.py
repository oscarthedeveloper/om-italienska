# Input: world-atlas 2.0.2 countries-50m.json
import json,sys,math
d=json.load(open(sys.argv[1]))
a,b=d['transform']['scale']
c,e=d['transform']['translate']
arcs=[]
for arc in d['arcs']:
 x=y=0;pts=[]
 for i,j in arc:
  x+=i;y+=j
  pts.append((round(x*a+c,3),round(y*b+e,3)))
 arcs.append(pts)
res=[[],[]]
for g in d['objects']['countries']['geometries']:
 it=g.get('id')=='380'
 for p in ([g['arcs']] if g['type']=='Polygon' else g['arcs']):
  line=[]
  for n in p[0]:
   line.extend(arcs[n] if n>=0 else arcs[~n][::-1])
  if not line:continue
  out=[]
  for x,y in line:
   step=.025 if it else .115 if -15<x<35 and 25<y<60 else .6
   if not out or math.hypot(x-out[-1][0],y-out[-1][1])>step:out.append([x,y])
  if len(out)>2:res[it].append(out+[out[0]])
print([sum(map(len,m)) for m in res])
open('src/design/map.json','w').write(json.dumps(res,separators=(',',':')))
