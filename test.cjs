const {start,scene,decide,next,result,forecast}=require('./engine.js')
const assert=require('node:assert/strict')
const totals={},visits=new Set()
let r=42
function run(seed,route){
 let s=start(seed);next(s)
 assert.equal(forecast(s),100)
 while(s.id!=='end'){
 const a=scene(s)
 assert(a.options.length>=2&&a.options.length<=4)
 const n=route?route[s.history.length]:Math.floor(((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296)*a.options.length)
 visits.add(s.id)
 decide(s,n)
 const copy=JSON.parse(JSON.stringify(s))
 decide(s,n);assert.deepEqual(s,copy)
 assert(s.b>=0)
 next(copy);next(s);assert.deepEqual(s,copy)
 assert(s.history.length<=18)
 }
 if(s.debt)assert(s.present)
 if(s.broken)assert(s.debt)
 totals[result(s)]=(totals[result(s)]||0)+1
}
for(let i=0;i<2000;i++)run(Math.imul(i,2654435761)>>>0)
assert.equal(Object.keys(totals).length,4)
console.log(totals,visits)
