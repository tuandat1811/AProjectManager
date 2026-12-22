const checkoutFrames={
 plan:0,look:1,shift:2,scope:3,coffee:4,job:5,reply:5,break:6,check:7,demo:8,
 lead:9,test:10,risk:11,prep:12,last:13,call:14,fault:15,quiet:16,sign:17
}
const projectFrames={kickoff:0,scout:1,demo:2,change:3,proof:4,crisis:5,followup:6,last:7,launch:8,sign:9}
function dailyArt(state,title){
 const {id,show}=state
 const family={family:show?6:8,weekend:show?11:7,home:9,rest:10}
 let sheet,frame
 if(Object.hasOwn(family,id)){
  sheet='life';frame=family[id]
 }else if(campaign(state)){
  sheet=state.project.kind
  frame=id==='end'?(state.full?10:11):projectFrames[id]
 }else{
  const index=id==='end'?(state.signed?17:12):id==='risk'&&!state.bug?7:checkoutFrames[id]
  sheet=index<12?'checkout':'life'
  frame=index%12
 }
 return `<div class="daily-art art-${sheet}" role="img" aria-label="${escapeName(title)}" style="background-position:${frame%3*50}% ${Math.floor(frame/3)*100/3}%"></div>`
}
