const el=id=>document.getElementById(id),pop=el('pop'),prefix='mercury.1.'
const roles={Richard:'Nhà tài trợ',Emily:'Đại diện khách hàng',Sarah:'QA Lead',Michael:'Technical Lead',Sam:'Bạn đời',Mia:'Con gái'}
const locations={office:'Văn phòng',store:'Quầy thanh toán',home:'Ở nhà',hall:'Hội trường',park:'Công viên'}
function read(slot){
 try{const v=JSON.parse(localStorage.getItem(prefix+slot))
 if(v&&Array.isArray(v.history)&&v.queue&&Number.isInteger(v.seed)&&(v.id==='end'||scene(v)))return v}catch{}
}
function save(slot='auto'){
 try{localStorage.setItem(prefix+slot,JSON.stringify(s));el('warn').textContent='';return true}
 catch{el('warn').textContent='Chưa lưu được. Phiên hiện tại vẫn tiếp tục.'}}
let s=read('auto'),lock=0
function fresh(seed=crypto.getRandomValues(new Uint32Array(1))[0]){
 s=start(seed);next(s);save();render()
}
function btn(label,action){return `<button class="primary" onclick="${action}">${label}　→</button>`}
function choose(i){
 if(pop.open||performance.now()<lock)return
 if(!s.feedback&&s.id!=='end'){
 const o=scene(s).options[i]
 if(!o)return
 if((o[2].promise||o[2].debt||o[2].broken)&&!confirm(o[0]+'?'))return
 decide(s,i)
 }else if(s.feedback)next(s)
 lock=performance.now()+300;save();render()
}
function render(){ game.hidden=false;lobby.hidden=true;el('tools').hidden=false;el('load').hidden=!read('hand');
 const end=s.id==='end',a=end?{place:'office'}:scene(s)
 let place=a.place
 if(place==='hall'&&!s.show)place='park'
 el('hud').innerHTML=[['Tuần '+s.week,s.time],['Hạn',s.d===15?'Hôm nay':(15-s.d)+' ngày làm'],['Tiến độ',Math.floor(s.p)+'%'],['Ngân sách',s.b/100+'%']].map(([k,v])=>`<div><small>${k}</small>${v}</div>`).join('')
 desk(a,place)
 const note=t=>`<div class="note">${t}</div>`
 const forecastText=forecast(s)<100?'Dự kiến '+forecast(s)+'% khi chạy thử. Cần thêm tiến độ.':''
 const morning=['fault','quiet','call'].includes(s.id)
 let html
 if(end){
 let reason=!s.signed?'Emily hoãn ký để đối soát.':s.p<100?'Chưa hoàn thành toàn bộ công việc.':s.q<65?'Chất lượng chưa đạt 65.':!s.full?'Một quầy được phép chạy giới hạn.':'Emily xác nhận toàn bộ luồng thanh toán và hủy đơn.'
 if(s.waste)reason+=' Ba món đã bị nấu thừa.'
 if(s.late)reason+=' Quầy mở trễ.'
 if(s.m<65)reason+=' Tinh thần đội dưới 65.'
 html=`<div class="tag">Kết thúc Mercury · ${s.history.length} quyết định</div><h1>${result(s)}</h1><p>${reason}</p>${note(familyText(s))}<p>${s.broken?'Sarah rút khỏi ca tự nguyện vì bạn thất hứa.':s.debt?'Sarah đã được nghỉ như bạn hứa.':s.trained?'Michael đã có thể chủ trì ca trực.':'Nhóm gửi lại hồ sơ bàn giao.'} ${s.job?'Tuần tới bạn có lịch phỏng vấn.':''}</p>${btn('Chơi lượt mới','fresh()')} <button onclick="panel('log')">Xem lịch sử</button>`
 }else{
 const opts=a.options.map(([l,m,e],i)=>`<button class="choice" onclick="choose(${i})"><span>${i+1}</span>${l}<em>→</em></button>`).join('')
 const strategy=['plan','demo'].includes(s.id)
 html=`<h1>${a.title}</h1>`
 if(s.feedback)html+=`<p>${s.feedback}</p>`+(morning?note(familyText(s)):'')+btn(s.closed?'Xem kết quả':'Tiếp tục','choose()')
 else html+=`<p>${a.body}</p>`+(strategy?'<div class="sub">Mỗi tuần · Tiến độ nhanh hơn 15% mất 4 chất lượng và 4 tinh thần. Ưu tiên chất lượng +6 chậm 10%. Ưu tiên đội +8 tinh thần chậm 5%.</div>':forecastText&&s.d<15?note(forecastText):'')+opts
 }
 el('story').innerHTML=html
 if(innerWidth<900)window.scrollTo(0,0)
}
function restore(k){const v=read(k);if(v&&confirm('Thay phiên hiện tại bằng bản lưu tay?')){s=v;pop.close();save();render()}}
function panel(type){
 const row=(a,b)=>`<div class="row">${a}<strong>${b}</strong></div>`
 let text=''
 if(type==='info')text=row('Chiến lược',strategies[s.plan])+row('Dự báo',forecast(s)+'%')+row('Ngân sách dự án',s.b+' USD')+row('Chất lượng',Math.round(s.q))+row('Tinh thần',Math.round(s.m))+row('Áp lực',s.t)+row('Hạnh phúc',s.h)+row('Ví cá nhân',s.cash+' USD')+
 '<p>Emily ký đủ khi hoàn thành 100%, chất lượng từ 65 và chứng minh được toàn luồng hủy.</p>'+
 (s.promise?row('Hẹn Mia · T7 tuần 3',s.present===undefined?'09:00':s.present?'Có mặt':'Lỡ hẹn'):'')+(s.debt?row('Sarah nghỉ chiều',s.broken?'Thất hứa':s.closed?'Đã giữ':'Chờ bàn giao'):'')+(s.job?'<p>Phỏng vấn sau Mercury</p>':'')
 if(type==='log')text=s.history.map(x=>`<details><summary>Tuần ${x.week} · ${x.title}</summary><p>${x.time} — ${x.label}</p>${x.msg}</details>`).join('')||'Quyết định đầu tiên sẽ xuất hiện ở đây.'
 if(type==='menu')text=`<p>Tự lưu trên trình duyệt sau mỗi quyết định. Mã lượt ${s.seed}.</p><button class="choice" onclick="document.body.classList.toggle('large')">Đổi cỡ chữ</button><button class="choice" onclick="if(confirm('Bắt đầu lại và thay bản tự lưu?')){pop.close();fresh(s.seed)}">Chơi lại cùng hoàn cảnh</button><button class="choice" onclick="if(confirm('Thay bản tự lưu bằng lượt mới?')){pop.close();fresh()}">Lượt ngẫu nhiên mới</button>`
 pop.innerHTML=`<div class="row"><h2>${{menu:'Menu',info:'Tổng quan',log:'Lịch sử'}[type]}</h2><button onclick="pop.close()">Đóng ×</button></div>`+text
 pop.showModal();pop.scrollTop=0
}


