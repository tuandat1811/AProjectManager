# PROJECT MANAGER RPG
## GDD v2.2 · Quy tắc cho bản web và dự án Mercury

22.12.2026 · Web · Single player · Tiếng Việt · Tên game tạm thời

Tài liệu hợp nhất tám phần của Simplification V2. Các quyết định dưới đây thay thế những quy tắc cũ có xung đột. Con số về thời lượng, tần suất và độ khó là mục tiêu thử nghiệm. Tài liệu đi kèm Mercury_Design_v1.0.md chứa nội dung cụ thể của một dự án. Thay phụ lục chơi trên giấy ở v2.1 bằng 36 cảnh có điều kiện và kết quả. Khi chạy Mercury, dùng lịch, chỉ số và tiêu chí cụ thể trong tài liệu đó.

## GDD-00 · Trải nghiệm cốt lõi

Bạn quản lý ba dự án phần mềm. Đồng nghiệp có thể trở thành khách hàng, một lời hứa ở công ty có thể theo bạn về nhà. Khi kết thúc, người chơi cần kể được một quyết định mình tự hào và một quyết định mình muốn thử lại.

Giữ sáu giá trị cốt lõi của V2 gồm nhập vai, lựa chọn có ý nghĩa, hệ quả, quan hệ con người, công việc và đời sống ảnh hưởng lẫn nhau, khả năng chơi lại. Khi cân nhắc thêm tính năng, ưu tiên một cảnh có hành động và hệ quả mới. Chỉ thêm dữ liệu nếu có ít nhất một tình huống sử dụng nó.

- 45–75 phút mỗi lượt, 3 dự án, khoảng 54–66 quyết định gồm cả khởi tạo và chuyển việc.
- Mỗi lần chọn có 2–4 phương án khả dụng, thường là 3. Không có lựa chọn khóa, đồng hồ đếm ngược khi đọc hay đáp án tô màu.
- Người chơi đọc, quyết định, thấy phản hồi rồi chuyển thời gian. Xem thông tin không tốn lượt.
- Cắt AP, thao tác lặp, cây kỹ năng, quản lý task, mô phỏng từng bug, mạng xã hội toàn phần và điểm thưởng vĩnh viễn.

### Phạm vi v2.2

Bản đầu chạy đơn trên web, nội dung viết trước, tài khoản và kết nối mạng không bắt buộc. Loại khỏi bản thử các tính năng giao dịch trực tuyến, bảng xếp hạng, dịch tự động, huấn luyện theo chứng chỉ, mua nâng cấp và quản lý nhân sự hằng ngày. Một lượt Mercury kết thúc sau báo cáo dự án. Không hiển thị nút chuyển việc chưa hoạt động.

**Thứ tự ưu tiên sản xuất** — Làm một đường chơi hoàn chỉnh với giao diện đọc được, sau đó các nhánh hệ quả, lưu và tải, hình ảnh và âm thanh. Chưa mở rộng sang dự án hai nếu người thử chưa phân biệt được vì sao hai lần chơi ra kết quả khác nhau.

## GDD-01 · Nhịp chơi

| Chặng | Số quyết định mục tiêu | Trọng tâm |
|---|---:|---|
| Khởi tạo | 2 | Nghề cũ và hoàn cảnh sống, tên tùy nhập |
| Dự án 1 | 15–18 | Học cách đọc dấu hiệu và giữ lời |
| Chuyển việc 1 | 1–2 | Đề nghị mới hoặc ở lại |
| Dự án 2 | 17–20 | Lợi ích xung đột, quan hệ cũ trở lại |
| Chuyển việc 2 | 1–2 | Chọn hoàn cảnh cho hồi cuối |
| Dự án 3 | 18–22 | Trả hệ quả của các quyết định trước |
| Kết | 0 | Câu chuyện sự nghiệp và cuộc sống |

Mỗi lựa chọn có hệ quả tính một lần, kể cả câu hỏi nối tiếp, chiến lược và cuối tuần. Nút đọc tiếp, nhập tên, xem hồ sơ và xác nhận không tính. Đếm thực tế theo đường đi, không ép đủ bằng cảnh đệm.

**Nhịp mẫu cho một lượt 60 quyết định.** Chọn nghề và hoàn cảnh tốn 2, hai lần chuyển việc tốn tổng cộng 4. Ba dự án lần lượt có 16, 18, 20 quyết định. Trong 54 quyết định của dự án, 38 thuộc công việc và 16 thuộc đời sống. Nếu một cảnh liên quan cả hai, chỉ tính theo chủ đề chính.

- Dự án mẫu kéo dài 3, 4 và 5 tuần. Mỗi cuối tuần một quyết định chính. 12 cuối tuần cùng 4 tình huống cá nhân giữa tuần tạo 16 quyết định đời sống. Một số cảnh cuối tuần chính là một phần của tuyến truyện cá nhân.
- Mỗi dự án có 2–3 cơ hội chủ động đã tính trong tổng số quyết định, ít nhất một trước mốc đầu. Lựa chọn điều tra, nghỉ ngơi hay gặp ai đều nằm trong cùng cảnh.
- Thời gian tự tiến tới sự kiện quan trọng sau khi người chơi đọc xong phản hồi. Tóm tắt ngắn điều gì thay đổi trong những ngày trôi qua. Không tự vượt qua lời hứa đến hạn.
- Chỉ cho phép một lần gián đoạn trong cảnh. Nếu hoãn việc, game nhắc lại đúng hạn. Tối đa hai việc hoãn. Khi đã đủ hai, bỏ phương án hoãn ở cảnh mới.
- Một quyết định cường độ cao được theo sau bằng cảnh phản hồi hoặc khoảng nghỉ, trừ khi đang kết thúc cùng một khủng hoảng.

### Hướng dẫn qua hành động

| Lần đầu | Điều người chơi thấy | Khi hoàn thành |
|---|---|---|
| Trước quyết định | Một câu về vai trò, một mục tiêu cần đạt và hạn gần nhất | Đọc xong có thể chọn ngay |
| Chọn chiến lược | Ghi rõ mỗi ưu tiên được gì, tốn gì | Một câu xác nhận kèm dự báo hoàn thành |
| Lựa chọn có chi phí | Hiện số tiền, nguồn tiền và số dư dự kiến | Chỉ thay đúng nguồn đã dùng |
| Hệ quả đến muộn | NPC nhắc một việc đã xảy ra | History dẫn tới quyết định gốc |
| Cuối tuần | Cho biết đây là hành động chính của cuối tuần | Chuyển tuần sau phản hồi |
| Mốc đầu | Câu mô tả phần đã đạt và phần còn thiếu | Cho biết còn cách khắc phục nào |

Không có bài kiểm tra hay cửa sổ hướng dẫn bắt buộc. Có thể bỏ chỉ dẫn sau lần đầu. Cơ hội chủ động đưa ra ít nhất hai hướng tìm hiểu khác nhau hoặc nghỉ. Nếu phòng ngừa thành công, cho thấy sự cố nào đã tránh được qua lời xác nhận của người phụ trách.

## GDD-02 · Người chơi và NPC

| Nghề cũ | Kỹ năng khởi đầu ở mức Skilled | Ví dụ lợi thế |
|---|---|---|
| Developer | Technical | Đọc ra khác biệt giữa bản demo và bản chạy thật |
| Business Analyst | Analysis | Phát hiện hai cách hiểu về điều kiện nghiệm thu |
| Team Leader | Leadership | Nhận ra ai có thể đứng ra điều phối |
| Sales Executive | Communication | Tìm được người có quyền thương lượng |

Ba kỹ năng còn lại khởi đầu Basic. Cuối mỗi dự án, kỹ năng được vận dụng có ý nghĩa nhiều nhất tăng một bậc, tối đa Expert. Nếu bằng nhau, ưu tiên kỹ năng dùng trong quyết định quan trọng gần nhất. Không cộng điểm cho thao tác xem thông tin. Luôn có đường đạt mục tiêu cho mọi nghề cũ.

| Hoàn cảnh | Điều người chơi theo đuổi |
|---|---|
| Living Alone | Giữ một buổi tối mỗi tuần cho nhóm nhạc cũ |
| In a Relationship | Cùng người yêu chuẩn bị chuyển về sống chung |
| Young Parent | Có mặt ở những khoảnh khắc con mong chờ |
| Supporting Family | Giúp em gái tự lựa chọn con đường học tập |

Một tuyến đời sống dài 4–6 cảnh, gồm những lần gặp gỡ vui vẻ và ít nhất một cơ hội sửa sai. Không có đáp án đạo đức mặc định cho việc ưu tiên gia đình hoặc công việc.

**Stress, Happiness, Money.** Hai chỉ số đầu nằm trong 0–100, khởi điểm 25 và 65. Cảnh căng thẳng hoặc thư giãn thường thay đổi 5–10 điểm. Stress từ 75 trong hai lần chuyển tuần liên tiếp mở cảnh nghỉ ngơi hoặc tìm hỗ trợ. Không ép nhân vật thất bại chỉ vì một thanh chỉ số. Tiền ban đầu đủ hai tuần sinh hoạt cơ bản. Mỗi bốn tuần cộng lương và trừ chi phí cố định cùng lúc, hiển thị khoản ròng. Mỗi khoản chi tự chọn cho biết chi phí và số tiền có sẵn. Khi thiếu tiền luôn có một đường tiếp tục miễn phí. Tách tiền cá nhân khỏi ngân sách dự án.

**NPC.** Mỗi dự án có 3–5 nhân vật công việc chính. Mỗi lượt có 1–3 người thân hoặc bạn bè quan trọng. Mỗi NPC có vai trò, 1–2 nét tính cách, năng lực, quan hệ, một động cơ và ký ức cụ thể. Năng lực gồm Inexperienced, Competent, Expert. Quan hệ gồm Hostile, Unfriendly, Neutral, Friendly, Close. Hồ sơ chỉ mô tả hành vi đã quan sát.

Một NPC chỉ nhớ việc họ chứng kiến hoặc biết qua một nguồn hợp lý. Mỗi lời hứa lưu người nhận, nội dung, hạn và trạng thái. Giữ lời, thất hứa, thương lượng lại và sửa sai dẫn tới phản ứng khác nhau. Ký ức quan trọng đi cùng NPC sang dự án sau. Các quan hệ giữa NPC được viết theo tình huống.

### Ngưỡng kích hoạt và xử lý lặp

| Điều kiện | Lần đầu vượt ngưỡng | Đủ điều kiện kích hoạt lại |
|---|---|---|
| Stress đạt 100 | Ưu tiên cảnh kiệt sức, thay cảnh cảnh báo 75 nếu cùng lúc | Giảm dưới 65 |
| Happiness chạm 0 | Mở cuộc nói chuyện với người thân, có đường sửa sai | Vượt 20 |
| Tiền cá nhân về 0 hoặc âm | Cảnh khó khăn tài chính, cho phép thương lượng hoặc hỗ trợ miễn phí | Số dư dương sau kỳ thanh toán |
| Quality dưới 30 | Báo phát hiện lỗi lớn, không cho nghiệm thu đủ khi lỗi còn mở | Đã xử lý và đạt ít nhất 45 |
| Morale dưới 25 | Team Lead đề nghị can thiệp, giữ nhánh giải quyết nội bộ | Đạt ít nhất 40 |

Mỗi khủng hoảng có trạng thái chưa mở, đang mở, đã xử lý. Sự kiện chỉ tái kích hoạt sau khi đã xử lý, hồi phục qua ngưỡng phải và xấu đi lần nữa. Nếu hết cảnh vì đã kết thúc dự án, ghi nhận ảnh hưởng vào báo cáo và chuyển cam kết cá nhân còn hạn sang dự án sau. Cảnh tài chính không được tự trừ tiền để tạo vòng lặp.

**Quan hệ.** Khởi đầu Neutral trừ tiểu sử đặc biệt. Mỗi sự kiện có thể dịch tối đa một bậc với một NPC khi hành vi có ảnh hưởng trực tiếp. Quan hệ sát biên giữ ở biên. Đổi thái độ cần phản hồi quan sát được. Người mới tiếp quản biết biên bản được bàn giao, không tự biết ký ức riêng của người cũ.

## GDD-03 · Dự án

| Bối cảnh | Mục tiêu chính mẫu | Áp lực đặc trưng |
|---|---|---|
| Software Outsourcing | Khách hàng nghiệm thu luồng đặt hàng | Thay đổi muộn |
| Startup MVP | Chứng minh có khách hàng sẵn sàng trả tiền | Cạn vốn |
| Internal Product | Bộ phận vận hành dùng được quy trình mới | Mâu thuẫn giữa các phòng |
| Legacy System | Chuyển hệ thống mà giao dịch vẫn liên tục | Kiến thức tập trung ở một người |
| Project Recovery | Thống nhất kế hoạch phục hồi khả thi | Mất niềm tin |
| Game Development | Bản chơi thử chứng minh được trải nghiệm cốt lõi | Sáng tạo và hạn phát hành |

Mỗi dự án có một mục tiêu chính, tối đa hai mục tiêu phụ, 1–3 điều kiện và 1–2 mốc đánh giá. Dữ kiện ẩn cần có dấu hiệu từ trước. Dự án sử dụng một cách làm việc phù hợp với bối cảnh. Thay đổi quy trình chỉ xuất hiện khi có lý do trong câu chuyện.

**Bốn chỉ số.** Progress, Budget, Quality và Morale. Giới hạn hiển thị 0–100. Mỗi dự án lưu thời hạn, mức tiến triển và mức chi cơ bản mỗi ngày làm việc. Với dự án tiếp quản, lấy phần việc còn lại và số ngày còn lại làm cơ sở dự báo. Ngân sách giữ giá trị tiền thực, HUD hiển thị phần trăm còn lại. Mọi phát sinh chỉ ghi nhận một lần.

| Chiến lược | Tác động thử nghiệm theo tuần |
|---|---|
| Balanced | Tốc độ cơ bản |
| Delivery First | Tốc độ ×1,15. Quality và Morale cùng giảm 4 |
| Quality First | Tốc độ ×0,90. Quality tăng 6 |
| People First | Tốc độ ×0,95. Morale tăng 8 |

Morale dưới 35 giảm tốc độ 10%. Morale từ 80 tăng 5%. Điều chỉnh được áp dụng theo số ngày làm việc thực trôi qua. Mở đổi chiến lược ở mốc quan trọng hoặc khủng hoảng. Nếu người chơi tiếp tục như cũ, không ép xác nhận. Không tính phạt hai lần cho cùng một sự kiện.

Mẫu kiểm thử 15 ngày làm việc, khởi đầu 10% tiến độ, 90% ngân sách, tốc độ 6 điểm phần trăm và mức chi 5 điểm phần trăm mỗi ngày. Nếu giữ Balanced, Morale ổn định và không có phát sinh, đến hạn sẽ đạt 100% tiến độ và còn 15% ngân sách. Đạt 100% mới mở nghiệm thu đầy đủ. Để đạt mục tiêu đặt hàng, khách phải thực hiện thành công cả luồng đã cam kết.

**Đánh giá theo thứ tự.** Dừng có phê duyệt vì mục tiêu không còn giá trị dẫn đến Responsible Cancellation. Nếu tiếp tục, đạt mục tiêu chính cùng các mục tiêu phụ và không vi phạm điều kiện bắt buộc thì Outstanding. Đạt mục tiêu chính thì Success. Chỉ bàn giao một phần có giá trị được chấp nhận thì Partial Success. Còn lại là Failure. Trễ hạn hoặc hết tiền mở một cơ hội hồi phục nếu hợp đồng cho phép. Không lặp vô hạn. Mất người, uy tín và đời sống có đoạn kết riêng.

### Quy tắc thời gian và nghiệm thu

Kết sổ từng ngày làm việc bằng chiến lược và Morale đầu ngày. Chiến lược mới có hiệu lực từ ngày làm việc tiếp theo, trừ lựa chọn khởi tạo trước ngày đầu. Với tuần năm ngày, chia thay đổi Quality và Morale của tuần cho năm. Thứ Bảy và Chủ nhật chỉ tính chi phí hay công việc có ghi trong cảnh. Lưu số thực, so ngưỡng trước khi làm tròn, hiển thị tiến độ làm tròn xuống để tránh báo 100% sớm. Giới hạn các điểm về 0–100 sau thay đổi. Trừ ngân sách bằng tiền, không tính lại theo phần trăm đã hiển thị.

| Mốc | Điều kiện | Hiệu lực |
|---|---|---|
| Demo | Có phần việc đủ trình diễn | Thu phản hồi, không xác nhận hoàn thành |
| Pilot | Có phạm vi, người có thẩm quyền đồng ý và biện pháp dự phòng | Chạy giới hạn, có thể diễn ra dưới 100% |
| Nghiệm thu đầy đủ | Đủ 100%, đạt tiêu chí cốt lõi, không còn lỗi bắt buộc, có xác nhận | Được xét Success hoặc Outstanding |
| Nghiệm thu một phần | Có phần dùng được và khách chấp nhận bằng chứng cụ thể | Partial Success |

**Thứ tự khi trùng hạn.** Ghi xong tác động của hành động hợp lệ tại đúng hạn trước. Kiểm tra điều kiện bắt buộc, bằng chứng chấp nhận và yêu cầu dừng. Nếu đủ nghiệm thu ngay thì chốt, kể cả vừa chi đồng cuối cùng. Nếu còn việc mà hết tiền hoặc hết hạn, gộp thành một cơ hội hồi phục duy nhất cho cả dự án, tùy quyền hạn. Ẩn chi vượt tiền có sẵn, luôn có giải pháp miễn phí hoặc dừng. Khi chỉ một phần được chấp nhận, tiếp tục xét Partial Success. Đã đóng dự án thì hủy những cảnh công việc chưa còn ý nghĩa, quyết toán lời hứa và trả hệ quả cá nhân.

Nếu nhiều ngưỡng cùng vượt, giải quyết theo hạn cứng, quyền tiếp tục dự án, chất lượng, con người. Giữ các cảnh còn phù hợp trong hàng đợi và kiểm tra lại sau mỗi thay đổi. Không cho đánh giá Success nếu thiếu điều kiện bắt buộc, kể cả khi tiến độ bằng 100%.

## GDD-04 · Tình huống, lựa chọn và hệ quả

**Thứ tự chọn cảnh.** Ưu tiên hạn cứng và khủng hoảng, sau đó tới lời hứa hoặc hệ quả đến hạn, cảnh bắt buộc của mục tiêu chính, cơ hội chủ động và cuối cùng là cảnh tự do. Nếu hai việc cùng đến hạn, gộp thành một cảnh xung đột khi có nhánh phù hợp. Nếu chưa có nhánh, xử lý lần lượt trước khi nhảy thời gian. Chỉ bỏ cảnh tùy chọn chưa có cam kết.

Mỗi cảnh lưu mã, nhóm nội dung, nhân vật, điều kiện xuất hiện và loại trừ, thời điểm, phương thức trình bày, lời thoại và lựa chọn. Mỗi lựa chọn lưu điều người chơi biết trước, cách xử lý kết quả, phản hồi tức thời, ký ức và cảnh hẹn sau. Cảnh bình thường một quyết định, cảnh nối tiếp tối đa hai, cảnh lớn tối đa ba. Các nhánh có thể trở về cùng mốc, dữ liệu về hành động cũ phải còn nguyên.

**Cách xử lý kết quả**

1. Kiểm tra quyền hạn, chi phí và dữ kiện chắc chắn. Ẩn hành động không khả thi. Nếu còn dưới hai lựa chọn, dùng nhánh dự phòng đã viết sẵn hoặc chuyển thành đoạn kể.
2. Áp dụng kết quả cố định cho điều người chơi kiểm soát được. Xét ký ức, quan hệ, năng lực và tình trạng dự án với kết quả có điều kiện.
3. Chỉ dùng xác suất khi bên ngoài còn bất định. Bắt đầu ở 55%, kỹ năng Skilled cộng 10 điểm phần trăm, Expert cộng 20. Một lợi thế hoàn cảnh cộng 15, một trở ngại trừ 15. Giới hạn 20–90%. Không áp dụng phép thử nếu kết quả chắc chắn hoặc bất khả thi. Lưu kết quả một lần trước khi hiện phản hồi. Không để một lần rút ngẫu nhiên tự quyết định toàn bộ sự nghiệp.
4. Cập nhật phản hồi tức thời, hẹn hệ quả muộn và lưu ký ức cần thiết. Mỗi hệ quả có mã duy nhất để tải lại không xử lý hai lần.

Khi biên soạn, nhắm khoảng 40% kết quả cố định, 45% có điều kiện và 15% có xác suất. Tỷ lệ dùng để rà soát nội dung. Không ép kết quả trong từng lượt.

**Quy tắc viết.** Ghi rõ hành động, chi phí chắc chắn và lời hứa. Để NPC nói bằng giọng riêng. Tạo phương án hợp lý với những ưu tiên khác nhau. Giữ nguyên sự thật sau khi người chơi chọn. Mỗi hậu quả nặng phải truy được về một dấu hiệu hoặc một rủi ro đã chấp nhận. Dùng PMBOK làm nguồn ý tưởng. Giữ tên gọi tự nhiên, bỏ nhãn chuyên môn, chế độ học và điểm đúng sai. Tranh chấp quyền lực, lợi ích hay ghi nhận công lao xuất hiện qua tình huống.

### Mẫu biên soạn Event

| Nhóm | Dữ liệu bắt buộc |
|---|---|
| Nhận diện | ID duy nhất, tên, công việc hoặc đời sống, nhóm nội dung, chủ đề xung đột |
| Trình bày | Thời điểm, người nói, kênh, bối cảnh, biểu cảm, lời dẫn |
| Điều kiện | Cần có, loại trừ, hạn, lặp lại, cảnh thay thế, thứ tự ưu tiên |
| Mỗi lựa chọn | ID theo vị trí, lời hứa hoặc chi phí công khai, Fixed / Conditional / Chance, điều kiện kết quả |
| Mỗi kết quả | Phản hồi, thay đổi, người biết, thời điểm trả hệ quả, mã cảnh tiếp theo |
| Kết thúc | Xóa việc hoãn, ghi History, kiểm tra mốc, lưu tự động |

**Ví dụ dùng trực tiếp.** M29A, Hội trường, 08:54. Chỉ hiện khi đã thử bản sửa với Sarah. Lựa chọn để cô trình diễn ghi lời hứa nghỉ ca chiều. Phản hồi là Emily chứng kiến hủy đơn. Chuyển M33 đúng trưa. Nếu M33B, Sarah nhắc lời hứa và không nhận ca tự nguyện tiếp theo. History liên kết M29A với M33B và lời nhận xét trong kết dự án.

### Chọn cảnh khi nhiều ứng viên cùng hợp lệ

Phân loại theo mục đích chính gồm cốt truyện, hệ quả, nhân vật, tình trạng hiện tại và đời thường. Sau các hạn bắt buộc, ưu tiên hệ quả đã hẹn, cảnh cốt truyện đến mốc, nhân vật liên quan, tình trạng và cảnh nhẹ. Nếu hòa, chọn cảnh ít gặp hơn trong lịch sử, sau đó dùng hạt giống của lượt. Nếu sắp thiếu chỗ cho cảnh bắt buộc, gỡ các cảnh tự do. Không chọn ngẫu nhiên thay cho tuyến có điều kiện đã viết.

Không chọn cảnh quá hạn, NPC đã rời vai trò hoặc dữ kiện đã bị thay đổi. Việc rời đi không xóa lời hứa. Nếu cần, dùng người kế nhiệm đọc biên bản, tin nhắn từ người cũ hoặc một đoạn kết ngắn có nguồn rõ ràng. Nếu không có cảnh hợp lệ, chuyển tới hạn gần nhất và cộng chi phí đúng số ngày. Nếu không còn hạn nào, mở bước đánh giá mốc. Không tự nhảy qua cùng một thời điểm hai lần.

### Ma trận kết quả và phản hồi

| Tình huống | Xử lý | Dấu hiệu báo trước |
|---|---|---|
| Thuê thiết bị | Fixed, chi phí trừ một lần | Nguồn và số tiền |
| Khách chấp nhận chạy giới hạn | Conditional theo chữ ký, thẩm quyền, quy trình | Điều khoản chạy thử |
| Xin đổi lịch của đối tác | Chance khi có khả năng đàm phán | Phản ứng, lịch và căn cứ |
| Đối tác không có quyền ký | Ẩn lựa chọn ký, có thể xin giới thiệu đúng người | Vai trò được biết |

Phản hồi ngay cho thấy ai làm gì. Khi việc cũ quay lại, nhắc ngắn gọn lý do và mở đường tới History. Báo cáo cuối chọn tối đa ba chuỗi có tác động khác nhau. Không giải thích bằng điểm ẩn, không ám chỉ một đáp án chuẩn. Nếu mọi phương án đều mất hiệu lực, đoạn kể chỉ được phép chuyển thời gian hoặc nêu tình trạng, không tự chọn cam kết thay người chơi.

## GDD-05 · Sự nghiệp và chơi lại

- Chọn ba bối cảnh khác nhau. Dự án đầu có mục tiêu rõ và ít biến cố đồng thời. Dự án hai có một bên liên quan theo đuổi lợi ích khác. Dự án cuối đưa ít nhất một người hoặc một cam kết cũ trở lại nếu phù hợp với đường đi.
- Giữa hai dự án, đưa 2–3 cơ hội khả thi. Luôn có một phương án tiếp tục sau thất bại, kể cả nhận dự án nhỏ hơn. Kết thúc sớm chỉ khi người chơi chủ động chọn và xác nhận.
- Cuối từng dự án, hiện một kết quả, tối đa ba quyết định đáng nhớ và điều gì xảy ra với người liên quan. Chỉ giải thích dữ kiện đã được thiết lập. Cho phép bỏ qua báo cáo chi tiết.
- Cuối lượt, ghép ba đoạn độc lập về thành quả nghề nghiệp, người còn muốn làm việc cùng bạn và kết quả câu chuyện cá nhân. Một danh hiệu dựa trên ít nhất hai hành động cùng xu hướng. Nếu không đủ bằng chứng, bỏ danh hiệu.
- Khi chơi lại, mở đầu bằng tổ hợp khác nếu còn nội dung phù hợp. Không lặp cảnh độc lập cùng mã trong một lượt. Tránh cùng xung đột trong ba cảnh gần nhất, trừ nhánh trả hệ quả. Ưu tiên nội dung chưa gặp ở lượt trước. Khi cạn cảnh, đi tới mốc có nghĩa tiếp theo.
- Lưu lịch sử nghề nghiệp và các kết thúc đã khám phá. Mở khóa tình huống mới, không tăng chỉ số vĩnh viễn. Ví dụ, sau khi bàn giao thành công cho người kế nhiệm, lượt sau có thể mở bằng cảnh người đó mời bạn tham gia dự án.

### Ma trận kết thúc sự nghiệp

Đọc từ trên xuống trong từng lớp, chọn một kết quả khớp đầu tiên. Ghép ba đoạn thành một kết ngắn. Thành công ở công ty không xóa tác động lên gia đình.

| Lớp | Điều kiện ưu tiên | Nội dung trả về |
|---|---|---|
| Nghề nghiệp | Người chơi chủ động rời nghề có xác nhận | Lý do và bước chuyển đã chọn |
| Nghề nghiệp | Hai lần đạt Success trở lên và có lời mời quản lý | Cơ hội thăng tiến hoặc chọn ở lại theo lời đáp đã lưu |
| Nghề nghiệp | Kết cuối Failure nhưng có người giới thiệu | Cơ hội làm lại với người từng được giúp |
| Nghề nghiệp | Các trường hợp khác | Mô tả kết dự án cuối và việc còn dang dở |
| Phong cách | Bằng chứng lặp ở ít nhất hai dự án | Bảo vệ đội, xử lý khủng hoảng, hòa giải hoặc hy sinh đời tư |
| Đời sống | Cam kết chính được giữ, được thương lượng lại, được sửa sai hoặc bị bỏ lỡ | Một chi tiết từ cảnh đã chơi, không suy diễn chia tay hoặc mất việc |

Khi các hành vi ngang nhau, chọn việc lặp gần nhất có chứng cứ. Không có đủ dữ kiện thì bỏ danh hiệu. Với một dự án thử, chỉ hiện đoạn kết công việc và đời sống. Chọn chơi lại sẽ đặt lại trạng thái dự án, không ghi đè ô lưu tay.

**Chống lặp.** Hạn chế ba lần liên tục cùng NPC hoặc cùng kênh ngoài chuỗi đang giải quyết. Nếu cảnh hiếm không đủ điều kiện, ưu tiên cảnh quen nhưng góc nhìn hoặc lựa chọn khác. Chỉ nới giới hạn giọng điệu và kênh khi cạn nguồn, không nới sự thật, thời hạn hay điều kiện NPC. Các cảnh gắn cam kết được ưu tiên hơn chỉ tiêu đa dạng.

## GDD-06 · Giao diện, hình ảnh và âm thanh

**Hướng hình ảnh đã chọn cho bản thử.** Minh họa 2D kiểu truyện tranh công sở đương đại, nét mực mảnh, mảng màu phẳng có vân giấy và tối đa hai lớp bóng. Phòng họp dùng xanh xám, cảnh gia đình dùng màu đất nung, đèn vàng và kem. Khi có cuộc gọi xen ngang, giữ hình nền hiện tại để người chơi thấy mình đang bỏ dở điều gì.

- Desktop chia phần minh họa và nội dung khoảng 45/55. Điện thoại xếp dọc với ảnh ngắn, lựa chọn toàn chiều rộng. Màn hình chính giữ đúng bốn thông tin gồm thời điểm, hạn còn lại, tiến độ, ngân sách. Tối đa hai cảnh báo tạm thời.
- Ba mục phụ gồm Overview, History và Menu. Overview hiển thị Project, People, Character. History mở lại quyết định và lời hứa, không cho thay lịch sử. Menu có tiếp tục, lưu, tải, cài đặt và về trang đầu.
- Dùng chung khung quyết định cho hội thoại, email, chat, họp, báo cáo và tranh kể chuyện. Tên và vai trò đi kèm chân dung. Không dùng màu làm tín hiệu duy nhất. Phím 1–4 chọn phương án, chặn bấm lặp khi chuyển cảnh.
- Phạm vi art cho bản thử một dự án gồm 4 NPC công việc, 2 NPC đời sống, mỗi người 3 biểu cảm, 4 bối cảnh và 2 tranh khoảnh khắc. Sản xuất art gốc nằm trong phạm vi phát triển. Khóa thiết kế khuôn mặt và trang phục bằng bảng tham chiếu trước khi tạo biểu cảm.
- Nhạc nền văn phòng và đời sống, tiếng gõ phím, âm báo tin nhắn, khoảng lặng ở cảnh cảm xúc. Cho phép tắt âm, giảm chuyển động và tăng cỡ chữ. Mọi thông tin cần thiết đều đọc được khi tắt âm.
- Tự lưu cục bộ sau mỗi quyết định và khi sang dự án, một ô lưu tay riêng. Giữ bản lưu gần nhất còn hợp lệ. Dữ liệu gồm phiên bản, trạng thái, cảnh hiện tại, kết quả đã rút, ký ức, lịch hẹn, lịch sử và trạng thái ngẫu nhiên. Không có Undo trực tiếp. Xác nhận trước khi từ chức, bỏ dự án, ghi đè hoặc đưa ra cam kết không thể rút lại. Bản web đầu tiên không cần tài khoản hay máy chủ AI.

### Luồng và trạng thái giao diện

Trang đầu → Lượt mới hoặc Tiếp tục → Hồ sơ → Brief → Cảnh → Phản hồi → Mốc → Kết quả → Cơ hội tiếp theo hoặc Kết sự nghiệp. Mercury mở thẳng Brief sau khi xác nhận vai có sẵn. Mở Overview, History hoặc Menu giữ nguyên cảnh và cuộn. Đóng bằng Esc hoặc nút Quay lại, trả tiêu điểm đúng vị trí.

| Vùng màn hình | Máy tính | Điện thoại |
|---|---|---|
| Đầu | Thời gian, hạn, tiến độ, ngân sách một hàng | Hai hàng, giữ nguyên đơn vị |
| Thân | Tranh trái, thoại phải | Tranh phía trên, không cắt mặt |
| Quyết định | 2–4 nút ngay dưới lời thoại | Mỗi nút ít nhất 44 px, cho cuộn dọc |
| Phản hồi | Giữ tranh, thay phần lựa chọn bằng kết quả | Một nút Tiếp tục sau đoạn phản hồi |

Không có save hợp lệ thì ẩn Tiếp tục. History trống giải thích khi nào xuất hiện mục đầu tiên. Khi đang ghi, chặn nhận phím lặp. Khi lưu lỗi, giữ phiên đang chơi, báo chưa lưu và cho thử lại. Save hỏng thì nêu thời điểm bản dự phòng trước khi phục hồi. Nếu sai phiên bản, không ghi đè tự động. Ảnh tải lỗi có nền thay thế, thoại vẫn đọc được.

### Quy chuẩn mỹ thuật cho bản thử

- Nét nâu đậm, độ dày tương đương 2–4 px trên chân dung gốc rộng 1.200 px. Tỷ lệ người trưởng thành tự nhiên, khung bán thân 3/4, đường mắt và chân đế cố định theo từng NPC. Ba biểu cảm trung tính, lo lắng và nhẹ nhõm. Đổi nét mặt không đổi trang phục hay dáng người giữa một cảnh.
- Tranh nền gốc 2400 × 1350, WebP sRGB. Chân dung nền trong 1200 × 1500, PNG gốc và WebP khi chạy. Tranh điểm nhấn 1920 × 1080. Đặt tên theo mẫu char_sarah_worried_v01.webp, bg_store_day_v01.webp, cg_mia_firstbeat_v01.webp. Không ghi chữ thoại lên ảnh.
- Nền giấy #F7F3EA, mực #222C38, văn phòng #40596B, điểm ấm #B45437. Chữ thân bài Be Vietnam Pro hoặc system-ui có đầy đủ dấu Việt, cỡ mặc định 18 px, giãn dòng 1,5. Dùng màu mực trên nền giấy cho nội dung. Trạng thái chọn có cả viền và chữ. Mốc khoảng cách 8 px.
- Đổi cảnh mờ 150–250 ms, bỏ hiệu ứng khi giảm chuyển động. Không đổi vị trí các nút trong khi đọc. Duyệt một khung mẫu desktop và một khung hẹp trước khi sản xuất loạt. Kiểm tra khuôn mặt, tóc, bàn tay, hướng nhìn, nhịp sáng, tên và quyền sử dụng âm thanh.

## GDD-07 · Nội dung, cân bằng và tiêu chí chơi thử

**Bản thử đầu tiên.** Một dự án outsourcing tên Mercury, khách hàng cần trình diễn thanh toán và xử lý đơn hủy. Người chơi là PM xuất thân Team Leader, có con nhỏ. Cố định hai thông tin này để so sánh các lượt thử. Dành 15–20 phút, 15–18 quyết định và 36 cảnh có thể xuất hiện tùy đường đi. Bốn NPC công việc gồm Michael, Sarah, Emily và Richard. Hai NPC gia đình gồm con gái Mia và người bạn đời Sam.

| Nhóm cảnh trong thư viện thử | Số cảnh |
|---|---:|
| Nhận dự án, chọn chiến lược và cơ hội chủ động | 4 |
| Công việc, nhân sự, khách hàng | 10 |
| Đời sống và cuối tuần, gồm các cuộc gọi tại hội trường | 11 |
| Hệ quả có điều kiện | 5 |
| Mốc, khủng hoảng và nghiệm thu | 6 |
| Tổng | 36 |

Đây là kế hoạch sản xuất. Danh sách cảnh đã viết trong tài liệu Mercury. Bản web, hình ảnh và âm thanh vẫn thuộc giai đoạn sản xuất. Hoàn thiện đường đi trước khi mở rộng số lượng. Nội dung ba dự án đầy đủ cần đủ tình huống để đổi hướng và đủ cảnh thay thế khi NPC rời đi.

**Độ khó.** Một chế độ mặc định. Tăng khó bằng xung đột lợi ích và cam kết liên quan lẫn nhau. Giữ 2–4 lựa chọn, không rút ngắn thời gian đọc. Với 60 quyết định dự kiến có 18 nhẹ, 24 thông thường, 12 khó, 6 bước ngoặt. Tránh hai khủng hoảng độc lập liên tiếp.

**Kiểm tra trước khi phát hành bản thử**

- Chơi được từ đầu tới kết với mọi nghề đã bật. Không có cảnh cụt, người đã nghỉ việc xuất hiện sai vai trò, hay giao dịch trừ tiền hai lần.
- Kiểm tra các đường ưu tiên khách hàng, đội ngũ và gia đình. Ít nhất hai đường khác nhau đạt mục tiêu dự án, mỗi đường có hệ quả riêng.
- Lưu trước một quyết định, tải lại sau phản hồi và kiểm tra rằng thời gian, lời hứa và hệ quả đều khớp. Kiểm tra trên desktop và màn hình hẹp.
- Hỏi người chơi sau lượt đầu xem họ nhớ ai, điều gì khiến kết quả thay đổi và họ muốn thử lại phương án nào. Nếu họ chỉ nhớ thanh tiến độ, viết lại các phản hồi trước khi bổ sung hệ thống.
- Dùng bảng kiểm thử nội bộ để xem cờ, nhảy cảnh, ép kết quả và tái hiện lượt bằng cùng dữ liệu ngẫu nhiên. Ẩn toàn bộ trong bản người chơi.

**Thứ tự phát triển sau giai đoạn thiết kế.** Kiểm tra tình huống trên giấy, dựng một đường chơi web có thể lưu, hoàn thiện một dự án với art và âm thanh, đo nhịp và độ rõ của hệ quả, sau đó mở rộng sang ba dự án. Không triển khai lại các hệ thống đã cắt nếu chưa có vấn đề cụ thể từ lần chơi thử.

### Quy chuẩn lời thoại

Người dẫn dùng ngôi thứ hai, chọn một chi tiết quan sát được để mở cảnh. NPC nói đúng phần mình biết. Dùng câu ngắn, hạn chế giải thích lý thuyết. Viết lựa chọn bằng động từ, ghi rõ đối tượng và chi phí đã biết. Tránh gắn nhãn cảm xúc thay người chơi hoặc dùng lời miệt thị làm đáp án gây nhiễu. Mỗi nhóm lựa chọn phải có ít nhất hai lý do khác nhau để cân nhắc. Cho phép nút Tiếp tục duy nhất ở đoạn kể không yêu cầu quyết định.

Ví dụ cùng một chậm trễ, Michael nói “Đơn qua rồi, nhưng máy vẫn in hai lần.” Richard hỏi “Vậy sáng mai tôi mở được mấy quầy?” Chỉ cần đổi giọng và điều mỗi người quan tâm để nhận ra vai của họ.

### Đo trong lần chơi thử

| Chỉ báo | Mốc thử ban đầu | Cách ghi và xử lý |
|---|---|---|
| Bắt đầu | Dưới 90 giây tới quyết định đầu | Từ Lượt mới đến chọn chiến lược. Cắt lời dẫn nếu quá chậm |
| Nhịp Mercury | 15–20 phút, 16 quyết định | Từ mở Brief tới kết. Ghi riêng thời gian tạm dừng và đọc báo cáo |
| Đọc lựa chọn | Trung vị 20–45 giây | Đo từ lúc có thể chọn. Xem riêng cảnh dài và người dùng bàn phím |
| Hiểu hệ quả | Dưới 10% phản hồi bị nhận xét bất công | Ghi mã cảnh và số phản hồi đã đánh giá. Kiểm tra dấu hiệu trước khi sửa cân bằng |
| Độ khó | 50–70% lượt đầu Success hoặc Outstanding | Chỉ tính người hoàn tất lần đầu, báo thêm số bỏ dở |
| Muốn chơi lại | Ít nhất 60% | Hỏi muốn thử lại lựa chọn nào, tách khỏi số đã chơi lần hai |
| Truy cập | Không bắt mở Overview, không lặp mã cảnh | Kiểm tra thao tác chuột, cảm ứng và bàn phím, màn hình rộng 360 và 1280 px |

Chỉ số trên là mục tiêu, chưa có số liệu người chơi. Với mẫu nhỏ ghi cả tử số và mẫu số. Ghi dữ liệu thử cục bộ theo phiên với mã cảnh, lựa chọn, thời gian và kết quả, không thu tên hoặc gửi ra ngoài. Chặn phát hành nếu có đường cụt, sai tiền, sai lời hứa, mất tiến trình hay không đọc được lựa chọn. Chỉ cân nhắc mở rộng thư viện sau khi kiểm tra một dự án hoàn chỉnh.
