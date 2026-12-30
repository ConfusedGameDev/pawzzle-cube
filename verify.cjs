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
tiles.fill(0);tiles[at(4,3)]=2;shift(0,3,true,1);assert.equal(tiles[at(0,3)],2)
shift(0,0,false,2);assert.equal(tiles[at(0,0)],2)
for(let d=0;d<4;d++){dir=d;lane=1;assert.equal(depth(),4);tiles[at(...path(0))]=1;assert.equal(depth(),-1);tiles.fill(0)}
console.log('Passed 480 seam checks, 100 openings, shifts and all directions')
`)
