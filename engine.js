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
 if(['fault','call','quiet','launch'].includes(s.id)){
 s.present=!!s.attend
 }
 s.feedback=msg
 if(s.id==='sign')s.closed=true
 if(s.id==='job'&&s.interview)s.queue.unshift(['reply',s.d,s.time.slice(0,2)+' · 16:00'])
 s.history.push({id:s.id,title:a.title,body:a.body,label,msg,time:s.time,week:s.week})
}
function result(s){
 if(!s.signed)return 'Failure'
 if(!s.full||s.q<65||s.p<100)return 'Partial Success'
 return s.m>=65&&!s.late&&!s.waste&&!s.broken&&s.chain?'Outstanding':'Success'
}
function scene(s){
 if(s.project?.kind&&s.project.kind!=='checkout'){
  const event=contractScene(s,campaign(s))
  if(event)return event
 }
 let a
 const open=(who,place,title,body)=>a={who,place,title,body,options:[]}
 const opt=(label,msg,e={},symbol)=>{if(s.b+(e.b||0)>=500*(15-s.d))a.options.push([label,msg,e,symbol])}

 const plans=()=>strategies.forEach((v,i)=>opt([
 'Mình làm xong phần nào thì thử ngay phần đó nhé anh.',
 'Mình rút ngắn buổi rà soát để kịp đưa bản mới ra quầy.',
 'Em muốn Sarah thử kỹ từng trường hợp hủy đơn, kể cả khi mất mạng.',
 'Mình chia lại ca trước nhé. Đừng để một người phải ở lại suốt tuần.'
 ][i],[
 'Michael gửi lại lịch. Mỗi chiều vẫn có nửa tiếng để Sarah và đội kỹ thuật ngồi cùng nhau.',
 'Hai cuộc họp được rút xuống còn mười lăm phút. Sarah phải để dành cả một trang câu hỏi cho lần sau.',
 'Sarah dán tên mình lên chiếc máy ở góc phòng. Tờ giấy bên dưới ghi “Máy đang chạy thử. Đừng cắm lại dây mạng giúp mình nhé!”',
 'Michael chia lại lịch trực. Lần đầu tiên cả tuần, một người trong nhóm nhắn hỏi còn ai muốn đi đá bóng sau giờ làm không.'
 ][i],{plan:i},['balance','speed','quality','team'][i]))
 switch(s.id){
 case 'plan':
 open('Richard','office',"Trước khi anh gọi cho Emily","Anh vừa thử đặt một ly cà phê rồi hủy ngay. Trên điện thoại thì tiền đã về, còn dưới bếp cô pha chế vẫn hỏi anh lấy nóng hay đá.\nSáng thứ Bảy tuần cuối, Emily sẽ đứng ngay cạnh máy in để xem chuyện đó có lặp lại không. Anh sắp gọi cho cô ấy. Em muốn cả nhóm dành thời gian cho việc gì trước?"+(s.project?' '+(s.project.dev?'Minh đang rà các giao dịch trùng.':'An đã kết nối máy bán hàng.')+(s.project.ops?' Hà nhận kiểm tra hoàn tiền.':' Linh đã nhận lịch hướng dẫn ca trưởng.') :''))
 plans();break
 case 'look':
 open('Michael','office',"Anh đang ở ngay cạnh cửa hàng","Cuộc họp chiều nay vừa bị hủy. Anh còn đúng một tiếng trước khi phải về văn phòng.\nCa trưởng bảo cứ vào xem họ làm. Bên máy in cũng vừa gửi anh nhật ký giao dịch, dài gần bằng cuốn danh bạ. Em chọn giúp anh một việc đi.")
 opt("Anh xem giúp em lúc khách đổi ý thì ai báo xuống bếp nhé.",s.rookie?'Ca trưởng lật mặt sau tờ phiếu. “Thứ Bảy đó có người mới. Các em cho chị ấy tập một buổi nhé.”':"Ca trưởng lật mặt sau tờ phiếu. “Bên bếp đọc lại đúng mã thì chị mới gạch tên món.”",{observed:true,m:4},'eye')
 opt("Anh tìm xem có đơn nào máy nhận hai lần không.",s.bug?'Michael khoanh hai dòng cách nhau đúng một giây. Cùng mã đơn. Sarah xin anh giữ nguyên tệp để thử lại.':'Michael dò đến dòng cuối. Không có mã nào lặp. Sarah chép lại số phiên bản trên nhãn máy.',{log:true,q:4},'log')
 break
 case 'shift':
 open('Michael','office',"Chiều thứ Sáu anh xin về sớm","Trường con anh vừa nhắn. Thứ Sáu các cô họp, phụ huynh phải đón con trước bốn giờ.\nAnh đã hỏi một vòng mà ai cũng kẹt ca. Em nhận giúp anh phần bàn giao được không? Anh sẽ gửi đủ giấy tờ từ sáng.")
 opt("Anh cứ đi đón con. Gửi em danh sách, em nhận ca cho.","Chưa đến trưa Michael đã gửi đủ ba tệp. Cuối thư có một dòng riêng. “Hôm nào em cần người đổi ca thì gọi anh trước nhé.”",{help:true,m:6,t:5},'team')
 opt("Mình họp ngắn thôi anh. Hai mục cuối để sang tuần, cả nhóm về sớm.","Đúng ba rưỡi, Michael gập máy. Trên bảng vẫn còn hai ô trống. Sarah lấy bút khoanh lại để sáng thứ Hai khỏi quên.",{p:3,q:-3},'clock')
 break
 case 'scope':
 open('Richard','office',"Bên chi nhánh thứ hai vừa gọi","Anh lỡ kể chuyện chạy thử trong buổi họp sáng nay. Giờ quản lý bên kia hỏi thứ Hai có cài luôn cho họ được không.\nAnh chưa nhận lời đâu. Có gì cho họ xem trước được không em?")
 opt("Anh cho em gửi lại phạm vi đã ký nhé. Đợt này chỉ một cửa hàng thôi.","Emily trả lời cả nhóm. “Đúng rồi, lần này chỉ bên mình.” Richard nhắn riêng nhờ bạn ghi lại những gì cần có để mở thêm quầy.",{clear:true,q:4},'file')
 opt("Em quay một đơn từ lúc đặt đến lúc hủy. Anh gửi họ xem trước nhé.","Tối đó ca trưởng xin đường dẫn. Đến lượt nhân viên mới vào ca, cô mở luôn đoạn phim trên điện thoại.",{p:4,clip:true},'video')
 break
 case 'coffee':
 open('Emily','store',"Bạn uống cà phê không?","Mình lỡ pha hai ly rồi. Còn mười phút nữa mới tới giờ đông khách. Bạn muốn xem sổ hủy đơn luôn hay ra ngoài ngồi với mình một lát?")
 opt("Cho mình xem trang có nhiều đơn bị hủy nhất nhé.","Emily mở đúng trang có vệt cà phê tròn. Hai người thử lần theo một đơn và thống nhất phải giữ cả giờ hoàn tiền lẫn chữ ký của bếp.",{q:4,clear:true},'file')
 opt("Ra ngoài đi. Ngày nào bạn cũng đến sớm thế này à?","“Năm giờ mình mở cửa. Bốn rưỡi đã có người đứng chờ mua mang đi rồi.” Giờ bạn hiểu vì sao cả ca sáng im lặng mỗi lần nghe đến chuyện ở lại muộn.",{t:-6,rapport:true},'coffee')
 break
 case 'job':
 open('Quân','office',"Cậu còn nhớ cái phòng họp dột nước không?","Bọn tớ vẫn ngồi ở đấy. Vẫn phải kê cái xô mỗi khi trời mưa.\nTớ hỏi thẳng nhé. Dự án bên này chậm mất hai tuần, cả nhóm muốn mời cậu về phụ trách. Có điều sếp muốn cậu bắt đầu ngay sáng thứ Bảy cậu chạy thử. Còn cách nào xoay được không?")
 opt("Gửi tớ xem kế hoạch nhé. Ngày bắt đầu có lùi được không?","“Để tớ vào hỏi sếp luôn. Bốn giờ tớ báo.” Một phút sau, bản kế hoạch cũ hiện lên trong hộp thư của bạn.",{interview:true},'calendar')
 opt("Thứ Bảy tớ phải ở đây rồi. Cậu tìm người khác cho kịp nhé.","“Ừ, tớ đoán thế. Hôm nào về ăn trưa nhé, quán dưới nhà vẫn nhớ cậu đấy.” Bạn đóng thư, quay lại lịch chạy thử.",{t:-4},'close')
 break
 case 'reply':
 open('Quân','office',"Họ chịu lùi ngày rồi","Tớ vừa ra khỏi phòng sếp. Họ đợi được đến sau hôm nghiệm thu.\nTuần sau cậu có muốn ghé qua nói chuyện không? Tớ giữ lịch cho cậu đến hết chiều nay.")
 opt("Được, cậu giữ cho tớ một buổi tuần sau nhé.","Một lời mời họp vừa đến. Trong danh sách khách mời có ba cái tên đã lâu bạn chưa thấy đứng cạnh nhau.",{job:true},'calendar')
 opt("Tớ chưa dám nhận lịch. Cứ gặp các bạn khác trước nhé.","“Ừ. Khi nào rảnh thì gọi tớ, kể cả chỉ để uống cà phê.” Bạn để lại dấu sao trên lá thư.",{t:-3},'chat')
 break
 case 'break':
 open('Michael','office',"Xuống ăn cơm không em?","Anh vừa thấy lịch trưa nay trống hẳn một ô, tưởng ứng dụng bị lỗi.\nMọi người đang xuống quán cơm góc đường. Anh giữ ghế cho em nhé?")
 opt("Có anh. Cho em ngồi cạnh Sarah, em còn nợ bạn ấy ly cà phê.","Sarah kể hồi mới đi làm, cô từng thử máy in đến hết ba cuộn giấy. Michael đặt đũa xuống. “Thì ra người bị trừ tiền văn phòng phẩm là anh.”",{m:5,h:3},'coffee')
 opt("Hôm nay em muốn đi bộ một lát. Cả nhà ăn trước đi.","Bạn đi qua hai ngã tư mới nhớ ra điện thoại vẫn nằm trên bàn. Bạn đi thêm một vòng nữa.",{t:-8},'leaf')
 break
 case 'check':
 open('Sarah','store',"Mượn được máy rồi","Ca trưởng vừa đưa chìa khóa cho mình. Mười phút nữa phải trả máy. Mình rút dây mạng thử một lần nhé? Hay bạn muốn xem họ khớp sổ cuối ca?")
 opt("Rút dây ngay sau khi hoàn tiền nhé. Để ý máy in giúp mình.",s.bug?'Sarah cắm dây trở lại. Phiếu vừa hủy chạy ra lần nữa. Cô chụp cả màn hình lẫn tờ phiếu.':'Máy kết nối lại. Sarah mở hàng đợi in cho bạn xem. Trống trơn.',{log:true,q:4},'quality')
 opt("Mình ngồi với ca trưởng đi. Hai cuốn sổ này lệch nhau ở đâu thế?","Một bên ghi giờ nhận đơn, bên kia ghi giờ trả tiền. Sarah kẻ thêm một cột ngay trên mẫu cũ. Lần này hai người tìm được đơn chỉ sau vài giây.",{p:4},'file')
 break
 case 'family':
 open(s.show?'Mia':'Sam','home',s.show?"Hàng ghế thứ ba":'Sáng thứ Bảy của ba người',s.show?"Bố ơi, con được đánh tiếng trống đầu tiên đấy!\nCô bảo sáng thứ Bảy của tuần thứ ba, đúng chín giờ là bắt đầu. Bố ngồi hàng thứ ba nha. Hàng đầu con phải cúi xuống mới thấy bố.":'Mia vẽ hẳn một tấm bản đồ công viên, có cả đường đi cho bố. Sáng thứ Bảy của tuần thứ ba mình đi lúc chín giờ được không anh?')
 opt(s.show?"Chín giờ nhé. Bố hứa.":'Chín giờ anh sẽ có mặt. Anh hứa với hai mẹ con.',"Sam gửi ảnh tờ lịch trên tủ lạnh. Quanh số 9 có một vòng tròn đỏ to bằng cả cái cốc.",{promise:true,h:5},'heart')
 opt(s.show?"Sáng đó bố còn vướng ở cửa hàng. Bố chưa dám hứa đâu.":'Sáng đó anh phải chạy thử. Anh chưa hứa được, em ạ.',"Sam nhắn riêng. “Em sẽ đưa con đi trước. Anh xong thì cứ đến thẳng chỗ mẹ con em nhé.”",{t:-4},'calendar')
 break
 case 'demo':
 open('Richard','store',"Một ly cà phê và hai tuần còn lại",(s.clip?'Đoạn phim em quay được chiếu tới ca tối rồi đấy. ':'')+"Lần này anh bấm hủy, cô pha chế giơ hai tay lên cho anh xem. Chưa kịp lấy cốc.\nEmily cười, nhưng vẫn muốn xem lúc cả hàng dài đứng chờ thì sao. Còn hai tuần nữa. Em có muốn đổi lịch làm của nhóm không?")
 plans();break
 case 'weekend':
 open('Mia','home',s.show?"Một, hai, ba…":'Chỗ giấu kho báu',s.show?"Bố nghe này. Cái nắp hộp bánh kêu giống trống của con lắm.\nBố đếm đến ba rồi con gõ nhé. Lần này bố đừng đếm nhanh quá!":'Bố ơi, con vẽ công viên xong rồi. Con giấu kho báu dưới cái cây to nhé? Nhưng mà làm sao để lúc đi tìm bố không nhìn lén bản đồ của con?')
 opt("Đợi bố ngồi xuống đã. Mình làm một dấu hiệu riêng nhé?","Hai bố con hẹn cứ giơ hai ngón tay rồi cụp một ngón xuống là bắt đầu. Mia bắt bạn làm lại năm lần cho chắc.",{signal:true,h:7},'heart')
 opt("Mắt bố díp lại rồi. Con chơi với mẹ một lúc cho bố ngủ tí nhé.","Lúc bạn thức dậy, trên gối có mẩu giấy gấp đôi. Mia vẽ một khuôn mặt nhắm mắt, bên dưới là ba chữ “Bố đang sạc”.",{t:-9},'moon')
 break
 case 'lead':
 open('Emily','store',"Bếp cần nghe ai xác nhận?",(s.rookie?'Thứ Bảy tới lại đúng ca của chị mới vào. ':'')+"Hôm qua khách đổi ý lúc món đã lên chảo. Ba người chạy vào bếp báo hủy, mỗi người đọc một mã khác nhau.\nLần tới mình muốn bếp chỉ nghe một người thôi. Bên bạn để ai đứng ra?")
 opt("Để Michael phụ trách. Mình sẽ cho anh ấy tập với cả hai đầu.","Michael đứng ở quầy, Sarah vào bếp. Sau hai lượt, Michael đã biết phải đợi bếp đọc lại mã rồi mới đặt điện thoại xuống.",{trained:true,m:5},'team')
 opt("Cho Sarah đi theo một tờ phiếu từ đầu đến cuối trước nhé.","Sarah dán ba tờ phiếu lên tường. Ở khoảng trống giữa quầy và bếp, cô viết “Ai gọi lại?” bằng bút đỏ.",{q:6},'quality')
 break
 case 'home':
 open('Sam','home',"Anh còn ở công ty không?","Em vừa bị đổi ca. Cô giáo bảo hôm nay Mia cứ đứng ở cửa nhìn ra bãi xe. Anh ghé đón con được không?")
 opt("Để anh đi. Em nhắn cô chờ anh một chút nhé.","Mia kể hết chuyện ở lớp trong năm phút đầu rồi ngủ gục. Đến khi con ngủ hẳn buổi tối, bạn mới mở lại bản báo cáo.",{h:6,t:4,pickup:true},'home')
 opt("Anh gửi em 20 USD bắt xe nhé. Em đón con giúp anh hôm nay được không?","Sam gửi ảnh hai mẹ con trên xe. Mia đang cài dây an toàn cho cả con thỏ bông. Tối đó bạn đi ngủ trước khi chuông báo thức được đặt.",{cash:-20,t:-6},'money')
 break
 case 'test':
 open('Sarah','store',"Còn một suất trước giờ mở cửa","Bên thiết bị vừa gọi. Nếu mình nhận ca sớm, họ để chìa khóa ở quầy bảo vệ. Nếu trả lại suất đó, họ chịu bớt phí hỗ trợ.\nHọ đang đợi mình gọi lại. Bạn chọn bên nào?")
 opt("Giữ ca sớm nhé. Mình sẽ qua lấy chìa khóa.","Sáng hôm sau, lúc ca trưởng kéo cửa lên, Sarah đã thử xong lượt đầu và đang dán lại cuộn giấy in.",{early:true,p:4},'calendar')
 opt("Trả lại suất đó đi. Bạn hỏi giúp mình họ bớt được bao nhiêu nhé.","Hóa đơn mới về lúc trưa. Dòng phí hỗ trợ giảm 300 USD. Sarah gửi thêm một chữ “Xong!”.",{b:300},'money')
 break
 case 'rest':
 open('Sam','home',"Đi bộ với em một vòng không?",(s.pickup?'Mia bảo hôm anh đón, con kể chưa hết chuyện đã ngủ quên. ':'')+"Mới Chủ nhật mà em đã thấy anh mở lịch thứ Bảy tới ba lần rồi.\nMia còn thức đấy. Anh muốn ở nhà chuẩn bị với con hay xuống dưới đi bộ với em một lát?")
 opt("Anh ở lại với con nhé. Hình như con còn muốn tập thêm.","Mia thử giơ hai ngón tay rồi cụp một ngón xuống. “Bố nhớ chưa? Con đứng xa lắm đấy.”",{signal:true,h:5},'star')
 opt("Mình đi nhé. Đợi anh để điện thoại ở nhà đã.","Hai người vòng qua tiệm bánh cũ. Sam ghé nhìn giá bánh trong tủ kính. “Anh nhớ hồi mình mua một cái còn phải chia đôi không?”",{t:-7,h:3},'leaf')
 break
 case 'risk':
 open('Sarah','store',s.bug?"Hai phiếu cùng một mã":'Đơn 47 đã hủy',s.bug?"Mình đang cầm hai phiếu số 47. Cùng món, cùng giờ. Khách đã nhận lại tiền rồi.\nLúc mạng có lại, máy in nhả thêm một tờ. Nếu bếp không hỏi lại thì giờ đã có hai phần ăn nằm trên bàn.":'Mình đã hỏi tận bếp rồi. Khách nhận lại tiền, bếp dừng đúng món. Còn một ca trống, mình thử dồn đơn như giờ ăn trưa hay tập dùng phiếu giấy?')
 opt(s.bug?"Thuê máy giả lập để tìm đúng phiên bản bị lỗi · 500 USD":'Thuê máy giả lập giờ cao điểm · 500 USD',s.bug?"Sarah gửi ảnh hai màn hình đặt cạnh nhau. Chỉ máy bên phải in thêm phiếu. Cô đã tìm ra phiên bản gây lỗi, còn phải thử bản sửa.":'Sarah cho cả trăm đơn đổ vào cùng lúc. Máy kêu liên hồi, nhưng cuối cùng số phiếu vẫn khớp với số đơn.',{b:-500,evidence:true,q:5},'screen')
 opt("Mình tập dùng phiếu đỏ với ca trưởng trước đã.","“Bốn bảy, hủy cả đơn.” Từ trong bếp có tiếng đọc lại đúng từng chữ. Michael dán quy trình bên cạnh điện thoại.",{manual:true,p:3},'file')
 break
 case 'prep':
 open('Michael','office',"Anh giữ được thêm một ca","Bên hỗ trợ vừa báo có người trống lịch chiều nay. Nếu thuê thì họ chạy thử riêng, mình phải ở lại so hai bộ kết quả.\nCòn nếu tự làm, anh chia nhóm ra kiểm tra giữa hai ca. Em thấy sao?")
 opt("Thuê họ chạy thử riêng đi anh. Em ở lại so kết quả · 400 USD","Lúc bảo vệ gõ cửa, bạn vừa dò xong dòng cuối cùng. Hai bên khớp nhau. Cơm hộp trên bàn đã nguội.",{b:-400,p:6,t:5},'quality')
 opt("Mình tự kiểm tra giữa hai ca nhé. Đừng giữ mọi người lại muộn.","Sarah viết ra ba tình huống rồi đổi giấy cho Michael. Họ bắt được một chỗ ghi nhầm mã trước khi hết ca.",{q:3,m:5},'team')
 if(s.bug&&(s.log||s.evidence||s.early||s.observed))opt("Khoan thuê thêm người. Thử lại bản sửa lúc quầy đông nhất đi anh.","Sarah rút dây, cắm lại rồi đứng chờ. Máy in im lặng. Cô quay cả đoạn đó gửi Emily, kể cả mười giây cuối chẳng có gì xảy ra.",{fixed:true,q:4},'quality')
 break
 case 'last':
 open('Michael','office',"Trước khi anh khóa cửa",(s.bug&&!s.fixed?'Vụ in trùng vẫn chưa xong em ạ. ':'')+(s.help?'Hôm trước em nhận ca cho anh đi đón con. Mai đến lượt anh nhé. ':'')+"Anh còn ở văn phòng một tiếng nữa. Sáng mai em có hẹn với Mia phải không?\nNếu muốn anh đứng quầy thay thì mình tập dượt lần cuối bây giờ. Sarah cũng đang ở đây, máy thật vẫn chưa đóng thùng.")
 opt("Mai anh cầm ca giúp em. Giờ mình thử đổi vai một lượt nhé.","Michael nhấc máy gọi ca trưởng. Lần này anh tự đọc mã, chờ xác nhận rồi ghi giờ. Bạn đứng cạnh mà chẳng phải nhắc câu nào.",{trained:true,m:3},'team')
 opt("Nhờ Sarah mở máy ra lần nữa. Em muốn tự xem lúc nối mạng lại.","Khi giấy ngừng chạy, trên bàn chỉ có đúng một phiếu. Sarah ký tên bên cạnh mã đơn rồi mới rút phích cắm.",{fixed:true,q:4},'screen')
 opt("Em sẽ xin Emily cho dùng phiếu giấy nếu máy gặp chuyện.","Emily gửi lại bản có chữ ký. Cô gạch dưới hai chữ “một quầy” rồi ghi thêm “Phải có người trực”.",{permit:true},'file')
 break
 case 'fault':
 open('Sarah','hall',"Phiếu 47 lại in ra","Bạn nghe máy được không? Nó lại in hai lần. Emily đang đứng ngay đây.\nMình có bản sửa trong máy. Mình ở lại chạy cho Emily xem được, nhưng trưa nay phải có người thay. Mình đã hẹn đưa mẹ đi khám rồi."+(s.permit?' Emily bảo phương án chạy một quầy bằng phiếu giấy vẫn còn hiệu lực.':''))
 opt("Bạn chạy giúp mình nhé. Mình hứa trưa sẽ có người thay bạn.","Sarah gửi một đoạn phim ngắn. Máy ngừng in ngay khi bấm hủy. Tin tiếp theo chỉ có hai chữ. “Trưa nhé.”",{debt:true,attend:true,fixed:true},'video')
 opt("Mình tới ngay. Bạn mở sẵn bản sửa giúp mình.","Bạn vừa kịp thấy tờ phiếu cuối cùng rơi xuống khay. Emily gật đầu. Đến khi bạn nhìn lại đồng hồ thì đã qua chín giờ.",{fixed:true,t:5},'quality')
 if(s.trained||s.permit||s.manual)opt("Để Michael dùng phiếu đỏ. Bạn nhờ bếp đọc lại mã nhé.",s.trained||s.manual?'Michael chờ bếp đọc lại từng mã rồi mới gạch tên món. Không ai phải đổ đi đĩa nào.':'Ca trưởng đọc nhầm số bàn thành mã đơn. Lúc Michael gọi lại, ba món đã ra khỏi bếp.',{attend:true,waste:!s.trained&&!s.manual,m:2},'team')
 break
 case 'call':
 open('Michael','hall',"Em có bảy phút không?","Máy chạy rồi. Nhưng ca trưởng mới cứ đọc số bàn thay vì mã đơn. Emily muốn anh hướng dẫn lại trước khi mở quầy.\nAnh bật loa ngoài nhé?")
 opt("Anh bật loa đi. Em chỉ cho chị ấy từng dòng.","“À, cái số nằm sát mép giấy ấy à?” Lần thứ hai chị đọc đúng. Bạn tắt loa. 09:01.",{t:5},'phone')
 opt("Khoan mở quầy. Anh xin Emily lùi đến chín rưỡi giúp em.","Emily lật tấm bảng trên cửa. Khi quầy mở lại, hàng khách mua đồ ăn sáng đã vãn.",{attend:true,late:true},'clock')
 break
 case 'quiet':
 open('Sam','hall',"Anh tới đâu rồi?",(s.trained?'Anh bảo có Michael trông quầy rồi mà. ':'')+"Mia vừa hỏi em lần thứ ba là bố mặc áo màu gì. Con bảo biết màu áo thì tìm bố nhanh hơn.\nCòn sáu phút nữa thôi anh.")
 opt("Anh đây rồi. Để anh cất điện thoại đã.","Bạn gạt chuông sang im lặng. Sam nhìn thấy bạn trước, khẽ nhích sang một bên.",{attend:true,h:6},'heart')
 opt("Anh vẫn muốn ghé qua quầy. Em cứ ở với con nhé.","Bạn ngồi xuống bên cạnh Michael, mỗi người cầm một xấp hóa đơn. Khi xếp xong, màn hình đã hiện tin nhắn của Sam.",{m:5,t:3},'team')
 break
 case 'sign':{
 const ok=s.p>=100&&s.q>=65
 open('Emily','store',"Mình ký phần nào hôm nay?",(s.debt?'Sarah vừa hỏi mình ai thay ca chiều. Bạn báo cho bạn ấy trước nhé. ':'')+(ok?"Mình còn một việc trước khi ký. Cho mình tự đặt một món rồi hủy nhé. Mình muốn nghe bếp xác nhận đúng số đơn đó.":'Mình xem lại hồ sơ rồi. Hôm nay mình chỉ ký được phần đã chạy ổn ở quầy. Bạn muốn mình ghi những gì vào biên bản?'))
 const done={signed:true,full:ok,chain:true}
 const msg=ok?'Emily áp điện thoại vào tai. Từ bếp vọng lên “Đã dừng món số 47”. Cô kiểm tra tiền hoàn rồi ký cả hai bản.':'Emily chỉ ký vào những dòng hai bên vừa thử xong. Cô để trống ô nghiệm thu toàn bộ.'
 if(s.debt){
 opt("Mình nhận ca chiều. Sarah cứ đi đúng giờ nhé.",msg+' Sarah nhắn từ bãi xe. “Mình kịp đón mẹ rồi. Cảm ơn bạn.”',{...done,t:7},'clock')
 opt("Sarah, mình cần bạn ở lại hết ca chiều.",msg+' Sarah gọi điện đổi lịch khám. Một lúc sau, tên cô biến mất khỏi danh sách trực tự nguyện.',{...done,broken:true,m:-9,t:-4},'team')
 }else{
 const cost=s.late||s.issue&&!s.fixed?200:0
 opt((cost?'Mình chạy lại từ đầu · 200 USD':'Mời bạn thử hủy một đơn ngay tại quầy')+(ok?'':' để ghi lại kết quả'),msg,{...done,b:-cost},'video')
 opt("Hôm nay mình chỉ ký cho một quầy có người trực nhé.","Emily gạch bỏ phần mở rộng trong biên bản rồi ký nháy bên cạnh. Một quầy được phép mở, với điều kiện luôn có người trực.",{signed:true,m:4},'file')
 opt("Khoan ký đã. Mình muốn so lại sổ quầy với phiếu bếp.","Emily đậy nắp bút. “Được. Khi nào hai bên khớp số thì gọi mình.” Cô để lại bản chưa ký cho bạn.",{m:3},'pause')
 }
 break}
 }
 return a
}
function familyText(s){
 const memory=s.circle===true?'Trên tờ lịch ở nhà, hai vòng tròn đỏ của Mia vẫn nằm cách nhau gần ba tuần. ':s.circle===false?'Mia vẽ thêm một ngôi sao đỏ lên tờ lịch, giống hệt ngôi sao hôm bạn nhận việc. ':''
 return familyMoment(s)+(s.id==='end'?' '+memory:'')
}
function familyMoment(s){
 if(s.present){
  const hello=s.promise?'“Con biết bố sẽ đến mà.” ': '“Ơ, bố đến được này!” '
  if(s.show)return (s.signal?'Từ hàng ghế thứ ba, bạn giơ hai ngón tay rồi cụp một ngón xuống. Mia làm theo, nhấc dùi trống lên.':'Mia nheo mắt tìm bạn ở hàng ghế thứ ba. Vừa thấy bạn, con đánh luôn nhịp đầu tiên.')+' Tan buổi diễn, con chạy tới. '+hello
  return hello+(s.signal?'Mia giơ hai ngón tay, cụp xuống một ngón rồi kéo bạn về phía gốc cây có đánh dấu trên bản đồ.':'Mia dúi vào tay bạn tấm bản đồ nhàu nhĩ. “Bố đi đường này. Con nhắm mắt cho bố giấu lại đấy.”')
 }
 if(s.show)return (s.promise?'Sam giữ trống một chỗ ở hàng ghế thứ ba cho đến hết bài. ':'')+'Đoạn phim Sam gửi bắt đầu bằng tiếng trống. Bạn phải xem lại mới nhận ra Mia vẫn nhìn xuống hàng ghế thứ ba.'
 return (s.promise?'Hai mẹ con đợi thêm một lúc ở cổng rồi mới vào. ':'')+'Trong túi áo Mia có một chiếc lá gấp tư. “Kho báu của bố đấy. Con tìm hộ rồi.”'
}
function endingTitle(s){
 if(s.project?.kind&&s.project.kind!=='checkout')return campaign(s).endings[['Failure','Partial Success','Success','Outstanding'].indexOf(result(s))]
 return {Failure:'Tờ biên bản còn để ngỏ','Partial Success':'Một quầy được phép mở',Success:'Đơn cuối cùng trong sổ',Outstanding:'Ca sau tự mở quầy'}[result(s)]
}
if(typeof module!=='undefined')module.exports={start,next,scene,decide,result,forecast}


