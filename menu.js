const game=document.querySelector('main'), lobby=el('lobby')
function home(){
 pop.close()
 game.hidden=true;lobby.hidden=false;el('tools').hidden=true
 const hand=read('hand')
 lobby.innerHTML=`<div class="cover">
 <small>PROJECT MANAGER RPG</small>
 <h1>Mercury</h1>
 <div class="glass">
 <small>Dự án 01　 /　 3 tuần</small>
 <h2>Chỗ ngồi hàng ghế thứ ba</h2>
 <p>Buổi chạy thử đầu tiên ở cửa hàng. Một lời hứa với con gái. Bạn sẽ xoay xở thế nào khi cả hai cùng cần bạn vào sáng thứ Bảy?</p>
 ${s?`<div class="resume">${s.id==='end'?'Đã kết thúc · '+result(s):'Tuần '+s.week+' · '+s.time+' · '+Math.floor(s.p)+'% tiến độ'}</div>`:''}
 <div class="actions">
 ${s?`<button class="gold" onclick="render()"><kbd>1</kbd> ${s.id==='end'?'Xem kết quả':'Tiếp tục'}</button>`:''}
 <button class="${s?'':'gold'}" onclick="newRun()"><kbd>${s?2:1}</kbd> Chơi mới</button>
 ${hand?`<button onclick="loadHand()">Tải bản lưu · Tuần ${hand.week}</button>`:''}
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
document.addEventListener('fullscreenchange',()=>el('fsText').textContent=document.fullscreenElement?'Thu nhỏ':'Toàn màn hình')
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||pop.open)return
 const k=e.key.toLowerCase()
 if(k==='f'&&!el('full').hidden)fullscreen()
 if(!lobby.hidden){
 if(k==='1')s?render():fresh()
 if(k==='2'&&s)newRun()
 }else if(k==='escape'&&!document.fullscreenElement)home()
 else if(k==='m')panel('menu')
 else if(!s.feedback&&/^[1-4]$/.test(k))choose(Number(k)-1)
})
home()
