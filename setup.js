'use strict'
const phases=[
 ['file','Chạy thử ở cửa hàng của Emily','Richard','08:42',
  'Chào em,',
  'Anh vừa nói chuyện với Emily. Bên cửa hàng đồng ý thử hệ thống thanh toán mới ở một quầy trước. Mình có ba tuần.',
  'Có một việc anh vẫn lăn tăn. Khách hủy đơn ở quầy, tiền đã hoàn rồi mà bếp vẫn làm món thì sao? Em tính để ca trưởng xác nhận với bếp hay cho máy ghi lại từng lệnh hủy?',
  'Em đặt giúp anh một cái tên cho dự án rồi gửi lại bản điều lệ nhé. Anh đọc xong sẽ báo Michael để cậu ấy xếp người.',
  'Cảm ơn em,'],
 ['team','Chốt giúp anh hai người cho đợt chạy thử','Michael','10:16',
  'Chào em,',
  'Richard vừa báo anh là điều lệ đã được duyệt. Anh lo phần kỹ thuật, Sarah phụ trách kiểm thử. Mình còn hai chỗ, một bên tích hợp và một bên cửa hàng.',
  'Anh hỏi được bốn người còn trống lịch rồi. Em chọn giúp anh mỗi bên một người nhé, để anh còn báo cho các bạn trước giờ ăn trưa.',
  'Cảm ơn em,'],
 ['quality','Mình dùng buổi ở cửa hàng để làm gì?','Sarah','13:24',
  'Chào bạn,',
  'Mình vừa xin được một buổi với ca trưởng. Tiếc là lúc Michael rảnh để tập bàn giao thì quầy cũng đông khách nhất.',
  'Mình có thể tập đổi ca với Michael hoặc đứng cạnh máy in xem có phiếu nào ra hai lần. Bạn nghiêng về cách nào? Mình còn phải báo lại cho ca trưởng.',
  'Cảm ơn bạn,'],
 ['money','Chi phí máy chạy thử','Emily','15:08',
  'Chào bạn,',
  'Bên mình vừa kiểm tra lại kho. Nếu dùng máy của cửa hàng thì mình giao máy ngay đầu tuần, còn ngân sách hợp đồng là 9.000 USD.',
  'Nếu đội bạn tự lo máy thì mình giữ mức 10.000 USD như hôm trước đã bàn. Bạn nhắn lại giúp mình để mình sửa hợp đồng nhé.',
  'Cảm ơn bạn,'],
 ['file','Bản hợp đồng để ký','Emily','16:37',
  'Chào bạn,',
  'Mình đã sửa phần thiết bị theo phương án bạn chọn. Bạn xem lại bản đính kèm giúp mình, nhất là phần chi phí và lịch thử ở quầy.',
  'Nếu mọi thứ đã đúng, bạn ký và gửi lại cho mình nhé. Mình sẽ chuyển bản đã ký cho ca trưởng để bạn ấy giữ lịch.',
  'Hẹn gặp bạn ở cửa hàng,']
]
const fields={
 scope:['Xác nhận đơn hủy',['file','Đối soát tại quầy','Ca trưởng ký phiếu đỏ khi bếp xác nhận dừng món.'],['screen','Đối soát điện tử','Ghi nhật ký lệnh hủy để truy vết lỗi máy in.']],
 dev:['Kỹ sư',['screen','An · Tích hợp','Đã có bộ kết nối cho máy bán hàng.',500],['file','Minh · Hệ thống','Chuyên xử lý giao dịch trùng.',350]],
 ops:['Vận hành',['team','Linh · Đào tạo','Hướng dẫn ca trưởng và hỗ trợ nhóm mới.',300],['quality','Hà · Kiểm thử','Kiểm tra biên lai và các trường hợp hoàn tiền.',450]],
 risk:['Buổi chuẩn bị',['team','Diễn tập đổi ca','Michael tập điều phối khi bạn vắng mặt.'],['eye','Khảo sát tại quầy','Cùng Sarah quan sát máy in trong giờ cao điểm.']],
 deal:['Điều khoản thiết bị',['money','Trọn gói · 10.000 USD','Đội tự thu xếp thiết bị. Chi phí thuê 300 USD.',300],['clock','Cửa hàng cấp máy · 9.000 USD','Emily dành máy thật cho đội kiểm thử từ đầu dự án.',0]]
}
const stages=[['scope'],['dev','ops'],['risk'],['deal'],[]]
const escapeName=value=>value.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
function projectName(){return escapeName(s.project?.name.trim()||'Mercury')}
function selected(p,key){return projectFields(p)[key][1+p[key]]}
function funds(p){
 const c=contracts[p.kind||'checkout']
 const amount=c.amount-(p.deal?c.discount:0)
 const costs=['dev','ops','deal'].reduce((sum,key)=>sum+selected(p,key)[3],0)
 return {amount,costs,net:amount-costs}
}
function beginProject(seed){
 return {...start(seed),id:'setup',week:0,time:'Khởi tạo',project:{step:-1,name:'',scope:0,dev:0,ops:0,risk:0,deal:0}}
}
function signProject(state){
 const p=state.project
 if(state.id!=='setup'||p.step!==4||!p.name.trim())return
 p.name=p.name.trim()
 p.signed=true
 state.b=funds(p).net
 update(state,{p:p.dev?0:4,q:(p.deal?2:0)+(p.dev?3:0)+(p.ops?5:0),m:p.ops?0:6,
  manual:!p.scope,log:!!p.scope,trained:!p.risk,observed:!!p.risk,early:!!p.deal})
 if(!p.ops)state.rookie=false
 const c=campaign(state)
 if(c){
  state.queue=campaignQueue()
  state.plan=1
  state.safe=!!p.risk&&!!p.deal
  if(p.scope)state.q+=2
  state.history.push({id:'setup',week:0,time:'Trước tuần 1',title:c.title,label:c.type,msg:c.client+' đã ký. '+c.terms})
  next(state)
  return
 }
 state.history.push({id:'setup',week:0,time:'Trước tuần 1',title:'Ký hợp đồng',label:'Phê duyệt điều lệ',msg:'Emily đã gửi bản có chữ ký cho ca trưởng. Richard nhắn “Thứ Hai gặp nhau ở quầy nhé”.'})
 next(state)
}
function dossier(){
 const p=s.project,{amount,costs,net}=funds(p)
 const c=campaign(s)
 return `<div class="dossier"><b>${icon('file')} ${projectName()}</b>
 <p>Richard · Nhà tài trợ &nbsp; / &nbsp; ${c?.client||'Emily'} · Khách hàng</p>
 <p>${c?c.type+' · '+c.goal+' '+c.terms:'Thử tại một cửa hàng trong 3 tuần. Emily nghiệm thu lúc 12:00 thứ Bảy tuần 3 khi thanh toán, hủy đơn, hoàn tiền và dừng món hoạt động trọn vẹn.'}</p>
 <p>${selected(p,'scope')[2]}</p>
 <p>${icon('team')} Michael · Kỹ thuật &nbsp; / &nbsp; Sarah · QA<br>${selected(p,'dev')[1]} &nbsp; / &nbsp; ${selected(p,'ops')[1]}</p>
 <p>${icon('quality')} ${selected(p,'risk')[2]}</p>
 <p>${icon('money')} ${selected(p,'deal')[1]}<br>${selected(p,'deal')[2]}</p>
 <strong>${amount} USD − ${costs} USD nhân sự và thiết bị = ${net} USD</strong>
 <br>Chi phí vận hành 500 USD/ngày × 15 ngày làm việc.</div>`
}
function draft(key,value){
 s.project[key]=value
 save()
}
function setupPage(){
 const p=s.project,i=p.step
 if(i===-1)return showContracts()
 const c=campaign(s),steps=c?projectSteps(c):phases,fields=projectFields(p)
 const [,title,who,time,...paragraphs]=steps[i]
 desk({who},'office')
 el('channel').innerHTML=icon('inbox')+' Hộp thư đến'
 mailHeader(title,who,time)
 el('hud').innerHTML=''
 const options=stages[i].map(key=>`<fieldset><legend>${fields[key][0]}</legend>${fields[key].slice(1).map(([k,label,desc,cost],j)=>
 `<label><input type="radio" name="${key}" ${p[key]===j?'checked':''} onchange="draft('${key}',${j})">${icon(k)}<span><b>${label}${cost&&key!=='deal'?' · '+cost+' USD':''}</b><br>${desc}</span></label>`).join('')}</fieldset>`).join('')
 el('story').innerHTML=`<div class="letter">${paragraphs.map(line=>'<p>'+line+'</p>').join('')}<strong>${who}</strong></div>
 <form id="setup" onsubmit="advanceSetup(event)">
 <div class="reply-head">${icon('reply')} Trả lời ${who}<span>${icon('file')} ${['Điều lệ dự án','Danh sách nhân sự','Lịch chuẩn bị','Điều khoản','Hợp đồng'][i]}</span></div>
 ${i===0?`<label>Tên dự án <input id="projectName" required maxlength="36" pattern=".*\\S.*" placeholder="${c?.name||'Mercury'}" value="${escapeName(p.name)}" oninput="draft('name',this.value)"></label>`:''}
 ${options}${i===4?dossier():''}
 <div class="setup-actions">${i?'<button type="button" onclick="draft(\'step\',s.project.step-1);render()">Quay lại</button>':'<button type="button" onclick="backToContracts()">Đổi dự án</button>'}
 <button class="primary">${['Gửi điều lệ','Gửi danh sách','Gửi lịch','Gửi lựa chọn','Ký và gửi lại'][i]} ${icon('send')}</button></div></form>`
 el('paper').parentElement.scrollTop=0
}
function advanceSetup(event){
 event.preventDefault()
 if(s.project.step<0)return
 if(s.project.step<4)s.project.step++
 else signProject(s)
 save();render()
}

function mailHeader(title,who,time,action='Trả lời'){
 const address=(who==='Quân'?'quan':who.toLowerCase())+'@'+(campaign(s)?.client===who?s.project.kind:who==='Emily'?'store':who==='Quân'?'studio':'mercury')+'.example'
 el('sender').innerHTML=`<div class="mail-head">
 <h1>${title}</h1>
 <div class="mail-from"><span class="portrait">${who[0]}</span>
 <div><b>${who}</b> <span class="address">&lt;${address}&gt;</span><br>đến tôi</div>
 <time>${time}</time><button type="button" aria-label="${action}" title="${action}" onclick="document.querySelector('#setup input, #setup .primary, #story .choice, #story .primary').focus()">${icon('reply')}</button></div></div>`
}
function projectFields(p){
 if(!p.kind||p.kind==='checkout')return fields
 const c=contracts[p.kind],a=c.crew
 return {
  scope:['Phương án bàn giao',...c.scope.map(([name,desc],i)=>[i?'screen':'file',name,desc])],
  dev:['Kỹ thuật',['screen','An · '+a[0],a[1],500],['file','Minh · '+a[2],a[3],350]],
  ops:['Vận hành',['team','Linh · '+a[4],a[5],300],['quality','Hà · '+a[6],a[7],450]],
  risk:['Buổi chuẩn bị',['team',c.risk[0],c.risk[1]],['eye',c.risk[2],c.risk[3]]],
  deal:['Thiết bị',['money','Tự thuê · '+c.amount+' USD','Đội thuê '+c.resource+' với giá '+c.fee+' USD.',c.fee],['clock','Khách hàng cấp · '+(c.amount-c.discount)+' USD','Có sẵn '+c.resource+' để thử từ đầu tuần.',0]]
 }
}
function projectSteps(c){
 return [
 ['file',c.title,'Richard','08:42','Chào em,',c.brief,c.goal,'Anh có ba tuần cho việc này. Em đặt tên dự án rồi gửi anh phương án bàn giao nhé.'],
 ['team','Hai chỗ còn trống trong nhóm','Michael','10:16','Chào em,','Anh đã giữ lịch cho Sarah. '+c.client+' muốn gặp cả nhóm vào sáng thứ Hai.','Em chọn thêm một người bên kỹ thuật và một người lo vận hành nhé. Anh sẽ gọi cho từng người.'],
 ['quality','Chỉ còn một buổi trống','Sarah','13:24','Chào bạn,','Mình vừa hỏi lại '+c.client+'. Họ chỉ cho cả nhóm vào thử một buổi trước khi bắt đầu.','Mình đang phân vân giữa hai việc dưới đây. Bạn chọn giúp mình để mình đặt lịch luôn nhé.'],
 ['money','Chốt chi phí '+c.resource,c.client,'15:08','Chào bạn,','Bên mình có thể bố trí '+c.resource+' từ đầu tuần nếu bạn muốn. Mình đã gửi kèm cả hai mức ngân sách.',c.terms,'Bạn chọn một phương án để mình chuyển kế toán nhé.'],
 ['file','Hợp đồng · '+c.title,c.client,'16:37','Chào bạn,','Mình gửi lại bản cuối. Bạn xem kỹ giúp mình phần bàn giao và điều kiện thanh toán.', 'Mình hẹn nhau lúc 12 giờ trưa thứ Bảy tuần thứ ba nhé. Nếu không còn gì phải sửa, bạn ký rồi gửi lại giúp mình.']
 ]
}
function showContracts(){
 desk({},'office')
 el('channel').innerHTML=icon('inbox')+' Đề nghị hợp tác'
 el('hud').innerHTML=''
 el('story').innerHTML=`<div class="offers">${illustration(5)}<div class="tag">Hộp thư · Richard</div><h1>Em muốn nhận dự án nào?</h1>
 <p>Tuần sau mình chỉ đủ người cho một dự án. Em xem thử bốn lời mời này nhé. Cứ mở hồ sơ đọc trước, đến lúc ký anh mới giữ lịch cho cả đội.</p>
 <div class="offer-grid">${Object.entries(contracts).map(([key,c])=>`<button type="button" onclick="selectContract('${key}')">
 <span class="offer-type">${icon(c.icon)} ${c.type}</span><strong>${c.title}</strong><span>${c.brief}</span><span>${c.terms||'Phí thiết bị được chốt trước khi ký.'}</span>
 <span class="pay">${c.client} · 3 tuần · ${c.amount-c.discount}–${c.amount} USD ${icon('next')}</span></button>`).join('')}</div></div>`
 el('paper').parentElement.scrollTop=0
}
function selectContract(kind){
 if(s.id!=='setup'||s.project.step!==-1||!Object.hasOwn(contracts,kind))return
 const p=s.project
 s.project=p.kind===kind?{...p,step:0}:{...beginProject(s.seed).project,kind,step:0,name:contracts[kind].name}
 save();render()
}
function backToContracts(){
 if(s.id!=='setup')return
 draft('step',-1);render()
}
