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
for(let i=0;i<100;i++){init();assert.equal(matches().size,0);drop();land();assert.ok(points>=30)}
tiles.fill(0);tiles[at(4,3)]=2;shift(0,3,true,1);assert.equal(tiles[at(0,3)],2)
shift(0,0,false,2);assert.equal(tiles[at(0,0)],2)
for(let d=0;d<4;d++){dir=d;lane=1;assert.equal(depth(),4);tiles[at(...path(0))]=1;assert.equal(depth(),-1);tiles.fill(0)}
console.log('Passed 480 seam checks, 100 openings, shifts and all directions')
`)
