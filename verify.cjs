const assert=require('node:assert/strict')
const code=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const element=new Proxy({getContext:()=>element,style:{},animate(){},showModal(){}},{get:(t,k)=>t[k]??(()=>{})})
const document={querySelector:()=>element,querySelectorAll:()=>[]},innerWidth=390,innerHeight=844,requestAnimationFrame=()=>{}
element.open=false
eval(code+`
render(0)
let all=[front]
for(let f of all)for(let d=0;d<4;d++){
 let next=turn(f,d)
 if(!all.some(k=>k.join()==next.join()))all.push(next)
 assert.deepEqual(turn(next,(d+2)%4),f)
 for(let i=0;i<5;i++){
 tiles.fill(0);dir=d;lane=i
 tiles[id(f,...path(0))]=tiles[id(f,...path(1))]=tiles[id(next,...path(4))]=1
 assert.equal(matches().size,3)
 }
}
assert.equal(all.length,24)
for(let v of all){
 assert.equal(new Set(surfaces.map(s=>surface(v,s)[0])).size,6)
 for(let d=0;d<4;d++){
 let side=surfaces[d+1]
 assert.deepEqual(surface(v,side),turn(v,d))
 side.forEach((k,i)=>vector(axes(d,1),k).forEach((value,j)=>assert.ok(Math.abs(value-camera[[2,0,1][i]][j])<1e-8)))
 }
}
for(let s of [front,surfaces[2],surfaces[3]]){
 let [n,x,y]=s.map(k=>vector(camera,k))
 for(let i=-200;i<=200;i+=100)for(let j=-200;j<=200;j+=100){
 let screen=[366,330].map((a,k)=>a+.91*(270*n[k]+i*x[k]+j*y[k]))
 let [u,v]=localPoint(...screen,s)
 assert.ok(Math.abs(u-350-i)<1e-8&&Math.abs(v-350-j)<1e-8)
 }
}
for(let i=0;i<100;i++){init();assert.equal(matches().size,0);drop();land();assert.ok(points>=30)}
for(let v of all)for(let h of [true,false])for(let laneIndex=0;laneIndex<5;laneIndex++){
 view=v
 let expected=[],face=v
 for(let j=0;j<4;j++){
 for(let i=0;i<5;i++)expected.push(h?id(face,i,laneIndex):id(face,laneIndex,i))
 face=turn(face,h?2:3)
 }
 assert.deepEqual(beltFor(laneIndex,laneIndex,h),expected)
 for(let n of [-5,-2,-1,1,2,5,20]){
 tiles=Array.from({length:150},(_,i)=>i+1)
 let after=tiles.slice()
 expected.forEach((key,i)=>after[expected[(i+n+20)%20]]=tiles[key])
 shift(laneIndex,laneIndex,h,n)
 assert.deepEqual(tiles,after)
 }
}
view=front
for(let axis of ["x","y"])for(let delta of [-220,-50,55,140]){
 tiles.fill(1);drag={axis,delta,x:2,y:2,keys:beltFor(2,2,axis==="x")};render(0);drag=null
}
tiles.fill(0)
let right=turn(view,2)
tiles[id(right,0,0)]=tiles[id(right,0,2)]=tiles[at(4,1)]=2
points=0;shift(0,1,true,1);assert.equal(points,30);assert.ok(!tiles.some(Boolean))
tiles[id(right,0,0)]=tiles[id(right,1,0)]=tiles[at(4,1)]=1
points=0;shift(4,1,false,-1);assert.equal(points,60);assert.ok(!tiles.some(Boolean))
for(let d=0;d<4;d++){dir=d;lane=1;assert.equal(depth(),4);tiles[at(...path(0))]=1;assert.equal(depth(),-1);tiles.fill(0)}
console.log('Passed 1,680 belt shifts, hidden and corner clears, 480 seam checks, 100 openings, shifts and all directions')
`)
