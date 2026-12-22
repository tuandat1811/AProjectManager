const game=document.querySelector('main'), lobby=el('lobby')
function home(){
 el('opening').hidden=true
 pop.close()
 game.hidden=true;lobby.hidden=false;el('bar').hidden=false;el('bar').append(el('full'))
 const hand=read('hand')
 lobby.innerHTML=`<div class="cover">
 <small>PROJECT MANAGER RPG</small>
 <h1>Mercury</h1>
 <div class="glass">
 ${s?`<div class="resume">${s.intro!=null?'Mở đầu · '+opening[s.intro][2]:s.project?.step===-1?'Đang chọn hợp đồng':s.id==='setup'?projectName()+' · Khởi tạo '+(s.project.step+1)+'/5':s.id==='end'?'Đã kết thúc · '+endingTitle(s):'Tuần '+s.week+' · '+s.time+' · '+Math.floor(s.p)+'% tiến độ'}</div>`:''}
 <div class="actions">
 ${s?`<button class="gold" onclick="render()">${icon('play')} <kbd>1</kbd> ${s.id==='end'?'Xem kết quả':'Tiếp tục'}</button>`:''}
 <button class="${s?'':'gold'}" onclick="newRun()">${icon('star')} <kbd>${s?2:1}</kbd> Chơi mới</button>
 ${hand?`<button onclick="loadHand()">${icon('load')} Tải bản lưu · ${hand.week?'Tuần '+hand.week:'Khởi tạo'}</button>`:''}
 </div></div>
 <div class="hint">15–20 phút　 ·　 Tự lưu trên thiết bị</div></div>`
 scrollTo(0,0)
}
function newRun(){if(!s||confirm('Chơi mới sẽ thay bản tự lưu. Bản lưu tay vẫn được giữ. Tiếp tục?'))fresh()}
function loadHand(){if(!s){s=read('hand');if(s){save();render()}}else restore('hand')}
function manual(){
 if(read('hand')&&!confirm('Ghi đè bản lưu tay?'))return
 if(save('hand')){
 el('load').hidden=false
 el('status').textContent='Đã lưu'
 setTimeout(()=>el('status').textContent='',2000)
 }
}
async function fullscreen(){
 try{if(document.fullscreenElement)await document.exitFullscreen()
 else await document.documentElement.requestFullscreen()}
 catch{el('full').hidden=true}
}
el('full').hidden=!document.fullscreenEnabled
function updateFull(){
 const full=el('full'), active=document.fullscreenElement
 full.setAttribute('aria-label',(active?'Thu nhỏ':'Toàn màn hình')+' (F)')
 full.innerHTML=icon(active?'shrink':'expand')
}
updateFull()
document.addEventListener('fullscreenchange',updateFull)
document.addEventListener('keydown',e=>{
 if(e.target.closest('input,textarea,select'))return
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||pop.open)return
 const k=e.key.toLowerCase()
 if(k==='f'&&!el('full').hidden)fullscreen()
 if(!lobby.hidden){
 if(k==='1')s?render():fresh()
 if(k==='2'&&s)newRun()
 }else if(k==='escape'&&!document.fullscreenElement)home()
 else if(s.intro!=null){
  if(e.target.tagName==='BUTTON'&&(k==='enter'||k===' '))return
  if(k==='1'||(s.intro!==1&&(k==='enter'||k===' '))){e.preventDefault();advanceOpening(true)}
  else if(k==='2'&&s.intro===1)advanceOpening(false)
 }
 else if(k==='m')panel('menu')
 else if(s.id!=='setup'&&!s.feedback&&/^[1-4]$/.test(k))choose(Number(k)-1)
})
home()
