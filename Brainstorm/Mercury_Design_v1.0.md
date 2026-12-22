# MERCURY · Chỗ ngồi hàng ghế thứ ba

**Thiết kế bản chơi thử v1.0 • Đi cùng GDD 2.2 • Tiếng Việt**

> Cửa hàng muốn biết liệu một khách hàng đã hủy đơn có còn nhận được món ăn không. Con gái bạn chỉ muốn biết sáng thứ Bảy, khi nhìn xuống hàng ghế thứ ba, con sẽ thấy ai.

## 1 · Brief cho người chơi

Bạn là trưởng nhóm vừa lên PM, bố của Mia. Bạn đã hứa dự buổi đánh trống đầu tiên của con. Trong ba tuần tới, bạn dẫn nhóm Mercury chạy thử thanh toán tại cửa hàng đầu tiên. Emily là người ký nghiệm thu. Richard tài trợ dự án và muốn mở rộng sang cả chuỗi.

**Mục tiêu chính** — Thanh toán xong, hủy được đơn, hoàn đúng tiền và bếp ngừng làm món. Emily cần chứng kiến luồng đầy đủ. Cô có thể ký cho một quầy chạy giới hạn nếu có cách hủy bằng tay và người chịu trách nhiệm. Điều đó giữ cửa hàng hoạt động, nhưng chỉ được tính là bàn giao một phần.

**Hai mục tiêu phụ** — Có đủ bằng chứng để mở rộng đúng giờ, không để ca sáng làm món thừa. Giữ đội ngũ sẵn sàng hỗ trợ ca sau và tôn trọng thỏa thuận nghỉ bù. Cho biết nếu kế hoạch hiện tại dự báo chưa hoàn tất trước buổi chạy thử.

## 2 · Nhân vật và cách thể hiện

| Nhân vật | Vai trò và hình ảnh | Động cơ, giọng và phản ứng |
|---|---|---|
| Michael | Technical Lead, kính vuông, áo xanh xắn tay | Muốn được tin tưởng. Nói ngắn, xác nhận người chịu trách nhiệm. Giao việc có diễn tập dẫn tới M28 |
| Sarah | QA Lead, tóc búi, áo khoác mù tạt | Cần bằng chứng tái hiện được. Nêu cụ thể máy nào, ca nào. Nhớ hứa nghỉ bù M29A |
| Emily | Đại diện khách, sơ mi trắng, bút đỏ | Ưu tiên hàng người ở quầy. Chỉ cô được ký chấp nhận chạy giới hạn |
| Richard | Sponsor, tóc muối tiêu, cà vạt nới | Cần có căn cứ mở rộng. Luôn hỏi còn bao nhiêu quầy và đến bao giờ |
| Sam | Bạn đời, tóc ngắn, áo len gạch | Muốn gia đình sắp xếp được thời gian. Đề nghị việc cụ thể, không phán xét |
| Mia | Con gái, tóc buộc lệch, váy xanh, dùi trống gỗ | Tìm bố ở hàng ba. Nhắc chi tiết từ lần tập hoặc dấu tay, không nói bằng thuật ngữ quản lý |

Michael và Sarah là Expert, Emily và Richard là Competent. Công việc khởi đầu Neutral, Sam và Mia Close. Khởi đầu có lời hứa dự mở màn, đến hạn 09:00 thứ Bảy tuần 3. Các diễn biến trong phiên cố định này dùng ký ức cụ thể. Không rút RNG hay chọn NPC ngẫu nhiên.

## 3 · Lịch 16 quyết định

Mỗi dòng chỉ phát đúng một cảnh. Đọc từ trái qua phải, điều kiện đầu tiên đúng thắng. Mọi mã chỉ dùng một lần. Ba cơ hội chủ động nằm ở lượt 2, 10, 14. Năm cảnh đời sống là 4, 6, 9, 11 và 15.

| Lượt | Thời điểm | Chọn cảnh | Vai trò |
|---|---|---|---|
| 1 | T1 thứ Hai 08:30 | M01 | Chiến lược |
| 2 | T1 thứ Hai 14:00 | M02 | Cơ hội 1 |
| 3 | T1 thứ Ba | quầy → M03, còn lại M04 | Điều tra |
| 4 | T1 thứ Tư tối | quầy → M05, còn lại M06 | Đời sống |
| 5 | T1 thứ Sáu | tập → M07, còn lại M08 | Demo |
| 6 | T1 thứ Bảy | nhịp → M09, còn lại M10 | Đời sống |
| 7 | T2 thứ Hai | sổ → M11, còn lại M12 | Phạm vi |
| 8 | T2 thứ Ba | rõ → M13, còn lại M14 | Người phụ trách |
| 9 | T2 thứ Tư tối | sao → M15, còn lại M16 | Đời sống |
| 10 | T2 thứ Năm | dẫn → M17, còn lại M18 | Cơ hội 2 |
| 11 | T2 Chủ nhật | đưa → M19, còn lại M20 | Đời sống |
| 12 | T3 thứ Hai | khe → M21, còn lại M22 | Rủi ro |
| 13 | T3 thứ Tư | bằng chứng → M23, còn lại M24 | Chuẩn bị |
| 14 | T3 thứ Sáu 15:40 | bằng chứng → M25, nếu thiếu và có sổ → M26, còn lại M27 | Cơ hội 3 |
| 15 | T3 thứ Bảy 08:54 | Lượt 14 chọn A → M28, B → M29, C → M30 | Đời sống, cuộc gọi xen ngang |
| 16 | Cùng ngày, 12:00 | M28 A/B → M31/32. M29 A/B/C → M33/34/35. M30 A/B/C → M36/32/35 | Chốt hồ sơ với Emily |

Đối chiếu nhóm thư viện GDD-07 theo mã. Thiết lập và cơ hội gồm 01–02, 17–18. Công việc gồm 03–04, 07–08, 11–14, 21–22. Đời sống gồm 05–06, 09–10, 15–16, 19–20, 28–30. Hệ quả có điều kiện gồm 23–27. Nghiệm thu gồm 31–36.

Sau lượt 15, hiển thị ngay kết quả với Mia rồi mới sang buổi trưa. Lượt 16 là quyết định nghiệm thu bắt buộc của công ty. Không mở thêm menu cuối tuần. Lời mời “thứ Hai” ở M35 là hậu truyện.

## 4 · Thông số vận hành

- P tiến độ 10, B ngân sách 90 trên tổng 10.000 USD, Q chất lượng 70, M tinh thần 64. Cá nhân có S áp lực 25, H hạnh phúc 65, 300 USD riêng. Leadership Skilled, còn lại Basic. Không đến kỳ trả lương trong ba tuần.
- Mỗi ngày làm việc tăng 6 điểm P nhân hệ số chiến lược và hệ số Morale đầu ngày. Chi 500 USD. Tính P tới 0,001 điểm và M tới 0,1 điểm để loại sai số nhị phân. Dùng bảng chiến lược GDD-03. Cả tuần đầu áp dụng lựa chọn M01. Khóa chiến lược riêng cho bản thử để so sánh đường chơi. Hiện dự báo trước khi chọn, gồm đánh đổi của cả bốn phương án. Cảnh diễn ra trước khi kết sổ ngày, buổi tối sau kết sổ. Cộng các ngày đã qua đúng một lần. Thứ Bảy và Chủ nhật không phát sinh chi phí thường ngày.
- Trước lượt 1–16, số ngày làm việc đã kết sổ lần lượt là 0, 0, 1, 3, 4, 5, 5, 6, 8, 8, 10, 10, 12, 14, 15, 15. Tại mỗi cơ hội, hiện dự báo P ở ngày chạy thử nếu không thay đổi gì thêm, báo sớm khi dự kiến dưới 100%. Sau M24 hoặc M23, nếu P dự báo vẫn thiếu thì thông báo chạy thử chỉ có thể được ký một phần. Tại M31–36, nếu thiếu P hoặc Q, đổi lời hứa “nghiệm thu đủ” thành “thu thập bằng chứng cho lần sau”. Trước lựa chọn “đủ”, báo yêu cầu P=100, Q≥65 và điều kiện chưa đạt. Chứng cứ bổ sung vẫn có giá trị bàn giao cho khách.
- Trong ngoặc vuông là dữ liệu nội bộ. B tính bằng điểm phần trăm ngân sách ban đầu, 1 điểm bằng 100 USD. $ là tiền cá nhân. Từ khóa không kèm số là ký ức. Trước mũi tên là câu lựa chọn. Sau mũi tên là phản hồi, chỉ hiện sau khi người chơi xác nhận. Chọn xong ghi mã và tác động một lần.
- Toàn bộ 36 cảnh là bản thảo có thể nhập liệu. Ngày, vai, kênh và điều kiện kế thừa bảng trên. Cảnh chat hay thư dùng nền nơi người chơi đang đứng. Nếu rời hội trường, đổi sang quầy khi đã xác nhận. M32 dùng được cho cả M28B và M30B. M35 có thể có bản sửa hoặc giấy phép chạy bằng tay. Đặt thao tác chạy lại toàn luồng trong ca thử đến trưa, trước hạn chốt. Khi chưa đủ điều kiện, Emily xác nhận bằng văn bản phần đã hoạt động ngoại trừ M36B.

## 5 · Kịch bản và tác động của 36 cảnh

### M01 · Phòng họp · Richard

Mỗi phút cao điểm có mười đơn. Thứ Bảy tuần thứ ba, cửa hàng muốn thấy một đơn đã thanh toán được hủy mà bếp không làm thừa món. Ba tuần này ta ưu tiên điều gì?

- **A.** Giữ nhịp hiện tại → Cả nhóm giữ lịch bàn giao. [Balanced]
- **B.** Chạy trước tiến độ → Michael bỏ hai buổi rà soát chéo. [Delivery First]
- **C.** Thử kỹ từng luồng → Sarah giữ máy in thật cho nhóm. [Quality First]
- **D.** Bảo vệ thời gian của nhóm → Michael bố trí người thay ca. [People First]

### M02 · Chat · Michael

Buổi họp chiều bị hủy. Còn một tiếng trước khi cửa hàng đóng cửa. Em có thể ra quầy hoặc gọi nhà cung cấp máy in.

- **A.** Quan sát quầy giờ cao điểm → Ca trưởng gạch đơn hủy bằng bút đỏ. [quầy]
- **B.** Đọc nhật ký máy in → Có hai lần xác nhận cách nhau một giây. [log]

### M03 · Quầy · Emily

Một nhân viên giơ tờ phiếu đỏ lên. “Nếu mạng chậm, khách đã rời đi trước lúc bếp thấy tờ này.”

- **A.** Tập thử cách đọc lại mã đơn → Bếp và quầy thống nhất một câu xác nhận. [tập, M+5]
- **B.** Đề xuất thêm cảnh báo trên màn hình → Cả nhóm nhận thêm việc, bếp có tín hiệu dự phòng. [P−3, Q+6]

### M04 · Chat · Sarah

“Hai lần xác nhận chưa chắc là hai đơn. Muốn biết phải mượn máy thật. Chủ cửa hàng cần máy trước giờ trưa.”

- **A.** Thuê máy cùng loại, 400 USD → Sarah tái hiện được tình huống chậm mạng. [B−4, Q+6]
- **B.** Nhờ Michael diễn tập cách đối chiếu mã → Đội hỗ trợ tự làm được bước kiểm tra. [tập, M+5]

### M05 · Nhà · Mia

“Bố thử làm khách đi. Con đánh trống mỗi khi bố gọi món.” Con bé lôi hai chiếc đũa ra gõ lên nắp hộp.

- **A.** Ngồi lại chơi với con → Mia giao cho bố nhịp đếm đầu tiên. [nhịp, H+6]
- **B.** Quay một đoạn gửi ông bà rồi nghỉ sớm → Cả nhà nhận lại một tràng vỗ tay qua điện thoại. [S−7]

### M06 · Nhà · Sam

Máy tính vẫn sáng. Sam đặt hai chiếc đũa bên cạnh. “Con đang tìm người đếm nhịp. Anh còn nghe nổi tiếng gõ không?”

- **A.** Đếm tới bốn cùng Mia → Con bé dán tờ nhạc lên tủ lạnh. [nhịp, H+6]
- **B.** Nhờ Sam tập cùng con, tắt máy đi ngủ → Sáng hôm sau bạn tỉnh táo hơn. [S−7]

### M07 · Demo · Michael

Ca trưởng đọc đúng mã nhưng mất gần một phút. Richard hỏi có cần giữ bước này khi hàng người kéo ra tận cửa.

- **A.** Giữ bước đọc mã, rút gọn màn hình → Bớt hai lần chạm. [P+4]
- **B.** Giữ màn hình và quay clip hướng dẫn → Ca tối cũng có tài liệu. [sổ, Q+4]

### M08 · Demo · Sarah

Máy nhận thanh toán nhưng chưa trả phiếu. Richard muốn chuyển sang phần tiếp theo trước khi khách sốt ruột.

- **A.** Ghi hình trọn lần chờ → Ca tối biết cách nhận diện dấu hiệu. [sổ, Q+4]
- **B.** Chuyển thứ tự demo, kiểm tra lại sau → Đội tích hợp được bắt đầu sớm. [P+4]

### M09 · Nhà · Mia

Mia nhẩm “một, hai” ngay cả khi nhai. Vé cho buổi diễn tuần thứ ba sắp mở đặt chỗ. “Bố muốn ngồi đâu?”

- **A.** Chọn hàng ba để con nhìn thấy → Mia vẽ một ngôi sao lên sơ đồ ghế. [sao, H+5]
- **B.** Chọn ghế gần lối ra để phụ khiêng trống → Sam ghi tên bạn vào nhóm phụ huynh. [H+3, S−4]

### M10 · Nhà · Sam

Sam chìa tờ đăng ký phụ huynh. “Anh có muốn lấy chỗ ngồi hay tới sớm giúp bọn em xếp ghế?”

- **A.** Lấy chỗ ở hàng ba → Mia đánh dấu ghế bằng ngôi sao. [sao, H+5]
- **B.** Đăng ký giúp xếp ghế → Sam nhận lo phần vận chuyển. [H+3, S−4]

### M11 · Email · Emily

“Ca tối vừa dùng đoạn clip để giải quyết một đơn kẹt. Cho tôi gửi tài liệu này tới cả chuỗi được chứ?”

- **A.** Đồng ý nếu gắn nhãn bản thử → Emily xác nhận phạm vi qua thư. [rõ]
- **B.** Đợi khi quy trình ổn định, ưu tiên chạy nhanh → Ca tối giữ bản nội bộ. [P+3]

### M12 · Họp · Richard

“Cửa hàng thứ hai muốn dùng luôn bản demo. Tôi bảo họ chờ hay cho xem ngay?”

- **A.** Chốt bằng văn bản chỉ thử tại cửa hàng đầu → Emily xác nhận. [rõ]
- **B.** Cho xem một bản ghi gọn → Nhóm dùng lại bản ghi làm hướng dẫn. [P+3]

### M13 · Quầy · Emily

Emily gấp thư xác nhận lại. “Tôi chỉ cần biết khi tiền đã trả lại, ai chịu trách nhiệm báo bếp?”

- **A.** Giao Michael điều phối và cho tập thử → Michael gọi thử cả bếp lẫn thu ngân. [dẫn, M+4]
- **B.** Mời Sarah kiểm tra đường đi của phiếu → Sarah phát hiện một lệnh in chờ. [Q+5]

### M14 · Họp · Richard

Hai quản lý cùng gửi câu hỏi về buổi chạy thử. Michael đề nghị gom câu trả lời về một đầu mối.

- **A.** Để Michael điều phối → Anh gửi lịch gọi theo ca. [dẫn, M+4]
- **B.** Nhờ Sarah lập bộ tình huống kiểm tra chung → Hai cửa hàng dùng cùng một mẫu. [Q+5]

### M15 · Chat · Mia

“Bố thấy ngôi sao trên ghế chưa? Lúc mở màn con sẽ nhìn đúng chỗ đó.” Sam hỏi tối nay ai đưa con đi tập.

- **A.** Đưa Mia đi và để máy ở nhà → Con chỉ bạn dấu hiệu sắp vào nhịp. [đưa, H+6]
- **B.** Đặt xe cho hai mẹ con, 20 USD, rồi nghỉ → Sam gửi ảnh sân khấu. [$−20, S−8]

### M16 · Nhà · Sam

“Hội trường đổi sơ đồ ghế. Mai họ cần người xem lại đường bê trống.” Mia muốn dẫn bạn đi xem sân khấu tối nay.

- **A.** Cùng con đi xem hội trường → Mia chỉ bạn lối bên cạnh hàng ba. [đưa, H+6]
- **B.** Gửi Sam 20 USD tiền xe, tranh thủ ngủ → Sam nhận kiểm tra cả lối đi. [$−20, S−8]

### M17 · Báo cáo · Michael

“Ca tối tự đối chiếu xong mười đơn. Nếu cần, em có thể dẫn buổi kiểm tra thứ Sáu. Anh muốn dùng thời gian đó làm gì?”

- **A.** Rà giá thuê máy dự phòng → Nhà cung cấp giảm 300 USD chi phí đã dự trù. [B+3]
- **B.** Xin một khe kiểm thử sớm → Sarah đặt được lịch trước giờ mở cửa. [khe, P+4]

### M18 · Chat · Sarah

“Nhóm em có thể tự xử lý phần kiểm thử. Anh tranh thủ gọi nhà cung cấp hoặc hỏi cửa hàng về ca sáng nhé?”

- **A.** Đàm phán lại tiền thiết bị → Nhà cung cấp hoàn 300 USD. [B+3]
- **B.** Giữ chỗ thử máy trước giờ mở cửa → Sarah nhận được mã vào quầy. [khe, P+4]

### M19 · Nhà · Mia

Mia kê hai ghế trong phòng khách, ghế thứ ba để trống. “Bố có muốn nghe con tập hay chờ bất ngờ?”

- **A.** Nghe tổng duyệt → Hai bố con thống nhất một dấu tay bí mật. [dấu, H+5]
- **B.** Để dành bất ngờ và đi dạo với Sam → Sam nhắc giờ mở màn. [S−6]

### M20 · Nhà · Sam

Sam gửi cho bạn tấm vé ngồi hàng ba theo sơ đồ mới. “Mia bảo lần này đừng xem qua camera. Còn một tuần, mình chuẩn bị sao?”

- **A.** Cùng con làm một dấu tay chào từ xa → Mia tập đi tập lại. [dấu, H+5]
- **B.** Đi dạo cùng Sam và thống nhất đường đi → Hai người cũng có một giờ riêng. [S−6]

### M21 · Quầy · Sarah

Buổi thử sớm lộ một máy in cũ. Mất mạng là nó giữ lại lệnh, dù khách đã được hoàn tiền.

- **A.** Thuê bộ giả lập, 500 USD → Sarah xác định đúng phiên bản bị lỗi. [bằng chứng, B−5, Q+5]
- **B.** Chạy phương án thủ công với ca trưởng → Bếp phản hồi bằng mã đơn. [tập, P+3]

### M22 · Báo cáo · Michael

“Tiền hoàn đã vào tài khoản, nhưng bếp vừa in thêm một phiếu. Ta có thể thuê máy hoặc thử cách làm của ca tối.”

- **A.** Thuê máy để tái hiện, 500 USD → Sarah tìm được lệnh in bị treo. [bằng chứng, B−5, Q+5]
- **B.** Tập cách hủy đơn bằng phiếu đỏ → Ca trưởng làm mẫu cho nhóm. [tập, P+3]

### M23 · Email · Richard

“Tôi thấy đoạn ghi lỗi. Còn ba ngày. Nếu chỉ đủ một ca hỗ trợ, anh muốn ai có mặt?”

- **A.** Thuê người kiểm tra song song, 400 USD → Có thêm một lượt chạy độc lập. [B−4, P+6, S+5]
- **B.** Để đội tự kiểm tra giữa hai ca → Mọi người giữ được giờ về. [Q+3, M+5]

### M24 · Họp · Emily

“Phiếu đỏ dùng được lúc quán vắng. Muốn thử đúng giờ cao điểm thì phải bố trí thêm người.”

- **A.** Thuê thêm người trực, 400 USD → Nhóm hoàn tất kiểm tra sớm. [B−4, P+6, S+5]
- **B.** Tập với nhân viên trong ca thường → Cả quầy biết ai nhận phiếu. [Q+3, M+5]

### M25 · Chat · Michael

“Em nhận được bản ghi lệnh in. Còn đúng một tiếng trống chiều nay. Anh muốn thử với ai?”

- **A.** Cho Michael tập xin chữ ký → Emily gửi mẫu biên bản. [M+2]
- **B.** Tìm lỗi cùng Sarah → Bản sửa sẵn sàng kiểm chứng. [Q+3]
- **C.** Thống nhất cách hủy bằng tay với Emily → Cô ký trước phương án giới hạn. [bút]

### M26 · Quầy · Emily

Ca trưởng vừa làm mẫu hủy đơn. “Nếu mai quầy đông gấp đôi, ai sẽ quyết định đổi quy trình?”

- **A.** Diễn tập cho Michael chủ trì → Anh thực hành xin xác nhận. [M+2]
- **B.** Thử sửa trực tiếp với Sarah → Cô cô lập lệnh in trùng. [Q+3]
- **C.** Chốt trước phương án thủ công → Emily ký biên bản giới hạn. [bút]

### M27 · Họp · Richard

Richard hủy cuộc họp cuối ngày. Một tiếng vừa trống. Phiên chạy thử sáng mai trùng lúc Mia mở màn.

- **A.** Để Michael tập chủ trì → Anh biết ai có quyền ký. [M+2]
- **B.** Cùng Sarah kiểm tra máy → Sarah chuẩn bị bản sửa để thử. [Q+3]
- **C.** Chốt phương án dự phòng với Emily → Có giấy chấp nhận chạy giới hạn. [bút]

### M28 · Hội trường · Michael

08:54. “Bếp in nhầm một món. Em đã tắt nút hủy và gửi biên bản. Emily chờ người chủ trì xác nhận.”

- **A.** Để Michael nhận cuộc gọi → Emily ký. Bạn kịp nhịp trống đầu. [ký, có mặt, M+3]
- **B.** Tự gọi cho Emily → Đủ chữ ký, nhưng bạn vào lúc khán giả vỗ tay. [ký, lỡ, S+5]

### M29 · Hội trường · Sarah

08:54. Bản sửa qua thử nội bộ. “Em có thể trình diễn thay anh nếu được nghỉ bù chiều nay. Trưa anh nhớ chốt người nhận ca nhé.”

- **A.** Đồng ý để Sarah trình diễn → Emily thấy đơn hủy đúng. Bạn kịp mở màn. [máy, có mặt, nợ ca]
- **B.** Tự tới quầy → Bản sửa chạy được. Sam gửi video. [máy, lỡ, S+5]
- **C.** Xin lùi tới 09:30 → Emily chấp nhận xem bản sửa, thiếu dữ liệu giờ cao điểm. [máy, có mặt, muộn]

### M30 · Hội trường · Michael

08:54. Emily đã ký phương án viết tay. Ca trưởng mới cần biết phải làm gì với phiếu đỏ.

- **A.** Để Michael hướng dẫn → Ca trưởng hiểu nhầm, ba món bị làm thừa. Bạn kịp mở màn. [ký, có mặt, thừa]
- **B.** Gọi ca trưởng bảy phút để kiểm tra → Quầy chạy đúng, bạn lỡ mở màn. [ký, lỡ, S+5]
- **C.** Đợi đến 09:30 mới mở → Emily giữ biên bản, thiếu mẫu cao điểm. [ký, có mặt, muộn]

### M31 · Email · Emily

“Michael đã lo xong buổi sáng. Tôi ký cho một quầy. Nếu muốn nghiệm thu đủ hôm nay, tôi cần bằng chứng máy hủy tự động.”

- **A.** Trả 200 USD chạy lại toàn luồng → Sarah gửi bản kiểm tra. [B−2, đủ]
- **B.** Giữ đúng một quầy → Michael nhận lịch sửa tiếp, đội về sớm. [giới hạn, M+5]

### M32 · Họp · Emily

“Anh đã xác nhận đủ bước thủ công. Tôi vẫn cần thử lại máy để mở rộng.” Sam gửi đoạn phim chỉ dài mười hai giây.

- **A.** Chi 200 USD kiểm tra tự động → Có biên bản chạy lại. [B−2, đủ]
- **B.** Giữ chạy giới hạn và gọi lại cho Mia → Con nhấc máy. [giới hạn, H+6]

### M33 · Quầy · Sarah

“Anh hứa cho em nghỉ ca chiều. Bây giờ ai sẽ trình bày kết quả với Emily?”

- **A.** Tự nhận ca → Sarah bàn giao và rời quầy. [đủ, giữ, S+7]
- **B.** Nhờ Sarah ở lại thay mình dù đã hứa → Cô gật đầu rồi xóa tên khỏi ca tự nguyện. [đủ, thất, M−9, S−4]

### M34 · Quầy · Richard

“Tôi xem được cả giao dịch lẫn đơn bị hủy. Muốn làm nốt báo cáo cho chuỗi hay chỉ chốt cửa hàng này?”

- **A.** Hoàn tất hồ sơ cả chuỗi → Emily nhận đủ bộ kiểm tra. [đủ, S+6]
- **B.** Chỉ nghiệm thu luồng đã chạy, dành chiều cho Mia → Emily ghi nhận đủ chức năng tại quầy. [đủ, một quầy, H+6]

### M35 · Email · Emily

“Đợt khách đầu đã qua. Tôi cần dữ liệu tải trước khi ký đủ. Ta còn hai cách.”

- **A.** Mua một lượt phát lại giao dịch ảo, 200 USD → Sarah bổ sung mẫu tải. [B−2, đủ]
- **B.** Chấp nhận biên bản một quầy → Emily hẹn xem lại sáng thứ Hai. [giới hạn, M+4]

### M36 · Quầy · Michael

“Em nói ghi mã đơn. Ca trưởng tưởng ghi xong là xong. Ba món vẫn được nấu. Emily muốn biết ta sẽ kiểm chứng thế nào.”

- **A.** Chi 200 USD để thử lại cả luồng → Emily quan sát trực tiếp. [B−2, đủ]
- **B.** Dừng quầy và đối soát ba phiếu trước → Emily hoãn ký kết quả. [dừng, M+3]

## 6 · Nghiệm thu và lời kết

Đọc theo thứ tự cho đến dòng đầu tiên đúng. Phản hồi M31–36 là bằng chứng đã thu, không tự động nâng tiến độ. Mercury không có tình huống hủy đầu tư, gia hạn vô hạn hoặc thử lại bằng RNG.

| Điều kiện | Kết quả và câu xác nhận |
|---|---|
| dừng | Failure — Emily chưa ký. “Tôi cần thấy ba phiếu này được đối soát trước khi mở lại.” |
| giới hạn, hoặc P dưới 100, hoặc Q dưới 65 | Partial Success — “Tôi ký phần đã chạy. Việc mở cả chuỗi sẽ phải chờ.” Nêu lý do thật, ưu tiên phần thiếu trước lựa chọn phạm vi |
| đủ, đúng giờ, không thừa món, không chỉ một quầy, M từ 65, không thất hứa với Sarah | Outstanding — “Gửi tôi lịch hai cửa hàng tiếp theo. Đội ca sáng muốn tự hướng dẫn ca tối.” |
| Còn lại | Success — “Đúng tiền, đúng đơn. Ta có thể bàn giao luồng này.” Nêu mục tiêu phụ chưa đạt |

**Trả lời hứa và quan hệ**

- Có mặt và có dấu → Mia giơ hai dùi tạo hình đã tập trước khi vào nhịp. Có mặt và không có dấu → Mia nhìn thấy bạn rồi ngồi thẳng lưng. Lỡ → Sam gửi video, Mia hỏi “Bố xem đoạn đầu chưa?” Nếu H tăng qua M32B hoặc M34B, thêm “Con kéo ghế lại để hai bố con xem cùng nhau.” Không đổi việc lỡ thành giữ lời.
- M29A hẹn nghỉ bù. M33A xóa nợ ca, Sarah nhắn “Em chuyển bản ghi rồi. Chiều em tắt máy nhé.” M33B ghi thất hứa và chuyển Sarah từ Neutral sang Unfriendly. M28A chuyển Michael sang Friendly. M36A giữ việc ba món thừa trong báo cáo dù luồng sau đã đạt.
- Ghép một câu phán quyết, một phản hồi công việc và một chi tiết gia đình. History nhắc mã nguyên nhân trong chế độ kiểm thử, bản thường chỉ nhắc hành động. Cho xem lại đường lựa chọn hoặc chơi lại. Không tự nhận xét đạo đức của người chơi.

## 7 · Danh mục sản xuất

| Nhóm | Số lượng và cách dùng |
|---|---|
| Chân dung | 6 người × 3 biểu cảm. Mỗi người một trang tham chiếu trước khi vẽ biến thể |
| Bối cảnh | Phòng họp cho trao đổi, quầy bếp cho demo, bàn ăn gia đình, hội trường lúc mở màn |
| Tranh điểm nhấn | Mia nhìn thấy bố và ghế trống trong video của Sam. Chọn theo ký ức có mặt hoặc lỡ |
| Âm thanh | 2 nhạc nền văn phòng và gia đình. 5 hiệu ứng tin nhắn, chuông gọi, máy in nhiệt, trống mở màn, tiếng vỗ tay |
| Giao diện | Brief, 6 kênh trên một khung quyết định, phản hồi, báo cáo cuối, Overview, History, Menu |
| Chế độ thử | Xem ngày, điều kiện chọn cảnh, P/B/Q/M, ký ức, trạng thái lời hứa. Nhảy bằng phát lại đường đã lưu để tránh tổ hợp vô lý |

## 8 · Đường kiểm thử hồi quy

Đã duyệt tổ hợp lựa chọn trên mô hình dữ liệu, chưa phải kiểm thử game chạy trên trình duyệt. Dãy rút gọn 1A tương ứng M01A.

| Kết quả | Dãy kiểm tra |
|---|---|
| Outstanding | 1A 2A 3A 5A 7A 9A 12A 13A 15A 17A 19A 22A 23A 25A 28A 31A |
| Partial Success | 1A 2A 3A 5A 7A 9A 12A 13A 15A 17A 19A 22A 23A 25A 28A 31B |
| Success | 1A 2A 3A 5A 7A 9A 12A 13A 15A 17A 19A 22A 23A 25B 29A 33B |
| Failure | 1A 2A 3A 5A 7A 9A 12A 13A 15A 17A 19A 22A 23A 25C 30A 36B |

Duyệt đủ 262.144 đường, 36 cảnh và 79 phương án. Có 51.008 đường Outstanding, 86.272 Success, 108.480 Partial Success, 16.384 Failure. Cả bốn đường ví dụ đã được kiểm tra. Mức B thấp nhất bằng 0 khi đóng dự án. Không mở lại khủng hoảng tài chính sau khi quyết toán.

Phạm vi duyệt gồm chuyển cảnh, độ dài, ngân sách và phân loại kết quả. Kiểm tra thủ công thêm việc giữ lời, tính nhất quán hội thoại, nạp lại M29A trước M33, màn hình hẹp và thời gian đọc. Các tổ hợp không có trọng số người chơi. Không dùng tỷ lệ đường thắng để thay thế playtest.
