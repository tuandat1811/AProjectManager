const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
require('./build.cjs')
const nodes={},storage=new Map()
function node(id){
 return nodes[id]??={dataset:{},classList:{add(){},remove(){},toggle(){}},append(){},parentElement:{},setAttribute(){},close(){},showModal(){}}
}
const context={assert,document:{getElementById:node,querySelector:node,addEventListener(){}},localStorage:storage,scrollTo(){},innerWidth:1200}
storage.getItem=storage.get
storage.setItem=storage.set
const scripts=Array.from(fs.readFileSync('Mercury.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1])
vm.runInNewContext(scripts.join('\n')+`
fresh(42)
assert.equal(s.intro,0)
advanceOpening()
advanceOpening(false)
s=read('auto');render()
assert.equal(s.intro,2)
assert.equal(s.circle,false)
while(s.intro!=null)advanceOpening()
assert.equal(s.project.step,-1)
const outcomes={}
const submit=()=>advanceSetup({preventDefault(){}})
for(const kind of Object.keys(contracts))for(let mask=0;mask<32;mask++){
 fresh(mask);finishOpening()
 assert.equal(s.project.step,-1)
 s=read('auto')
 selectContract(kind)
 backToContracts()
 selectContract(kind)
 assert.equal(s.id,'setup')
 draft('name','A <B> & "C"')
 for(const [j,key] of Object.keys(fields).entries())draft(key,(mask>>j)&1)
 for(let i=0;i<5;i++){
  assert.equal(s.project.step,i)
  assert.equal(s.week,0)
  assert.equal(el('hud').innerHTML,'')
  s=read('auto');render()
  assert(!el('story').innerHTML.includes('<B>'))
  submit()
 }
 assert.equal(s.id,kind==='checkout'?'plan':'kickoff')
 assert(s.project.signed)
 assert(el('hud').innerHTML.includes('<progress'))
 assert.equal(s.b,funds(s.project).net)
 assert.equal(s.week,1)
 panel('info')
 assert(pop.innerHTML.includes('A &#60;B&#62;'))
 while(s.id!=='end'){
  render()
  assert(el('story').innerHTML.includes('daily-art'))
  assert(!el('story').innerHTML.includes('NaN'))
  const a=scene(s)
  if(kind!=='checkout')assert(!/Emily|máy in|quầy|phiếu đỏ|bếp/i.test(a.body+JSON.stringify(a.options)),s.id)
  for(const o of a.options)assert(icons[o[3]])
  assert(a.options.length)
  const before=s.b, choice=mask%a.options.length
  decide(s,choice)
  if(kind!=='checkout'){
   if(s.id==='sign')assert.equal(s.b-before,s.full&&kind!=='stage'?contracts[kind].bonus:0)
   if(kind==='stage'&&s.id==='demo')assert.equal(s.b-before,choice===0?900:0)
   save();s=read('auto');render()
   assert.equal(s.project.kind,kind)
  }
  next(s)
  assert(s.b>=0)
 }
 render()
 if(kind!=='checkout'){
  assert(!/Emily|máy in|quầy|phiếu đỏ|bếp/i.test(el('story').innerHTML))
  if(!outcomes[kind])outcomes[kind]=new Set()
  outcomes[kind].add(result(s))
 }
}
for(const kind of ['stage','archive','route']){
 fresh(10);finishOpening();selectContract(kind)
 for(let i=0;i<5;i++)submit()
 while(s.id!=='sign'){
  const opts=scene(s).options
  decide(s,s.id==='last'||s.id==='proof'||s.id==='demo'?opts.length-1:0)
  next(s)
 }
 s[contracts[kind].proofKey]=false
 assert(!scene(s).options[0][2].full)
 decide(s,0);next(s)
 assert.equal(result(s),'Partial Success')
 assert(outcomes[kind].has('Failure'))
 assert(outcomes[kind].has('Success')||outcomes[kind].has('Outstanding'))
}
for(const flags of [{signed:false},{signed:true,full:false},{signed:true,full:true,p:100,q:80,m:50},{signed:true,full:true,p:100,q:80,m:90,chain:true,late:false,waste:false,broken:false}]){
 Object.assign(s,flags)
 render()
 assert(el('story').innerHTML.includes('<h1>'+endingTitle(s)+'</h1>'))
 home()
 assert(lobby.innerHTML.includes(endingTitle(s)))
}
s=start(123);next(s);save();s=read('auto');render()
assert.equal(projectName(),'Mercury')
`,context)
console.log('128 project configurations and legacy save passed')
