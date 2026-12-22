# MERCURY · Art Direction v1.0

**Chốt thiết kế ART-01 đến ART-08 · 22/12/2026**

Áp dụng cho 36 cảnh của Mercury. Hướng anime đời thường bán hiện thực thay phần mô tả truyện tranh công sở ở GDD-06 v2.2. Giữ nguyên cơ chế, kịch bản, giới hạn HUD và phạm vi bản thử. Đây là quy chuẩn thiết kế, tách biệt với tiến độ sản xuất tệp hình.

## ART-01 & 02 · Mẫu gốc

Lấy chân dung Sarah tại quầy và cảnh Mia chào bố bản anime làm chuẩn ánh sáng. Lấy bảng sáu nhân vật đã duyệt làm chuẩn gương mặt, kiểu tóc, trang phục và tỷ lệ. Giữ đường viền nâu mảnh, mắt tự nhiên, tóc chia mảng, 1–2 lớp bóng. Tránh thay đổi sắc da theo màu nền. Không dùng biến thể nét viền đậm của bản thử cartoon.

## ART-03 · Biểu cảm

Mỗi người một tư thế bán thân 3/4 cố định. Chỉ đổi mắt, chân mày, miệng và chi tiết nhỏ trên mặt. Mặc định dùng neutral. Chọn worried khi nhân vật nhận ra rủi ro, relieved khi điều khiến họ lo đã được giải quyết. Không dùng nét mặt để mách người chơi nên chọn gì.

| Nhân vật | Nhận diện | neutral | worried | relieved |
|---|---|---|---|---|
| Michael | Kính vuông, sơ mi xanh xắn tay | Tập trung | Mày chụm, môi mím | Nhếch nhẹ khóe môi |
| Sarah | Búi tóc cao, blazer vàng, dây thẻ xanh | Chăm chú | Một bên mày nhíu như M21 | Thả lỏng mắt, cười nhẹ |
| Emily | Tóc xoăn, sơ mi trắng, bút đỏ | Bình tĩnh | Mắt hẹp, môi khép | Ánh mắt dịu, cười kín |
| Richard | Tóc muối tiêu, cà vạt nới | Trầm ngâm | Trán cau | Cười nhẹ, bớt căng |
| Sam | Tóc ngắn, áo len đất nung | Ân cần | Mắt hơi trĩu | Cười ấm |
| Mia | Tóc buộc lệch, váy xanh, dùi gỗ | Chờ đợi | Mày nâng, hơi ngập ngừng | Cười rạng rỡ |

Cùng nhân vật dùng cùng khung, điểm neo giữa cạnh dưới, đường mắt không xê dịch. Mia có tỷ lệ trẻ em. Đạo cụ riêng của một cảnh như hóa đơn không nằm trên sprite dùng chung.

## ART-04 · Bối cảnh

| Mã | Cảnh sử dụng | Chi tiết nhận diện |
|---|---|---|
| office | Trao đổi dự án, báo cáo | Bàn họp, cửa kính, xanh xám |
| store | Quầy, demo, nghiệm thu | Máy in nhiệt, cốc giấy, ánh sáng buổi sáng |
| home | Cảnh với Sam và Mia | Bàn ăn, tờ nhạc, ánh đèn ấm |
| hall | M28–30, mở màn | Rèm đất nung, sao giấy, hàng ghế thứ ba |

Nền không có nhân vật cố định. Bớt chi tiết sau đầu và vai. Ánh sáng chính từ trên trái. Khi có cuộc gọi, giữ nơi người chơi đang đứng. Không vẽ biến thể sáng/tối riêng cho bản thử.

## ART-05 · Một màn hình quyết định

Mẫu M21 “Tờ phiếu thứ hai” dùng để duyệt bố cục. Khi code, đọc số liệu từ game, lời thoại từ dữ liệu cảnh và dùng nút HTML thật. Không nhúng ảnh mẫu làm nền giao diện. Tên Mercury chỉ dự án hiện tại.

- Desktop từ 900 px, tranh 45%, phần đọc 55%. Thanh trên chỉ có thời điểm, hạn còn lại, tiến độ và ngân sách. Dưới cùng có Tổng quan, Lịch sử, Menu.
- Dưới 900 px xếp dọc, ưu tiên mắt và mặt trong vùng cắt. Ở 360 px, HUD chia hai hàng, lựa chọn cao tối thiểu 44 px, cho phép xuống dòng và cuộn. Không đặt chữ lên mặt.
- Tên và vai trò → tiêu đề → nội dung → 2–4 lựa chọn ngang cấp. Khi chọn, thay các nút bằng phản hồi và Tiếp tục. Không tự chuyển khi chưa đọc xong.
- Tiêu đề Georgia hoặc serif hỗ trợ dấu Việt. Thân bài và nút dùng system-ui 18 px, giãn dòng 1,5. Màu giấy #F7F3EA, mực #222C38, xanh #40596B, nhấn #B45437. Nút chọn có viền và ký hiệu, không báo đúng sai bằng màu.

## ART-06 · Sáu cách trình bày dùng chung khung

| Kênh | Thay đổi duy nhất trong vùng nội dung |
|---|---|
| Hội thoại | Tên, vai trò, lời thoại và một chân dung |
| Email | Người gửi và tiêu đề thư |
| Chat | Tên người gửi, tối đa ba tin ngắn mỗi nhịp |
| Họp | Đổi chân dung theo người nói, giữ nguyên nền |
| Báo cáo | Tối đa ba dòng dữ kiện liên quan tới quyết định |
| Tự sự | Ẩn tên người nói. Hai tranh điểm nhấn có thể chiếm trọn màn hình |

Không dựng ứng dụng mail, chat hay lịch riêng. Sau M28–30, dùng đúng một tranh theo việc người chơi kịp nghe nhịp đầu hay không. Có mặt → Mia nhìn thấy bố. Lỡ → ghế trống trong video Sam quay. Không dùng hình ghế trống nếu bố đã có mặt. M31–36 quay về khung thường.

## ART-07 · Xuất hình và chuyển cảnh

Tệp gốc giữ riêng. Chữ và icon UI thuộc lớp giao diện. Chuyển mờ 180 ms, bỏ khi giảm chuyển động. Không cần nhép miệng, rig cơ thể, parallax hay hiệu ứng hạt. Không thay toàn bộ nền khi đổi biểu cảm.

## ART-08 · Danh mục sản xuất

| Nhóm | Số lượng đầu ra | Kích thước gốc và quy tắc tên |
|---|---:|---|
| Chân dung | 18 | 1200 × 1500 PNG trong suốt → WebP alpha. char_{michael,sarah,emily,richard,sam,mia}_{neutral,worried,relieved}_v01 |
| Nền | 4 | 2400 × 1350, WebP sRGB. bg_{office,store,home,hall}_v01 |
| Tranh điểm nhấn | 2 | 1920 × 1080, WebP sRGB. cg_{mia_firstbeat,empty_seat}_v01 |

Tổng 24 hình cần bàn giao. Ảnh tham chiếu, bảng nhân vật và mockup không tính vào 24 tệp. Âm thanh giữ 2 nền và 5 hiệu ứng theo Mercury v1.0.

**Kiểm tra trước khi nhân rộng.** Ghép Sarah với quầy ở M21, thử đủ ba biểu cảm trên desktop và điện thoại. Kiểm tra viền tóc, vị trí mắt, dấu tiếng Việt, lựa chọn dài và chi phí. Sau đó thử cuộc gọi M29, hai kết quả tại hội trường và cảnh về nhà. Chỉ bổ sung hình riêng khi cách ghép hiện tại làm sai thông tin câu chuyện.
