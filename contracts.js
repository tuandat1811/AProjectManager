'use strict'
// Each brief owns its commercial terms, private events and handover criteria.
const contracts={
 checkout:{name:'Mercury',client:'Emily',type:'Trọn gói',icon:'coffee',title:'Thanh toán tại cửa hàng',brief:'Khách hủy đơn, tiền đã hoàn mà bếp vẫn làm món. Emily muốn thử lại ngay giờ đông khách.',amount:10000,discount:1000},
 stage:{
 name:'Sóng',client:'Lan',type:'Theo cột mốc',icon:'video',title:'Truyền hình trực tiếp lễ hội',
 amount:11000,discount:800,fee:600,bonus:900,
 brief:'Ba ban nhạc, hai sân khấu và một đường truyền dùng chung với khu bán vé. Lan cần phát trọn bài mở màn.',
 goal:'Bàn giao bản tổng duyệt, phát bài mở màn có đủ tiếng và hình, rồi giao bản ghi sạch cho đài.',
 terms:'Đài thưởng 900 USD nếu duyệt bản tổng duyệt ngay tuần đầu.',
 scope:[['Đường truyền dự phòng','Giữ một đường riêng cho âm thanh.'],['Ghi hình tại chỗ','Lưu bản gốc trên từng máy quay.']],
 crew:['Đạo diễn hình','Đồng bộ góc máy và lời dẫn.','Kỹ thuật âm thanh','Tách tiếng hát khỏi tiếng khán giả.','Điều phối sân khấu','Dẫn đội máy qua hai sân khấu.','Kiểm âm','Nghe thử trên điện thoại và tai nghe.'],
 risk:['Tập chuyển sóng','Michael tập chuyển cảnh khi đạo diễn vắng mặt.','Đo tín hiệu','Sarah thử đường truyền lúc mở cổng.'],
 resource:'xe truyền hình',demo:'Duyệt bản tổng duyệt',launch:'Lên sóng',partial:'Chỉ giao bản ghi',proof:'bản ghi sạch',proofKey:'master',
 sign:'Cho mình nghe đoạn khán giả hát theo nhé. Nếu tiếng khớp với hình và có bản sạch, mình gửi đài ngay.',
 good:'Lan gửi một đoạn phim quay từ phòng khách. Bố cô đang hát theo màn hình, nhanh hơn ca sĩ đúng nửa nhịp.',
 limited:'Lan xin một đêm để dựng lại. Khán giả sẽ xem bản phát lại vào sáng Chủ nhật.',
 fail:'Đèn đỏ trên máy quay tắt. Trong phòng dựng, Lan đánh dấu đoạn mất tiếng để sáng mai cả nhóm nghe lại.',
 endings:['Đêm trắng trong phòng dựng','Hẹn khán giả sáng mai','Bài hát lên sóng','Cả quảng trường cùng hát'],
 events:{
 kickoff:['Lan','Mic nào đang mở?','Vừa rồi khán giả nghe rõ tiếng mình gọi cơm qua bộ đàm. May mà mới thử nội bộ! Trước buổi tập tối nay mình khóa tiếng hậu trường hay nối nốt hai máy quay?',
 ['Tách hẳn tiếng bộ đàm nhé.','Lan gọi thêm hai suất cơm. Lần này chỉ tổ hậu cần trả lời.',{q:5,isolated:true},'phone'],
 ['Nối máy quay trước, anh sẽ nhắc mọi người tắt mic.','Đạo diễn nhìn thấy cả hai sân khấu trên một màn hình.',{p:6},'video']],
 scout:['Michael','Dây cáp đi lối nào?','Lối ngắn cắt ngang đường xe chở nhạc cụ. Đi vòng thì anh phải mượn thợ kéo dây đêm nay.',
 ['Thuê thợ kéo vòng qua khán đài · 450 USD','Chiếc xe tải đầu tiên đi qua. Không sợi dây nào nằm dưới bánh xe.',{b:-450,safe:true},'quality'],
 ['Dùng máng bảo vệ và cử người canh.','Đến lượt đổi ca, Michael phải đứng trông dây thay một bạn đi ăn.',{p:3,m:-3},'team']],
 demo:['Lan','Đài đang chờ đường dẫn','Họ muốn xem cả bài. Mình có một đoạn rất đẹp nhưng giọng hát hơi chậm so với môi. Còn hai mươi phút.',
 ['Căn lại tiếng rồi gửi nguyên bài.','Sarah dùng tiếng gõ dùi làm mốc. Đài trả lời “Duyệt”. Kế toán chuyển tiền thưởng.',{milestone:true,b:900,q:3},'clock'],
 ['Gửi đoạn đẹp trước, xin duyệt lại tuần sau.','Đài giữ lịch phát, nhưng bỏ khoản thưởng duyệt sớm. Đội quay kịp sang sân khấu hai.',{p:6},'send']],
 change:['Lan','Ca sĩ muốn đi xuống khán đài','Bạn ấy muốn hát câu cuối giữa đám đông. Dây máy quay không tới được. Mình có nhận thêm cảnh này không?',
 ['Mượn máy cầm tay · 350 USD','Khán giả vây quanh ống kính, hát át cả loa kiểm âm.',{b:-350,m:6},'video'],
 ['Giữ máy trên sân khấu, quay ngược về khán giả.','Đạo diễn đánh dấu điểm dừng bằng một miếng băng trắng.',{p:4},'eye']],
 proof:['Sarah','Ổ ghi chỉ còn chỗ cho một bản','Một bản có chữ chạy của nhà tài trợ, bản kia không có gì ngoài hình và tiếng. Đài cần bản thứ hai để phát lại.',
 ['Giữ bản sạch. Chữ mình ghép sau.','Sarah cất bản gốc vào hộp màu xanh, ghi rõ giờ bắt đầu.',{master:true,q:3},'save'],
 ['Xuất bản có chữ trước cho nhà tài trợ.','Nhà tài trợ duyệt luôn. Sarah giữ thẻ máy để sau dựng lại.',{p:6},'screen']],
 crisis:['Michael','Cổng vừa mở là hình đứng','Khách đang quét vé bằng cùng mạng với xe truyền hình. Anh có thể hạ độ phân giải hoặc xin thêm đường riêng.',
 ['Thuê đường riêng · 600 USD','Anh thử đẩy cả hai luồng. Không còn khung hình nào đứng lại.',{b:-600,safe:true},'speed'],
 ['Giảm độ phân giải, ưu tiên giữ tiếng.','Khung hình chạy lại. Trên màn hình lớn, tên ban nhạc hơi nhòe.',{q:-4,p:3},'screen']],
 last:['Sarah','Còn một lượt chạy trước khi tắt đèn','Mình còn thẻ máy và mười lăm phút. Bạn cần mình ghép bản sạch hay tập cho Michael chuyển nguồn?',
 ['Ghép lại và kiểm tra bản sạch.','Đoạn kết có đủ tiếng vỗ tay. Sarah niêm phong thẻ.',{master:true,q:3},'save'],
 ['Tập chuyển nguồn cho Michael.','Michael chuyển sang máy hai ngay giữa một nhịp trống.',{trained:true,m:4},'team']],
 morning:['Lan','Sáu phút nữa là lên sóng','Màn hình bên trái của mình vừa tối đen. Khán giả đã bắt đầu đếm ngược. Bạn nghe mình không?',
 ['Mình ở lại xe đến khi hết bài.','Bạn đổi cổng tín hiệu bằng tay. Bài mở màn lên trọn vẹn.',{fixed:true,attend:false},'video'],
 ['Nhờ Michael chuyển nguồn. Mình phải đi rồi.','Michael đeo tai nghe, đếm ngược từ ba.',{attend:true},'team']]
 }},
 archive:{
 name:'Dấu Mực',client:'Mai',type:'Cấp phép nội dung',title:'Triển lãm ảnh phố cũ',icon:'file',
 amount:10400,discount:600,fee:500,bonus:650,
 brief:'Một gia đình nhận ra người thân trong bức ảnh chưa rõ tác giả. Mai muốn mở kho ảnh trực tuyến đúng ngày khai mạc.',
 goal:'Mở bộ sưu tập trực tuyến có nguồn ảnh, giấy phép công bố và mô tả dành cho người dùng trình đọc màn hình.',
 terms:'Bảo tàng trả thêm 650 USD nếu nhận đủ quyền công bố bộ ảnh chính khi bàn giao.',
 scope:[['Bản trưng bày ngoại tuyến','Chuẩn bị bản xem tại bảo tàng nếu mạng chậm.'],['Danh mục nguồn gốc','Lưu từng lần chuyển giao ảnh gốc.']],
 crew:['Thiết kế trưng bày','Dàn trang trên màn hình nhỏ.','Kỹ sư dữ liệu','Đối chiếu mã phim với bản quét.','Điều phối tình nguyện viên','Hướng dẫn người trực phòng ảnh.','Biên tập viên','Rà tên phố và lời chú thích.'],
 risk:['Diễn tập mở cửa','Michael thử mở triển lãm thay quản lý.','Đọc thử không nhìn màn hình','Sarah nghe toàn bộ phần mô tả ảnh.'],
 resource:'máy quét phim',demo:'Xem thử phòng ảnh',launch:'Mở triển lãm',partial:'Mở phòng ảnh chọn lọc',proof:'giấy phép công bố',proofKey:'rights',
 sign:'Mình mở hồ sơ bức ảnh bến phà ngay đây nhé. Có giấy đồng ý thì mình đưa cả bộ lên mạng. Nếu thiếu, bức đó ở lại trong kho.',
 good:'Mai chuyển tiếp một lá thư. “Mẹ tôi đứng ở mép ảnh, tay ôm cái làn. Lần đầu tiên các cháu được thấy bà hồi trẻ.”',
 limited:'Khách vào xem những ảnh đã đủ giấy tờ. Khung trống ở cuối phòng có một dòng chữ nhỏ “Chúng tôi vẫn đang tìm tác giả”.',
 fail:'Mai khép cửa phòng ảnh. Cô để lại số điện thoại của gia đình cho bạn gọi vào sáng thứ Hai.',
 endings:['Những tấm ảnh còn trong hộp','Phòng ảnh chọn lọc','Phố cũ mở cửa','Một gia đình tìm lại nhau'],
 events:{
 kickoff:['Mai','Cái làn ở góc ảnh','Một bác vừa gọi. Bác nhận ra mẹ mình nhờ cái làn mây sát mép bức ảnh bến phà. Bản cắt trên web lại mất đúng góc ấy.',
 ['Giữ nguyên khung hình, sửa lại trang.','Mai gửi lại bản đầy đủ. Bác khoanh tròn cái làn bằng bút đỏ.',{q:5},'eye'],
 ['Để ảnh thu nhỏ, thêm nút xem bản gốc.','Khách có thể mở cả tấm mà đội không phải dàn lại trang.',{p:5},'expand']],
 scout:['Sarah','Hai cuốn sổ ghi hai năm khác nhau','Bìa phim đề 1968, trong sổ lại ghi 1971. Có nên hỏi người từng tráng phim không?',
 ['Mời bác ấy tới nhận diện phim · 300 USD','Bác chỉ vào mép phim. “Năm đó xưởng mới đổi dấu này.” Mai tìm được cả tên người chụp.',{source:true,b:-300},'file'],
 ['Ghi khoảng năm và công khai phần chưa chắc.','Mai thêm dấu hỏi vào chú thích. Bên dưới đã có người gửi manh mối.',{p:4},'chat']],
 demo:['Mai','Nghe thử lời giới thiệu đi','Trình đọc màn hình vừa đọc “ảnh gạch dưới không không bảy” ba lần liền. Một bác trong nhóm xem thử bật cười.',
 ['Viết lại mô tả ngay với nhóm xem thử.','Bác đề nghị nhắc đến tiếng chuông phà. Mai để chi tiết ấy trong phần hồi ức.',{accessible:true,q:4},'team'],
 ['Sửa mẫu nhập để mọi ảnh sau đều có mô tả.','Biên tập viên không còn bỏ sót ô mô tả. Ảnh cũ vẫn cần rà lại.',{p:6},'file']],
 change:['Michael','Bản quét nặng hơn dự kiến','Một trang ảnh mất gần một phút mới tải trên điện thoại của anh. Em muốn thử bản nhẹ hay mua thêm dung lượng?',
 ['Tạo bản xem trước cho từng ảnh.','Ảnh hiện lên ngay, khách chỉ tải bản lớn khi phóng to.',{safe:true,p:2},'screen'],
 ['Giữ độ nét, thuê thêm máy chủ · 400 USD','Vết mực trên góc ảnh vẫn rõ khi phóng lớn.',{b:-400,q:5},'speed']],
 proof:['Mai','Người nhà vừa gửi thư','Họ cho phép treo bản giấy. Mình đọc đi đọc lại mà không thấy chữ nào nói đến đăng trên mạng.',
 ['Xin phụ lục riêng cho bản trực tuyến.','Người đại diện ký và gửi lại trước bữa tối. Mai ghim thư vào hồ sơ.',{rights:true},'file'],
 ['Tách riêng ảnh đó, làm tiếp phần còn lại.','Bức bến phà chuyển sang khu vực chưa công bố. Nhóm kịp nhập thêm hai hộp phim.',{p:6},'load']],
 crisis:['Sarah','Bản mô tả vẫn còn mã tệp','Có người dùng thử bằng tai nghe vừa nhắn. Họ đi tới cuối phòng mà vẫn chưa biết bến phà nằm ở đâu.',
 ['Cùng người xem nghe lại từng trang.','Lần này người thử tự tìm được đường quay về phòng đầu tiên.',{accessible:true,q:4},'quality'],
 ['Thuê biên tập viên đọc soát · 450 USD','Từng lời mô tả được sửa trong đêm. Mai đánh dấu đã nghe đủ.',{accessible:true,p:4,b:-450},'team']],
 last:['Mai','Trước khi gửi đường dẫn cho báo chí','Mình còn đủ giờ cho một việc. Bạn giúp mình kiểm tra quyền đăng lần cuối hay thử mở cả kho ảnh trên điện thoại?',
 ['Gọi người đại diện để xác nhận văn bản.','Bản cho phép đăng trực tuyến đã nằm trong thư mục bàn giao.',{rights:true},'phone'],
 ['Thử mở kho ảnh cùng lúc trên nhiều máy.','Michael tìm được một ảnh quá lớn và thay bản xem trước.',{safe:true,p:4},'screen']],
 morning:['Mai','Máy ở sảnh hiện màn hình trắng','Các bác trong câu lạc bộ nhiếp ảnh đến sớm quá. Mình có nên mở bản xem tại chỗ không?',
 ['Mình vào phòng máy, bạn dẫn khách xem bản giấy trước.','Bạn khởi động lại máy ở sảnh. Trang chủ hiện ra khi khách vừa xem xong bức đầu tiên.',{fixed:true,attend:false},'screen'],
 ['Để Michael mở bản dự phòng. Mình có hẹn với con.','Mai kéo ghế cho các bác ngồi chờ Michael.',{attend:true},'team']]
 }},
 route:{
 name:'Chuyến Sớm',client:'Duy',type:'Cam kết giờ giao',icon:'pin',title:'Điều phối xe giao sách',
 amount:10800,discount:700,fee:500,bonus:700,
 brief:'Ba trường học chờ sách trước lễ khai giảng. Một cây cầu sắp đóng và ứng dụng chỉ đường chưa biết tin.',
 goal:'Giao đúng thùng cho ba trường, lưu biên nhận ngay cả khi mất mạng và đồng bộ về kho.',
 terms:'Hợp tác xã thưởng 700 USD khi đủ ba trường ký nhận đúng giờ. Giao muộn chỉ được nghiệm thu một phần.',
 scope:[['Sổ giao nhận giấy','Mỗi tài xế mang một bộ phiếu dự phòng.'],['Danh sách ngoại tuyến','Lưu lịch sử đồng bộ trên máy tài xế.']],
 crew:['Lập trình bản đồ','Tính lại đường khi đổi điểm giao.','Kỹ sư di động','Kiểm tra biên nhận khi điện thoại mất sóng.','Trưởng đội xe','Kèm tài xế chạy tuyến mới.','Kiểm hàng','So mã thùng với danh sách lớp.'],
 risk:['Chạy thử tuyến','Michael thử điều phối xe thay bạn.','Kiểm tra vùng mất sóng','Sarah đánh dấu đoạn đường không có mạng.'],
 resource:'máy quét mã',demo:'Chạy thử xe đầu tiên',launch:'Xe đến trường',partial:'Bàn giao từng điểm',proof:'biên nhận ngoại tuyến',proofKey:'receipt',
 sign:'Ba cô thủ thư đang chờ mình xác nhận. Bạn mở giúp mình biên nhận trên xe cuối nhé, nhất là đoạn qua vùng không có sóng.',
 good:'Duy gửi ảnh ba con dấu cạnh nhau. Trong góc ảnh, một cậu bé đã kịp mở cuốn truyện ngay trên nắp thùng.',
 limited:'Duy ký từng điểm đã đối chiếu được. Xe cuối đỗ ở sân trường để cô thủ thư đếm lại sách.',
 fail:'Tài xế trả chìa khóa cho Duy. Cả nhóm hẹn quay lại kho lúc sáu giờ sáng để đối chiếu từng thùng.',
 endings:['Đèn kho vẫn sáng','Từng trường ký riêng','Đủ ba con dấu','Sách tới trước tiếng trống'],
 events:{
 kickoff:['Duy','Hai trường cùng tên','Anh tài mới vừa gọi hỏi sao trên bản đồ có hai trường Hòa Bình. Một trường ở trên đồi, một trường ở sát sông. Trên thùng thì chỉ ghi mỗi tên.',
 ['Thêm mã trường cạnh tên trên từng thùng.','Cô thủ thư gửi lại ảnh hai nhãn mới. Nhìn từ xa cũng phân biệt được.',{q:5},'file'],
 ['Chia hàng theo xe ngay khi rời kho.','Duy sơn hai vạch màu xuống nền. Xe nào bốc hàng ở vạch đó.',{p:5},'team']],
 scout:['Michael','Cầu đóng từ mấy giờ?','Anh thấy biển cấm xe tải ở đầu cầu. Bản đồ vẫn dẫn qua đó. Mình cho một xe đi thử không?',
 ['Cho xe chạy thử đường đèo · 350 USD','Tài xế bấm giờ cả hai chiều. Anh đánh dấu lối rẽ sau trạm xăng.',{b:-350,safe:true},'pin'],
 ['Gọi bác bảo vệ hỏi giờ đóng cầu.','Bác đọc nguyên văn thông báo. Michael sửa giờ xuất phát trên lịch.',{p:4},'phone']],
 demo:['Duy','Xe về rồi, trên máy vẫn đang đi','Tài xế cầm biên nhận về tận kho nhưng trên màn hình xe vẫn chưa tới trường. Bạn muốn ngồi cùng anh ấy thử lại không?',
 ['Tắt mạng rồi ký lại trên máy.','Sarah tìm được nút lưu nháp bị bàn phím che mất. Bản thử đã đồng bộ.',{receipt:true,q:4},'screen'],
 ['Cho xe thứ hai đi luôn để đo giờ.','Hai xe gặp nhau ngay chỗ quay đầu. Duy đổi thứ tự vào cổng.',{p:6},'clock']],
 change:['Duy','Thêm một thùng truyện được không?','Có người tặng sách vào phút cuối. Cô thủ thư bảo mấy đứa nhỏ cứ hỏi bao giờ có truyện mới.',
 ['Xếp lại xe, chừa một ngăn riêng.','Mấy bác tài chuyền tay nhau đọc tên truyện hồi bé.',{m:7},'heart'],
 ['Gửi theo chuyến sau, giữ nguyên danh sách.','Duy ghi tên người tặng vào sổ rồi khóa cửa xe.',{p:4},'file']],
 proof:['Sarah','Chữ ký nằm ở đâu rồi?','Qua khúc cua là mất sóng. Mình ký thử ba lần. Đến chân đồi máy lại gửi cả ba.',
 ['Chỉ giữ một biên nhận cho mỗi điểm giao.','Sarah đi lại đoạn đường đó. Về đến kho chỉ còn một chữ ký.',{receipt:true,q:4},'quality'],
 ['Dùng sổ giấy cho chuyến này, sửa sau.','Tài xế cất bản giấy vào túi chống nước. Nhóm chuyển sang xếp tuyến.',{manual:true,p:5},'file']],
 crisis:['Michael','Lịch sửa cầu đổi rồi','Đội thi công vừa kéo rào tới sớm hơn một ngày. Anh có thể thuê xe nhỏ qua đường làng hoặc đưa đoàn lên đèo.',
 ['Thuê xe nhỏ trung chuyển · 550 USD','Bác tài chạy thử qua con ngõ hẹp nhất. Còn vừa một gang tay.',{safe:true,b:-550},'money'],
 ['Đi đường đèo, gom các điểm gần nhau.','Duy vẽ lại thứ tự giao trên kính xe bằng bút lông.',{p:3},'pin']],
 last:['Sarah','Mai mình ngồi xe nào?','Nếu đi xe cuối mình sẽ kiểm tra được chữ ký khi mất mạng. Còn xe đầu cần một người nhớ đường vòng.',
 ['Bạn lo biên nhận xe cuối nhé.','Sarah lưu thử rồi khởi động lại máy. Chữ ký vẫn còn nguyên.',{receipt:true},'save'],
 ['Đi xe đầu, chỉ đường cho cả đoàn.','Sarah gửi từng ngã rẽ vào nhóm tài xế.',{safe:true,p:3},'pin']],
 morning:['Duy','Xe cuối vừa gọi','Anh tài xế đang ở trước một cổng trường khóa kín. Cô thủ thư bảo cổng sau vẫn mở. Bạn có thể ở lại chỉ đường không?',
 ['Mình ở lại gọi video tới khi anh ấy vào sân.','Bạn nhận ra cây phượng sau thư viện. Xe lùi lại đúng một ngã rẽ.',{fixed:true,attend:false},'video'],
 ['Để Michael dẫn xe vào. Mình đi gặp Mia.','Michael cầm điện thoại, hỏi tài xế đang nhìn thấy biển gì.',{attend:true},'phone']]
 }}
}
function campaign(s){return s.project?.kind&&s.project.kind!=='checkout'?contracts[s.project.kind]:null}
function campaignQueue(){
 return [['kickoff',0,'T2 · 08:30'],['scout',1,'T3 · 10:00'],['family',3,'T4 · 19:00'],['demo',4,'T6 · 10:00'],['weekend',5,'T7 · 09:30'],
 ['change',5,'T2 · 09:00'],['home',8,'T4 · 19:30'],['proof',9,'T6 · 14:00'],['rest',10,'CN · 17:00'],
 ['crisis',10,'T2 · 09:00'],['followup',11,'T3 · 11:30'],['last',14,'T6 · 15:40'],['launch',15,'T7 · 08:54'],['sign',15,'T7 · 12:00']]
}
function contractScene(s,c){
 const key=s.id==='launch'?'morning':s.id
 if(key==='sign'){
  const full=s.p>=100&&s.q>=65&&s[c.proofKey]&&!s.late&&(s.project.kind!=='archive'||s.accessible)
  const bonus=full&&s.project.kind!=='stage'?c.bonus:0
  return {who:c.client,place:'office',title:'Biên bản bàn giao · '+c.name,body:c.sign+'\n'+(full?'Mình vừa kiểm tra xong. Đủ hồ sơ để ký rồi.':!s[c.proofKey]?'Mình chưa có '+c.proof+'. Tạm thời chỉ ký được một phần thôi.':s.late?'Mình đã lỡ giờ hẹn. Hôm nay chỉ ký được một phần.':'Còn việc chưa xong. Hôm nay mình chỉ ký được một phần.'),options:[
   [full?'Ký biên bản bàn giao đầy đủ':c.partial,full?'Hai bên đã ký.'+(bonus?' Kế toán xác nhận khoản thưởng '+bonus+' USD.':''):c.limited,{signed:true,full,chain:full,b:bonus},'file'],
   ['Khoan ký, hẹn khách hàng kiểm tra lại.',c.fail,{},'pause']]}
 }
 const event=key==='followup'?followupEvent(s):c.events[key]
 if(!event)return null
 const [who,title,body,...choices]=event
 const options=[]
 for(const [label,text,e,symbol] of choices){
  const effect={...e}
  let msg=text
  if(s.b+(effect.b||0)<500*(15-s.d))continue
  if(key==='morning'&&effect.attend){
   const ready=s.safe||s.trained||s.manual||!s.bug
   effect.late=!ready
   msg+=ready?' Vài phút sau anh nhắn “Ổn rồi, cứ ở với con đi”.':' Phải nửa tiếng sau anh mới gọi lại. Cả nhóm đã lỡ giờ hẹn.'
  }
  options.push([label,msg,effect,symbol])
 }
 const team=s.project.ops?'Hà':'Linh'
 const context=key==='kickoff'?'\n'+(s.project.dev?'Minh':'An')+' và '+team+' vừa đến. Mình bắt đầu từ đâu nhỉ?':key==='morning'&&(s.safe||s.trained||s.manual)?'\nMichael vừa nhắn là anh ấy có phương án dự phòng.':''
 return {who,title,body:body+context,place:key==='morning'?'hall':'office',options}
}


function followupEvent(s){
 if(s.project.kind==='stage'){
  if(s.isolated)return ['Lan','Một câu hát mộc','Từ hôm bạn tách đường tiếng, mình nghe rõ cả ca sĩ ngân nga trước khi ra sân khấu. Cô ấy cho phép dùng mấy giây đó để mở đầu.',
   ['Thu riêng làm đoạn mở màn.','Lan vặn nhỏ nhạc nền. Trong tai nghe chỉ còn một giọng hát.',{q:4},'video'],
   ['Giữ kịch bản cũ, cho đội âm thanh nghỉ sớm.','Kỹ thuật viên gấp tai nghe, lần đầu kịp xe buýt về nhà.',{m:5},'moon']]
  return ['Sarah','Lại nghe thấy bộ đàm','Đầu bản ghi có tiếng gọi đổi ca. Mình còn một bản thu từ bàn âm thanh. Bạn muốn ghép lại không?',
   ['Ghép lại ngay tối nay.','Sarah cắt bỏ tiếng bộ đàm và lưu thêm một bản sạch.',{master:true,m:-3},'save'],
   ['Để mình gọi đội kỹ thuật tách kênh trước.','Bộ đàm im hẳn trên đường phát. Bản thu cũ vẫn cần kiểm tra.',{q:4},'phone']]
 }
 if(s.project.kind==='archive'){
  if(s.source)return ['Mai','Bác thợ ảnh vừa quay lại','Bác mang theo cả âm bản gốc và số điện thoại người thừa kế. Họ đang rảnh, mình gọi luôn chứ?',
   ['Gọi ngay để xin phép đăng cả bộ.','Họ gửi văn bản đồng ý và nhờ Mai ghi tên tác giả dưới ảnh.',{rights:true},'phone'],
   ['Mời bác kể thêm về bến phà.','Mai ghi âm được tên những người trong ảnh, kể cả người lái phà.',{q:6},'chat']]
  return ['Mai','Một lá thư từ bên kia sông','Có người bảo cây cầu trong ảnh khánh thành tận năm 1970. Cô ấy còn giữ báo cũ. Mình có xin bản chụp không?',
   ['Xin bản chụp để sửa mốc thời gian.','Tờ báo xác nhận bức ảnh phải chụp sau năm 1970.',{q:5},'file'],
   ['Mở mục góp ý cho khách xem ảnh.','Đến chiều có ba lời nhắn mới. Đội biên tập chia nhau trả lời.',{m:4},'chat']]
 }
 return ['Duy','Trời bắt đầu đổ mưa',s.safe?'Đường vòng vẫn đi được. Còn chiếc xe trống, bạn muốn chở thêm bạt hay cho chạy trước dẫn đoàn?':'Mưa làm mất dấu sơn ở ngã rẽ rồi. Mình còn một xe chạy trước được.',
  ['Cho xe đi trước đánh dấu đường.','Bác tài gửi vị trí từng ngã rẽ vào nhóm.',{safe:true},'pin'],
  ['Chở bạt và bọc lại các thùng sách.','Mấy bác tài viết tên trường thật to bên ngoài lớp bạt.',{q:5},'quality']]
}
