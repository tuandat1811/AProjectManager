const el=id=>document.getElementById(id),pop=el('pop'),prefix='mercury.1.'
const roles={Richard:'Nhà tài trợ',Emily:'Đại diện khách hàng',Sarah:'Trưởng nhóm kiểm thử',Michael:'Trưởng nhóm kỹ thuật',Sam:'Bạn đời',Mia:'Con gái',Quân:'Đồng nghiệp cũ'}
const locations={office:'Văn phòng',store:'Quầy thanh toán',home:'Ở nhà',hall:'Hội trường',park:'Công viên'}
function read(slot){
 try{const v=JSON.parse(localStorage.getItem(prefix+slot))
 if(v&&Array.isArray(v.history)&&(v.queue||v.id==='setup'&&v.project)&&Number.isInteger(v.seed)&&(v.id==='end'||v.id==='setup'||scene(v)))return v}catch{}
}
function save(slot='auto'){
 try{localStorage.setItem(prefix+slot,JSON.stringify(s));el('warn').textContent='';return true}
 catch{el('warn').textContent='Chưa lưu được. Phiên hiện tại vẫn tiếp tục.'}}
let s=read('auto'),lock=0
function fresh(seed=crypto.getRandomValues(new Uint32Array(1))[0]){
 s=beginProject(seed);s.intro=0;lock=0;save();render()
}
function btn(label,action){return `<button class="primary" onclick="${action}">${label} ${icon("next")}</button>`}
function choose(i){
 if(s.id==='setup'||pop.open||performance.now()<lock)return
 if(!s.feedback&&s.id!=='end'){
 const o=scene(s).options[i]
 if(!o)return
 if((o[2].promise||o[2].debt||o[2].broken)&&!confirm(o[0]+'?'))return
 decide(s,i)
 }else if(s.feedback)next(s)
 lock=performance.now()+300;save();render()
}
function render(){ game.hidden=false;lobby.hidden=true;el('bar').hidden=true;
 if(s.intro!=null){game.hidden=true;return showOpening()}
 el('opening').hidden=true
 if(s.id==='setup')return setupPage()
 const end=s.id==='end',a=end?{place:'office'}:scene(s)
 let place=a.place
 if(place==='hall'&&!s.show)place='park'
 desk(a,place)
 const note=t=>`<div class="note">${t}</div>`
 const morning=['launch','fault','quiet','call'].includes(s.id)
 let html
 if(end){
 const c=campaign(s)
 const reason=c?(!s.signed?c.fail:s.full?c.good:c.limited):!s.signed?'Emily cất hai bản chưa ký vào túi. Trên bàn còn cuốn sổ mở ở trang có mã đơn cuối cùng. Sáng thứ Hai, bạn sẽ phải cùng cô dò lại từng dòng.':
 !s.full?'Emily gửi lại bản chụp biên bản. Cô tô vàng dòng cho phép một quầy hoạt động có người trực. Những quầy còn lại vẫn dùng cách cũ.':
 'Tin nhắn của Emily đến khi bạn vừa ra khỏi cửa. “Mình thử hủy thêm một ly cà phê sau khi bạn đi. Bếp gọi lên hỏi mình có muốn đặt lại để uống thật không.”'
 const crew=c?(s.late?'Michael gửi lại lịch đã sửa. Cả nhóm phải ở lại thêm nửa giờ.':s.milestone?'Lan đã chuyển khoản thưởng ngay sau buổi tổng duyệt.':'Sarah gỡ tờ lịch ba tuần xuống. Michael xin giữ lại làm kỷ niệm.'):s.broken?'Sarah gửi lịch tuần tới. Ô trực tự nguyện của cô đã được xóa. Bạn đọc lại lời hứa mình gửi lúc 8 giờ 54.':
 s.debt?'Sarah gửi ảnh hai mẹ con ngồi ở phòng chờ. “Kịp rồi. Cảm ơn bạn đã nhận ca.”':
 s.trained?'Michael gửi tấm ảnh chụp danh sách bàn giao. Anh đã điền tên mình vào dòng người phụ trách ca sau.':
 'Michael gửi cả nhóm một tấm ảnh. Trên chiếc máy in có mẩu giấy viết tay “Hết ca nhớ tắt máy”.'
 const loose=[s.waste&&'Bếp vẫn phải bỏ ba phần ăn vì đọc nhầm mã.',!c&&s.late&&'Ca trưởng ghi giờ mở cửa là 9 giờ 30. Cả nhóm đã bỏ lỡ đợt khách đông nhất.',s.m<65&&'Michael hỏi ai có thể nhận thêm ca. Đến tối vẫn chưa ai trả lời.'].filter(Boolean)
 html=`<div class="tag">${projectName()} · Chiều thứ Bảy</div><h1>${endingTitle(s)}</h1><p>${reason}</p>${loose.length?'<p>'+loose.join(' ')+'</p>':''}<p>${crew}</p>${note(familyText(s))}${s.job?'<p>Điện thoại nhắc lịch tuần sau. Quân vừa đổi địa điểm phỏng vấn sang quán cơm cũ.</p>':''}${btn('Chơi lượt mới','fresh()')} <button onclick="panel('log')">Xem lại quyết định</button>`
 }else{
 const opts=a.options.map(([l,,,symbol],i)=>`<button class="choice" onclick="choose(${i})"><b class="action-icon">${icon(symbol)}</b>${l}<kbd>${i+1}</kbd></button>`).join('')
 const email=place==='office'&&a.who!=='Quân'
 if(email)mailHeader(a.title,a.who,s.time,s.feedback?'Tiếp tục':'Trả lời')
 const lines=((s.feedback&&s.history.at(-1)?.body)||a.body).split('\n').map(line=>`<p>${line}</p>`).join('')
 const incoming=email?`<div class="letter"><p>${campaign(s)?.client===a.who||a.who==='Sarah'?'Chào bạn,':'Chào em,'}</p>${lines}<strong>${a.who}</strong></div>`:lines
 if(s.feedback){
  const last=s.history.at(-1)
  html=`<details class="previous"><summary>${email?'Xem lại thư':'Xem lại tin nhắn'}</summary>${incoming}</details><div class="sent">${last?.label||''}</div><div class="outcome">${s.feedback}</div>`+(morning?note(familyText(s)):'')+btn(s.closed?'Xem kết quả':'Tiếp tục','choose()')
 }else html=incoming+`<div class="responses"><div class="reply-head">${icon('reply')} ${email?'Trả lời '+a.who:'Bạn sẽ làm gì?'}</div>${opts}</div>`
 }
 el('story').innerHTML=dailyArt(s,end?endingTitle(s):a.title)+html
 el('paper').parentElement.scrollTop=0
 if(innerWidth<900)window.scrollTo(0,0)
}
function restore(k){const v=read(k);if(v&&confirm('Thay phiên hiện tại bằng bản lưu tay?')){s=v;pop.close();save();render()}}
function panel(type){
 const row=(a,b)=>`<div class="row"><span>${icon(({'Chiến lược':'balance','Ngân sách dự án':'money','Chất lượng':'quality','Tinh thần':'team','Áp lực':'speed','Hạnh phúc':'heart','Ví cá nhân':'money'})[a]||'calendar')} ${a}</span><strong>${b}</strong></div>`
 let text=''
 if(type==='info')text=(campaign(s)?row('Hợp đồng',campaign(s).type):row('Chiến lược',strategies[s.plan]))+row('Ngân sách dự án',s.b+' USD')+row('Chất lượng',Math.round(s.q))+row('Tinh thần',Math.round(s.m))+row('Áp lực',s.t)+row('Hạnh phúc',s.h)+row('Ví cá nhân',s.cash+' USD')+
 (s.promise?row('Hẹn Mia · T7 tuần 3',s.present===undefined?'09:00':s.present?'Có mặt':'Lỡ hẹn'):'')+(s.debt?row('Sarah nghỉ chiều',s.broken?'Thất hứa':s.closed?'Đã giữ':'Chờ bàn giao'):'')+(s.job?'<p>Gặp lại nhóm cũ</p>':'')
 if(type==='info'&&s.project?.step===-1)text='Chọn một đề nghị để xem dự thảo hợp đồng.'
 else if(type==='info'&&s.project)text=dossier()+(s.project.signed?'<p>✓ Đã ký</p>'+text:'<p>Bản dự thảo</p>')
 if(type==='log')text=s.history.map(x=>`<details><summary>${x.week?'Tuần '+x.week:'Khởi tạo'} · ${x.title}</summary><p>${x.time} — ${x.label.replace(/ · dự kiến \d+%$/,'')}</p>${x.msg}</details>`).join('')||'Quyết định đầu tiên sẽ xuất hiện ở đây.'
 if(type==='menu')text=`<p>Tự lưu trên trình duyệt sau mỗi quyết định. Bạn có thể chơi lại với cùng những sự kiện ban đầu.</p><button class="choice" onclick="document.body.classList.toggle('large')">Đổi cỡ chữ</button><button class="choice" onclick="if(confirm('Bắt đầu lại và thay bản tự lưu?')){pop.close();fresh(s.seed)}">Thử lại từ đầu</button><button class="choice" onclick="if(confirm('Thay bản tự lưu bằng lượt mới?')){pop.close();fresh()}">Bắt đầu câu chuyện khác</button>`
 pop.innerHTML=`<div class="row"><h2>${{menu:'Menu',info:'Tổng quan',log:'Lịch sử'}[type]}</h2>${control('close','Đóng','pop.close()')}</div>`+text
 pop.showModal();pop.scrollTop=0
}


