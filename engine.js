'use strict'
const strategies=['Cân bằng','Ưu tiên tiến độ','Ưu tiên chất lượng','Ưu tiên đội ngũ']
function start(seed){
 const s={seed,r:seed,d:0,p:10,b:9000,q:70,m:64,h:65,t:25,cash:300,history:[],seen:[],plan:0}
 for(const k of ['bug','show','rookie','offer'])s[k]=random(s)<.55
 return s
}
function random(s){s.r=(Math.imul(1664525,s.r)+1013904223)>>>0;return s.r/4294967296}
function update(s,e){
 for(const [k,v] of Object.entries(e)){
 if(['p','q','m','h','t'].includes(k))s[k]=Math.max(0,Math.min(100,Math.round((s[k]+v)*1000)/1000))
 else if(k==='b'||k==='cash')s[k]+=v
 else s[k]=v
 }}
function advance(s,end){
 while(s.d<end){
 const i=s.plan
 update(s,{p:6*[1,1.15,.9,.95][i]*(s.m>=80?1.05:s.m<35?.9:1),q:[0,-.8,1.2,0][i],m:[0,-.8,0,1.6][i],b:-500})
 s.d++
 }}
function forecast(s,i=s.plan){const a={...s,plan:i};advance(a,15);return Math.floor(a.p)}
function pick(s){
 const pool=[['shift',s.m<65?6:2],['scope',3],['coffee',2],['job',s.offer?(s.help?7:4):0],['break',2],['check',s.bug?4:1]].filter(([id,w])=>w&&!s.seen.includes(id))
 let x=random(s)*pool.reduce((a,b)=>a+b[1],0)
 const id=pool.find(a=>(x-=a[1])<0)[0]
 s.seen.push(id);return id
}
function next(s){
 if(s.feedback)delete s.feedback
 let id,time,d
 if(!s.queue)s.queue=[
 ['plan',0,'T2 · 08:30'],['look',0,'T2 · 14:00'],['?',1,'T3 · 10:00'],['family',3,'T4 · 19:00'],['demo',4,'T6 · 10:00'],['weekend',5,'T7 · 09:30'],
 ['?',5,'T2 · 08:30'],['lead',6,'T3 · 10:00'],['home',8,'T4 · 19:30'],['test',8,'T5 · 09:00'],['?',9,'T6 · 14:00'],['rest',10,'CN · 17:00'],
 ['risk',10,'T2 · 09:00'],['prep',12,'T4 · 10:00'],['last',14,'T6 · 15:40'],['morning',15,'T7 · 08:54'],['sign',15,'T7 · 12:00']]
 if(!s.queue.length){s.id='end';return}
 ;[id,d,time]=s.queue.shift()
 advance(s,d)
 if(id==='?' && random(s)<.18)return next(s); if(id==='?')id=pick(s)
 if(id==='morning'){
 s.issue=s.bug&&!s.fixed
 id=s.issue?'fault':s.rookie&&!s.trained&&!s.manual?'call':'quiet'
 }
 s.id=id;s.time=time;if(id!=='reply')s.week=d<5||id==='weekend'?1:d<10||id==='rest'?2:3
}
function decide(s,n){
 if(s.feedback)return
 const a=scene(s), [label,msg,e]=a.options[n]
 update(s,e)
 if(['fault','call','quiet'].includes(s.id)){
 s.present=!!s.attend
 }
 s.feedback=msg
 if(s.id==='sign')s.closed=true
 if(s.id==='job'&&s.interview)s.queue.unshift(['reply',s.d,s.time.slice(0,2)+' · 16:00'])
 s.history.push({id:s.id,title:a.title,label,msg,time:s.time,week:s.week})
}
function result(s){
 if(!s.signed)return 'Failure'
 if(!s.full||s.q<65||s.p<100)return 'Partial Success'
 return s.m>=65&&!s.late&&!s.waste&&!s.broken&&s.chain?'Outstanding':'Success'
}
function scene(s){
 let a
 const open=(who,place,title,body)=>a={who,place,title,body,options:[]}
 const opt=(label,msg,e={})=>{if(s.b+(e.b||0)>=500*(15-s.d))a.options.push([label,msg,e])}
 const family=s.show?'buổi diễn của Mia':'buổi đi chơi của cả nhà'
 const plans=()=>strategies.forEach((v,i)=>opt(v+' · dự kiến '+forecast(s,i)+'%',[
 'Giữ lịch rà soát và giờ về như cũ.','Michael rút ngắn hai buổi rà soát.','Sarah giữ máy thật để kiểm thử.','Michael bố trí người thay ca.'][i],{plan:i}))
 switch(s.id){
 case 'plan':
 open('Richard','office','Ba tuần để mở quầy','Bạn vừa từ trưởng nhóm lên PM. Emily sẽ ký nếu khách thanh toán, hủy đơn, nhận lại tiền và bếp ngừng làm món. Sáng thứ Bảy tuần ba, cô ấy sẽ thử tại quầy. Ta ưu tiên điều gì?')
 plans();break
 case 'look':
 open('Michael','office','Một giờ vừa trống','Cuộc họp bị hủy. Em có thể xuống quầy hoặc gọi nhà cung cấp. Anh muốn xem gì trước?')
 opt('Quan sát ca trưởng tại quầy',s.rookie?'Ca sáng tuần chạy thử sẽ có người mới. Bạn hẹn diễn tập.':'Ca trưởng chỉ cách đối chiếu phiếu đỏ với mã đơn.',{observed:true,m:4})
 opt('Đọc nhật ký máy in',s.bug?'Có hai xác nhận chỉ cách nhau một giây. Sarah đánh dấu để thử lại.':'Không có lệnh trùng. Sarah xác nhận phiên bản máy.',{log:true,q:4})
 break
 case 'shift':
 open('Michael','office','Một ca cần đổi','Em cần đón con chiều thứ Sáu. Nếu anh duyệt đổi ca, em sẽ bàn giao từ sáng.')
 opt('Đồng ý và tự nhận phần bàn giao','Michael gửi checklist trước giờ trưa. Anh nhớ lần bạn nhận ca.',{help:true,m:6,t:5})
 opt('Thu gọn buổi rà soát để cả nhóm về sớm','Mọi người về đúng giờ. Hai bước kiểm tra chuyển sang tuần sau.',{p:3,q:-3})
 break
 case 'scope':
 open('Richard','office','Cửa hàng thứ hai','Họ vừa gọi. Tôi cho họ dùng luôn bản thử được chứ?')
 opt('Chốt phạm vi một cửa hàng bằng văn bản','Emily xác nhận nơi chạy thử. Richard yêu cầu kèm báo cáo mở rộng.',{clear:true,q:4})
 opt('Quay bản giới thiệu để dùng lại khi đào tạo','Ca tối dùng video thay buổi hướng dẫn.',{p:4,clip:true})
 break
 case 'coffee':
 open('Emily','store','Cà phê trước giờ đông','Tôi còn mười phút. Anh muốn xem sổ hủy đơn hay ngồi uống cà phê một lát?')
 opt('Cùng Emily rà sổ hủy đơn','Hai người thống nhất bằng chứng cần lưu.',{q:4,clear:true})
 opt('Ngồi lại nghe chuyện ca sáng','Emily kể về đội mở cửa từ 5 giờ. Bạn hiểu vì sao họ ngại tăng ca.',{t:-6,rapport:true})
 break
 case 'job':
 open('Người quen','office','Một lời mời','Nhóm cũ cần PM tiếp quản dự án trễ. Họ muốn bạn bắt đầu ngay sáng chạy thử Mercury.')
 opt('Xin xem kế hoạch và hỏi ngày bắt đầu','Họ hẹn trả lời lúc 16 giờ hôm nay.',{interview:true})
 opt('Từ chối để tập trung cho Mercury','Người quen cảm ơn bạn đã báo sớm.',{t:-4})
 break
 case 'reply':
 open('Người quen','office','Lịch phỏng vấn','Họ có thể lùi ngày bắt đầu. Anh có muốn hẹn phỏng vấn sau nghiệm thu không?')
 opt('Hẹn phỏng vấn tuần sau','Lịch phỏng vấn đã được ghi vào hồ sơ sau Mercury.',{job:true})
 opt('Giữ liên hệ, chưa nhận lịch','Bạn gửi lời cảm ơn. Họ sẽ tìm ứng viên khác.',{t:-3})
 break
 case 'break':
 open('Michael','office','Một buổi không họp','Nhóm đang tự xử lý được công việc. Anh có muốn cùng bọn em ăn trưa?')
 opt('Ăn cùng nhóm','Câu chuyện đi từ quán ăn đến những ca trực đầu tiên.',{m:5,h:3})
 opt('Đi bộ một vòng một mình','Bạn trở lại với đầu óc nhẹ hơn.',{t:-8})
 break
 case 'check':
 open('Sarah','store','Sổ bảo trì','Chủ quán cho mượn máy mười phút. Em thử ngắt mạng hay rà lại đối soát?')
 opt('Kiểm tra khi mất mạng',s.bug?'Máy giữ lệnh cũ khi mất mạng. Sarah lưu dấu vết.':'Máy tự xóa lệnh đã hủy.',{log:true,q:4})
 opt('Rà đối soát với ca trưởng','Một mẫu đối soát dùng chung giúp tiết kiệm thời gian.',{p:4})
 break
 case 'family':
 open(s.show?'Mia':'Sam','home',s.show?'Hàng ghế thứ ba':'Một ngày bên nhau',s.show?'Con đánh trống mở màn lúc 9 giờ sáng thứ Bảy tuần ba. Bố ngồi hàng ba cho con thấy nhé?':'Sáng thứ Bảy tuần ba, mình đưa Mia đi công viên lúc 9 giờ nhé?')
 opt('Hứa có mặt lúc 9 giờ','Sam khoanh ngày trên lịch. Cả nhà sẽ chờ bạn.',{promise:true,h:5})
 opt('Nói rõ lịch chạy thử, chưa hứa','Sam sẽ chủ động sắp xếp. Bạn vẫn có thể đến.',{t:-4})
 break
 case 'demo':
 open('Richard','store','Sau bản demo','Giao dịch đã qua. Đây mới là demo. Anh muốn giữ hay đổi cách làm cho hai tuần tới?')
 plans();break
 case 'weekend':
 open('Mia','home',s.show?'Một, hai, ba…':'Bản đồ kho báu',s.show?'Con lấy đũa gõ lên nắp hộp. Bố đếm nhịp cho con nhé?':'Con vẽ một con đường qua bãi cỏ. Bố giúp con tìm chỗ giấu kho báu nhé?')
 opt('Ngồi xuống chơi cùng Mia','Hai bố con nghĩ ra một dấu tay bí mật.',{signal:true,h:7})
 opt('Nhờ Sam chơi cùng con và ngủ bù','Bạn thức dậy khi nắng đã lên cao.',{t:-9})
 break
 case 'lead':
 open('Emily','store','Ai sẽ báo bếp?',(s.rookie?'Ca trưởng mới sẽ vào đúng hôm chạy thử. ':'')+'Khi khách nhận lại tiền, ai chịu trách nhiệm xác nhận với bếp?')
 opt('Trao quyền và cho Michael diễn tập','Michael gọi thử cả quầy lẫn bếp. Anh có thể tự điều phối.',{trained:true,m:5})
 opt('Nhờ Sarah kiểm tra toàn bộ đường đi của phiếu','Sarah lập danh sách từng bước cần kiểm chứng.',{q:6})
 break
 case 'home':
 open('Sam','home','Chiều nay ai đón con?','Lịch làm của em vừa đổi. Anh ghé đón Mia được không?')
 opt('Tự đi đón con','Mia kể suốt đường về. Bạn làm nốt báo cáo sau bữa tối.',{h:6,t:4,pickup:true})
 opt('Gửi Sam 20 USD tiền xe từ ví cá nhân','Sam đón con. Bạn nghỉ sớm.',{cash:-20,t:-6})
 break
 case 'test':
 open('Sarah','store','Trước giờ mở cửa','Cửa hàng còn một khung giờ trống để thử. Chủ quán cần câu trả lời ngay.')
 opt('Đặt lịch thử sớm','Sarah lấy mã vào quầy. Nhóm tích hợp có thêm thời gian.',{early:true,p:4})
 opt('Đàm phán giảm phí thiết bị','Nhà cung cấp giảm 300 USD cho dự án.',{b:300})
 break
 case 'rest':
 open('Sam','home','Một tuần nữa','Cuối tuần tới là '+family+'. Tối nay mình làm gì?')
 opt('Chuẩn bị cùng Mia','Mia tập lại dấu chào riêng của hai bố con.',{signal:true,h:5})
 opt('Đi dạo cùng Sam','Hai người có một giờ không bị điện thoại làm phiền.',{t:-7,h:3})
 break
 case 'risk':
 open('Sarah','store',s.bug?'Tờ phiếu thứ hai':'Đơn đã hủy',s.bug?'Mất mạng là máy giữ lệnh in dù khách đã được hoàn tiền. Một phiếu vừa in thêm.':'Tiền đã hoàn và bếp dừng đúng đơn. Còn một ca để kiểm tra tải.')
 opt(s.bug?'Thuê giả lập để cô lập lỗi · 500 USD':'Thuê giả lập tải · 500 USD',s.bug?'Sarah xác định phiên bản lỗi. Cần kiểm chứng bản sửa.':'Giao dịch giờ cao điểm đã được mô phỏng.',{b:-500,evidence:true,q:5})
 opt('Tập hủy bằng phiếu đỏ','Ca trưởng đã gọi lại đúng mã đơn. Michael ghi quy trình.',{manual:true,p:3})
 break
 case 'prep':
 open('Michael','office','Ba ngày còn lại','Nếu chỉ có một ca hỗ trợ, anh muốn dùng thế nào?')
 opt('Thuê kiểm tra song song · 400 USD','Có thêm một lượt chạy độc lập.',{b:-400,p:6,t:5})
 opt('Để đội tự kiểm tra giữa hai ca','Mọi người giữ được giờ về.',{q:3,m:5})
 if(s.bug&&(s.log||s.evidence||s.early||s.observed))opt('Kiểm chứng bản sửa trước giờ cao điểm','Máy đã bỏ lệnh cũ. Sarah gửi kết quả cho Emily.',{fixed:true,q:4})
 break
 case 'last':
 open('Michael','office','Một giờ cuối ngày',(s.bug&&!s.fixed?'Máy vẫn còn rủi ro in trùng. ':'')+'Sáng mai chạy thử trùng với '+family+'. Anh muốn chuẩn bị thêm gì?')
 opt('Diễn tập và giao Michael quyền chủ trì','Michael thử lại việc bàn giao với ca trưởng.',{trained:true,m:3})
 opt('Cùng Sarah thử trên máy thật','Sarah kiểm chứng thành công toàn luồng.',{fixed:true,q:4})
 opt('Xin Emily ký dự phòng thủ công','Emily chấp thuận một quầy có người phụ trách.',{permit:true})
 break
 case 'fault':
 open('Sarah','hall','Sáu phút trước giờ hẹn','Máy lại in một phiếu. Em có bản sửa để trình diễn ngay nếu chiều nay được nghỉ bù.'+(s.permit?' Emily đã ký dự phòng.':''))
 opt('Để Sarah trình diễn, hứa cho nghỉ chiều','Emily thấy máy hủy đúng. Trưa nay bạn cần chốt người nhận ca.',{debt:true,attend:true,fixed:true})
 opt('Tự tới quầy thử bản sửa','Bản sửa hoạt động. Bạn lỡ giờ hẹn.',{fixed:true,t:5})
 if(s.trained||s.permit||s.manual)opt('Giao Michael xử lý bằng phiếu đỏ',s.trained||s.manual?'Michael xác nhận từng mã với bếp.':'Ca trưởng hiểu nhầm. Ba món vẫn được nấu.',{attend:true,waste:!s.trained&&!s.manual,m:2})
 break
 case 'call':
 open('Michael','hall','Ca trưởng mới','Máy chạy đúng nhưng ca trưởng chưa biết đọc mã. Emily chờ xác nhận.')
 opt('Gọi hướng dẫn bảy phút','Quầy vận hành đúng. Đồng hồ chỉ 09:01.',{t:5})
 opt('Lùi mở quầy tới 09:30','Emily đồng ý. Thiếu dữ liệu cao điểm.',{attend:true,late:true})
 break
 case 'quiet':
 open('Sam','hall','Buổi sáng bình yên',(s.trained?'Michael đã tự điều phối ca sáng. ':'Ca trưởng xác nhận quầy chạy ổn. ')+'Không ai cần bạn xử lý thêm. Còn sáu phút nữa.')
 opt('Cất điện thoại và đến bên gia đình','Bạn kịp đến trước 9 giờ.',{attend:true,h:6})
 opt('Qua quầy trực tiếp hỗ trợ đội','Đội có thêm người đối soát. Bạn lỡ giờ hẹn.',{m:5,t:3})
 break
 case 'sign':{
 const ok=s.p>=100&&s.q>=65
 open('Emily','store','Biên bản lúc trưa',(s.debt?'Sarah đang chờ được nghỉ như đã hứa. ':'')+(ok?'Tôi cần chứng kiến đầy đủ luồng hủy trước khi ký.':'Chỉ có thể ký một phần. Cần tiến độ 100% và chất lượng 65. Hiện có '+Math.floor(s.p)+'% và '+Math.floor(s.q)+'.'))
 const done={signed:true,full:ok,chain:true}
 const msg=ok?'Emily chứng kiến hủy đơn và ký đủ hồ sơ.':'Emily ký phần đã chạy được.'
 if(s.debt){
 opt('Tự nhận ca để Sarah nghỉ',msg+' Sarah tắt máy như đã hẹn.',{...done,t:7})
 opt('Yêu cầu Sarah ở lại dù đã hứa',msg+' Sarah rút khỏi ca tự nguyện.',{...done,broken:true,m:-9,t:-4})
 }else{
 const cost=s.late||s.issue&&!s.fixed?200:0
 opt((cost?'Chạy lại toàn luồng · 200 USD':'Trình diễn toàn luồng')+(ok?'':' để lưu bằng chứng'),msg,{...done,b:-cost})
 opt('Chỉ ký chạy giới hạn một quầy','Emily ký phần vận hành thủ công có người trực.',{signed:true,m:4})
 opt('Dừng để đối soát, chưa xin ký','Emily hoãn ký biên bản.',{m:3})
 }
 break}
 }
 return a
}
function familyText(s){return (s.promise?(s.present?'Giữ lời. ':'Lỡ hẹn. '):'')+(s.present?(s.signal?'Mia giơ tay chào bằng dấu riêng của hai bố con.':s.show?'Mia thấy bố trước nhịp trống đầu tiên.':'Mia chạy tới nắm tay bạn ở công viên.'):s.show?'Sam gửi video. Mia hỏi “Bố xem đoạn đầu chưa?”':'Sam dẫn Mia đi công viên. Con để dành cho bạn một chiếc lá.')}
if(typeof module!=='undefined')module.exports={start,next,scene,decide,result,forecast}


