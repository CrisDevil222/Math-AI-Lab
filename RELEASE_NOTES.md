# Math AI Lab - Ghi chú phát hành

## Phiên bản v1.0.9.6 (Bỏ cảnh báo riêng tư Vật lý trong thực tế & Rút gọn README)

- Gỡ biểu tượng `🔒` và hộp thoại cảnh báo riêng tư ở mục **Vật lý trong thực tế** trong tab **Lab** (bấm vào mở trực tiếp).
- Rút gọn `README.md` ngắn gọn, tập trung vào các tính năng chính của ứng dụng.

## Phiên bản v1.0.9.5 (Gỡ thời gian chờ TOP SECRET & Thêm biểu tượng thông báo cập nhật)

- **Gỡ thời gian chờ 5 phút & dòng cảnh báo** trong màn điều khoản khu vực **TOP SECRET** (chỉ cần tích đồng ý là bấm **Tiếp tục** được ngay), đồng thời căn lại khoảng đệm an toàn cho nút **✕ Thoát**.
- **Thêm biểu tượng chuông thông báo cập nhật** ngay cạnh nút **Cài đặt ⚙️** trên thanh topbar: tự phát sáng + hiện huy hiệu đỏ `1` khi có phiên bản mới trên GitHub; bấm vào sẽ mở thẳng mục cập nhật trong app.

## Phiên bản v1.0.9.4 (Tùy chọn xoay màn hình Ngang/Dọc/Tự động & Thông báo gợi ý)

- Bổ sung tùy chọn **Hướng xoay màn hình** (`Tự động` / `Ngang` / `Dọc`) đồng bộ trong cả 2 bảng cài đặt (`app-shell.js` & `settings.js`), điều khiển trực tiếp qua native Android (`AppUpdaterPlugin.java`).
- Bổ sung **thông báo gợi ý** nên chọn chế độ **Ngang** khi dùng Đồ thị 2D & Hình học 3D, và **Dọc** khi đọc Tài liệu hoặc Lab Vật Lý.

## Phiên bản v1.0.9.3 (Hỗ trợ màn hình dọc & Cập nhật mục Liên hệ)

### 1. Hỗ trợ cả màn hình dọc (Portrait) & màn hình ngang (Landscape)
- Gỡ giới hạn khóa xoay ngang (`sensorLandscape`) trong `AndroidManifest.xml`, chuyển sang `unspecified` để app tự động hiển thị mượt mà ở cả **màn hình dọc** và **màn hình ngang** theo cài đặt xoay của điện thoại.
- Bổ sung tùy chọn **Hướng xoay màn hình** (`Tự động` / `Ngang` / `Dọc`) đồng bộ trong cả 2 bảng cài đặt (`app-shell.js` & `settings.js`) kèm **thông báo gợi ý** nên dùng chế độ nào cho từng phân hệ.
- Trang chủ **ASTRAL X** tự chuyển sang bố cục dọc với thanh điều hướng dưới và lưới 4 nút hành động **2×2** dễ bấm bằng một tay.

### 2. Cập nhật mục Liên hệ (Contact) & Tác giả
- Đồng bộ danh sách liên hệ trong app với đầy đủ nhóm phát triển **Math AI Lab** (`@CrisDevil222`, `@raidenbmei`, `@RuidevCODEX`) và link GitHub Repo.

## Phiên bản v1.0.9.2 (Tinh gọn tab Mục Tiêu & Cảnh báo riêng tư Lab)

### 1. Tinh gọn tab Mục Tiêu (Projects)
- Gỡ bỏ mục **Bảng xếp hạng bạn bè** và mục **Dự án** để giao diện tập trung hơn vào thời gian học, chuỗi ngày liên tiếp và nhiệm vụ hôm nay.

### 2. Chế độ riêng tư cho "Vật lý trong thực tế" (Lab)
- Đổi nhãn nút sang **🔒 Vật lý trong thực tế**.
- Hiển thị hộp thoại cảnh báo **Nội dung riêng tư (Private)** trước khi mở (nút **Quay lại** / **Tôi hiểu, tiếp tục**), hỗ trợ vùng an toàn tai thỏ trên điện thoại.

## Phiên bản v1.0.9.1 (Đồng bộ cài đặt & Tinh chỉnh tỉ lệ tai thỏ)

### 1. Đồng bộ toàn bộ 2 bảng cài đặt (`app-shell.js` & `settings.js`)
- Cả trang chủ **ASTRAL X** và phân hệ **Đồ thị 2D** đều dùng chung 100% các tùy chọn (cùng key `mathailab_app_settings`):
  - **Phóng to / Thu nhỏ trang chủ (`75%` – `130%`)**
  - **Độ phân giải đồ họa 2D/3D** (Thấp / Chuẩn / Cao / Cực nét)
  - **Kích cỡ giao diện 2D/3D** (Nhỏ gọn / Vừa vặn / To rõ)
  - **Chất lượng xuất ảnh PNG** (HD 720p / Full HD 1080p / 2K / 4K)
  - **Chế độ Camera 3D** (Camera Tự Do / Tự Động Căn Giữa)
  - **Khôi phục mặc định**
- Nút **Cập nhật trong ứng dụng** tích hợp sẵn ngay trong bảng cài đặt trang chủ.

### 2. Tinh chỉnh tỉ lệ cho điện thoại tai thỏ (Landscape)
- Chuyển bảng cài đặt sang **bố cục 2 cột gọn gàng** trên màn hình ngang để hiển thị trọn vẹn tất cả tùy chọn và mục cập nhật, không bị cắt mép dưới.
- Tối ưu khoảng đệm an toàn (`env(safe-area-inset-*)`) cho cả 2 bảng cài đặt để không bị che khuất bởi tai thỏ / nốt ruồi hoặc thanh cử chỉ.

## Phiên bản v1.0.9 (Phóng to/thu nhỏ màn hình & Cập nhật trực tiếp trong app)

### 1. Tùy chỉnh phóng to / thu nhỏ màn hình (`app-shell.js`)
- Bổ sung nút **Cài đặt ⚙️** ngay trên thanh trên cùng của trang chủ **ASTRAL X**.
- Thêm thanh trượt **Phóng to / Thu nhỏ màn hình (`75%` – `130%`)** cùng 4 mức nhanh (`Nhỏ 85%`, `Vừa 100%`, `Lớn 112%`, `Rất lớn 125%`), áp dụng tức thì và tự động lưu lại.
- Đồng bộ tùy chỉnh **Tỷ lệ giao diện 2D/3D** và **Độ phân giải đồ họa 2D/3D** với phân hệ Đồ thị 2D & Hình học 3D.

### 2. Cập nhật trực tiếp trong ứng dụng (In-App APK Updater)
- Bổ sung plugin native Android **`AppUpdaterPlugin.java`** đọc trực tiếp phiên bản cài đặt thật từ hệ thống, tải file `.apk` mới nhất từ GitHub Releases ngay trong app kèm **thanh tiến trình `%` & dung lượng `MB` thời gian thực**.
- Tự động kiểm tra và mở màn hình cấp quyền *"Cho phép cài đặt từ nguồn không xác định"* (Android 8+) nếu chưa bật, sau đó tự động kích hoạt trình cài đặt Android mà **không cần chuyển sang trình duyệt GitHub**.
- Tự động kiểm tra bản mới ngầm khi mở app và hiển thị chấm đỏ thông báo ngay trên nút ⚙️.

## Phiên bản v1.0.8.1 (ASTRAL X làm trang chủ chính & Tối ưu giao diện điện thoại)

### 1. Trang chủ chính mới (ASTRAL X)
- Đưa giao diện **ASTRAL X — Không gian hỗ trợ học tập** thành trang chủ chính (`index.html`), tích hợp sẵn **Lab Vật Lý**, **Tài liệu**, **Profile**, **Projects**, **Chatbot AI Vật lý**, và lối vào nhanh **Đồ thị 2D** / **Hình học 3D**.
- Xóa tệp trùng lặp `vatlyandhome.html` giúp gói cài đặt APK gọn nhẹ hơn.

### 2. Tối ưu hiển thị & thao tác trên điện thoại
- **Chế độ màn hình ngang (Landscape)**: Chuyển thanh menu sang thanh điều hướng dưới gọn nhẹ (`52px`), thu gọn topbar (`50px`), ẩn dòng quote tránh đè lên mục `Contact`, căn chỉnh lại tiêu đề và 4 nút hành động (`Vào Mục Tiêu`, `Vào Lab`, `Vào mô phỏng 3D`, `Vào đồ thị 2D`) vừa vặn màn hình và hỗ trợ vùng an toàn tai thỏ (`safe-area-inset`).
- **Chế độ màn hình dọc (Portrait)**: Bố trí 4 nút hành động thành lưới **2×2** đều nhau (cao `46px`), dễ bấm bằng một tay.
- **Độ tương phản**: Bổ sung nền mờ bán trong suốt cho các nút viền (`btn.ghost`) để chữ luôn rõ nét trên hiệu ứng hạt nền.

## Phiên bản v1.0.8 (Lab Vật Lý, Phương trình đường thẳng/Conic & Nhật ký AI)

### 1. Phân hệ Khảo sát Đồ thị 2D (`dothi2d.html`)
- **Vẽ đường thẳng theo phương trình**: Hỗ trợ nhập phương trình tổng quát, tham số và tự động phân tích vectơ chỉ phương / pháp tuyến.
- **Vẽ đường cong & Conic**: Hỗ trợ nhận diện và vẽ các đường cong, conic (đường tròn, elip, hypebol, parabol) cùng quản lý hoàn tác (Undo) đồng bộ.
- **Tích hợp Nhật ký AI (Google Sheet)**: Hỗ trợ gửi và xóa nhật ký tương tác AI qua `AI_LOG_SHEET_URL` trong `config.js`.

### 2. Phân hệ Hình học Không gian 3D (`ungdunghinhhoc3d.html`)
- **Đổi tên tệp chuẩn hóa**: Cập nhật từ `ungdunghinhoc3d.html` sang `ungdunghinhhoc3d.html` và đồng bộ toàn bộ liên kết điều hướng.
- **Vẽ đường thẳng 3D theo phương trình**: Hỗ trợ phân tích cú pháp, hiển thị phương trình tham số/chính tắc, bật/tắt vectơ chỉ phương và tùy chỉnh độ dài đường thẳng.
- **Cải thiện Chatbot 3D**: Bổ sung `renderChatMath` hiển thị công thức toán học trực quan ngay trong khung chat.
- **Tích hợp Nhật ký AI (Google Sheet)**: Đồng bộ cơ chế lưu và xóa nhật ký AI giống phân hệ 2D.

### 3. Không gian Học tập & Lab Vật Lý (`vatlyandhome.html`)
- **Tích hợp trang ASTRAL X từ menu chính**: Giữ nguyên `index.html` làm menu chính của ứng dụng di động (giữ nút Cài đặt & Kiểm tra cập nhật GitHub), đồng thời bổ sung thẻ mở nhanh **Lab Vật Lý & Tài Liệu**.
- Bao gồm mô phỏng thí nghiệm Vật lý tương tác, kho tài liệu học tập và trợ lý AI Vật lý (`GROQ_KEY_CHAT_VATLY`).

## Phiên bản v1.0.7.1 (Bản vá lỗi AI Chatbot & Tối ưu giao diện Mobile)

### 1. Khắc phục sự cố AI Chatbot & AI Dựng hình 3D
- **Cập nhật hệ thống API Key Groq**:
  - Tích hợp bộ khóa API mới nhất cho toàn bộ hệ thống AI Chatbot và AI Dựng hình 2D/3D.
  - Khắc phục triệt để lỗi kết nối `HTTP 401: Invalid API Key`, khôi phục 100% khả năng hỏi đáp công thức toán và dựng hình học bằng giọng nói / câu lệnh tiếng Việt.
- **Tối ưu hóa giao diện Chatbot trên điện thoại**:
  - Tự động co giãn kích thước khung chat phù hợp với màn hình di động, không bị tràn viền sang mép phải.
  - Tối ưu chiều cao khung chat khi bàn phím ảo xuất hiện, đảm bảo đọc và gửi tin nhắn mượt mà, thuận tiện.

## Phiên bản v1.0.7 (Bất phương trình, Điểm uốn & Khối cầu đặc 3D)

### 1. Phân hệ Khảo sát Đồ thị 2D (`dothi2d.html`)
- **Hệ thống Bất Phương Trình & Miền Nghiệm (Inequalities)**:
  - Bổ sung nút **+ Thêm BPT** cho phép nhập bất phương trình 1 ẩn hoặc 2 ẩn (x, y), nhập hệ bất phương trình ngăn cách bởi dấu chấm phẩy (;).
  - Tự động tô màu và đánh dấu miền nghiệm trên đồ thị Canvas thời gian thực, tự động phân biệt viền nét liền (chứa dấu ≤, ≥) và nét đứt (chứa dấu <, >).
  - Tự động tìm và hiển thị tọa độ đỉnh của miền nghiệm đa giác (phục vụ trực tiếp bài toán Quy hoạch tuyến tính trong chương trình Toán mới).
  - Biểu diễn tập nghiệm của bất phương trình 1 ẩn dưới dạng các khoảng số học chuẩn.
  - Bổ sung 3 bộ Preset mẫu: BPT bậc hai 2 ẩn, BPT 1 ẩn và Hệ BPT bậc nhất 2 ẩn.
- **Tự động tìm Điểm Uốn của đồ thị (phím U)**:
  - Nút công cụ mới trên thanh chức năng, tính đạo hàm cấp hai y'' = f''(x).
  - Quét tìm chính xác các điểm uốn (nơi y'' = 0 và đổi dấu), tự động đánh dấu điểm uốn bằng màu tím nổi bật và bám sát đồ thị khi di chuyển.
- **Thuật toán Tiệm Cận Nâng Cao**:
  - Nhận diện cực điểm phân kỳ ra vô cực để vẽ tiệm cận đứng chuẩn xác.
  - Tự động phát hiện và vẽ đường tiệm cận xiên dạng y = ax + b.

### 2. Phân hệ Hình học Không gian 3D (`ungdunghinhoc3d.html`)
- **Khối Cầu Đặc 3D (Solid Shaded Sphere)**:
  - Bổ sung nút **Cầu đặc** dựng khối cầu đặc tô bóng chuẩn 3D màu xanh phủ mờ, đổ bóng chiều sâu không gian.
  - Tự động bám theo tâm cầu (khi di chuyển đỉnh tâm thì khối cầu di chuyển theo, khi xóa đỉnh tâm thì khối cầu tự hủy).
  - Tối ưu hóa tia chiếu giúp người dùng vẫn dễ dàng bấm chọn các điểm, cạnh nằm phía sau hoặc bên trong khối cầu.
- **Bộ Dựng Điểm Đặc Biệt của Tam Giác**:
  - Dựng **Tâm đường tròn nội tiếp** tam giác (tự động kẻ đường phân giác).
  - Dựng **Tâm đường tròn ngoại tiếp** tam giác (tự động dựng trung trực và ký hiệu góc vuông 90°).
- **Mở rộng Trí Tuệ Nhân Tạo (AI Geometry)**:
  - AI nhận diện câu lệnh tiếng Việt tự nhiên (*"dựng hình cầu đặc tâm O bán kính 3"*, *"tâm nội tiếp tam giác ABC"*) để tự động vẽ ngay tức thì.

## Phiên bản v1.0.6.1 (Bản vá lỗi & Dọn dẹp hệ thống)

### 1. Khắc phục sự cố & Tối ưu hóa trải nghiệm
- **Sửa triệt để lỗi kiểm tra phiên bản**:
  - Khắc phục lỗi hiển thị thông báo yêu cầu cập nhật dù người dùng đã nâng cấp lên bản mới nhất.
  - Sau khi cập nhật lên v1.0.6.1, khi bấm kiểm tra hệ thống sẽ hiển thị chuẩn xác thông báo xanh: *“Bạn đang ở phiên bản mới nhất!”*.
- **Tối ưu hóa bảng thông báo cập nhật trên điện thoại**:
  - Trình bày ghi chú phát hành theo tiếng Việt tự nhiên, trực quan, dễ hiểu.
  - Loại bỏ hoàn toàn các ký hiệu định dạng thô (dấu hoa thị, mã toán LaTeX), chuyển đổi sang ký tự toán học tiêu chuẩn và dấu gạch đầu dòng rõ ràng.
- **Dọn dẹp và tinh gọn dự án**:
  - Xóa bỏ toàn bộ các tệp tin APK cũ và tệp tạm trong mã nguồn, tối ưu hóa dung lượng dự án.

### 2. Tổng hợp tính năng nổi bật của chuỗi v1.0.6
- **Biện luận số nghiệm theo tham số k (Đường thẳng y = k)**: Thanh trượt k thời gian thực, tự động giải nghiệm tương giao và đánh dấu trực quan trên đồ thị.
- **Tìm Giá trị lớn nhất & Giá trị nhỏ nhất (GTLN - GTNN)**: Nhập đoạn [a, b] trực tiếp trong khung Bảng Biến Thiên, tự động so sánh các điểm cực trị và đầu mút, đánh dấu điểm Max / Min nổi bật.
- **Cực trị động thời gian thực**: Các điểm Cực đại và Cực tiểu tự động di chuyển bám sát đồ thị khi kéo thanh trượt m hoặc bật chuyển động Play.
- **Tùy chỉnh khoảng chạy tham số m**: Hai ô nhập linh hoạt [Từ; Đến] tùy ý mở rộng dải khảo sát.
- **Tối ưu xuất ảnh PNG**: Bảng biến thiên thu nhỏ vừa vặn, bo góc sang trọng, chuẩn tỷ lệ vàng để chèn bài giảng.

## Phiên bản v1.0.6

### 1. Phân hệ Khảo sát Đồ thị 2D (`dothi2d.html`)
- **Tùy chỉnh khoảng chạy tham số $m$ (`mStart` $\to$ `mEnd`)**:
  - Bổ sung 2 ô nhập trực tiếp *Từ* và *đến* cạnh slider $m$, cho phép khảo sát với mọi khoảng biến thiên tùy ý.
  - Thuật toán `applyMRange()` tự động hoán đổi thông minh nếu người dùng nhập ngược thứ tự.
- **Cực trị động bám theo đồ thị theo thời gian thực (Real-time Dynamic Extrema)**:
  - Khi bấm *Tự tìm cực trị*, các điểm Cực đại (CĐ) và Cực tiểu (CT) sẽ bám sát chuyển động uốn lượn của đồ thị khi kéo $m$ hoặc bấm Play.
  - Thuật toán quét nghiệm Bisection cải tiến tự động nhận diện và loại bỏ nghiệm cực trị ảo do tiệm cận đứng gây ra.
  - Tự động ẩn điểm khi hàm số mất cực trị và hiện lại khi có cực trị trở lại.
- **Tính năng Tìm Giá trị lớn nhất & nhỏ nhất (GTLN - GTNN) trên đoạn $[a; b]$**:
  - Tích hợp thanh công cụ chuyên dụng trực tiếp trong khung **Bảng Biến Thiên**: ô nhập $a, b$, nút *Tính GTLN-NN* và nút *Bỏ đánh dấu*.
  - Tự động so sánh giá trị tại 2 đầu mút và tất cả các điểm đạo hàm triệt tiêu $y'=0$ trong khoảng $(a, b)$, có cảnh báo nếu đoạn chứa điểm gián đoạn.
  - Hiển thị công thức kết quả Max/Min và vị trí $x$ tương ứng rõ ràng trên thanh trạng thái.
  - Đồng thời đánh dấu trực quan 2 điểm nổi bật `Max[a; b]` (màu vàng) và `Min[a; b]` (màu xanh neon) trên đồ thị.
- **Tính năng Biện luận số nghiệm theo tham số $k$ (Đường thẳng ngang $y = k$)**:
  - Nút công cụ mới **`Biện Luận y = k`** trên thanh Topbar.
  - Bảng điều khiển nổi linh hoạt với thanh trượt $k$, ô nhập số và các nút tăng/giảm bước nhảy $\pm 0.5$.
  - Đường nét đứt màu cam nổi bật $y = k$ trên toàn đồ thị.
  - Tự động giải phương trình tương giao $f(x) = k$, đánh dấu các giao điểm tròn đỏ viền vàng và hiển thị tọa độ các nghiệm $(x_1, x_2, \dots)$.
  - Trực quan hóa số nghiệm thời gian thực: *“N nghiệm phân biệt (x ≈ ...)”* hoặc *“Vô nghiệm”*.
- **Tối ưu hóa tính năng Lưu ảnh (PNG) Đồ thị + Bảng biến thiên**:
  - Tinh chỉnh hệ số co giãn bảng biến thiên (khống chế tỷ lệ tối đa $\le 0.82$, chiều cao $\le 36\%$ chiều cao đồ thị).
  - Bổ sung khung nền bo góc bán trong suốt giúp ảnh xuất ra cân đối, sắc nét, đạt tỷ lệ vàng để chèn vào Word/PowerPoint.

### 2. Nâng cấp Hệ thống & Tương thích Di động
- Đồng bộ toàn diện trên cả giao diện Web máy tính và ứng dụng Android APK.
- Khắc phục các vấn đề tỷ lệ giao diện và tương thích kích cỡ màn hình.

## Phiên bản v1.0.4

### 1. Hệ thống Cài đặt Độ phân giải & Giao diện toàn diện (Settings ⚙️)
- **Đồng bộ toàn bộ App**: Thêm nút Cài đặt ⚙️ trên cả Trang chủ, Khảo sát 2D và Hình học 3D, tự động lưu và đồng bộ tức thời qua `settings.js`.
- **Tùy chỉnh Độ phân giải đồ họa (Render Quality)**:
  - `Thấp (0.8x)`: Tiết kiệm pin, giảm tải GPU, máy mát.
  - `Tiêu chuẩn (1.0x)`: Cân bằng mượt mà.
  - `Cao (Mặc định - 1.8x)`: Nét căng, khử răng cưa mịn màng.
  - `Cực Nét (Max 2K/4K Native)`: Tận dụng tối đa màn hình độ phân giải cao của điện thoại cao cấp.
- **Tùy chỉnh Kích cỡ giao diện (UI Scale)**: Nhỏ gọn (1700px), Vừa vặn (1450px), To rõ (1150px) phù hợp mọi cỡ màn hình.
- **Tùy chỉnh Chất lượng xuất ảnh PNG**: HD 720p, Full HD 1080p, 2K/4K siêu nét.
- **Nút Quay về Trang Chủ (Home 🏠)**: Tích hợp nút Trang Chủ trên thanh điều hướng của cả 2D và 3D, chuyển trang 1 chạm tiện lợi.

### 2. Phân hệ Hình học Không gian 3D (`ungdunghinhoc3d.html`)
- **Chế độ Xem 2D như vẽ trên giấy (Paper Mode - phím P)**:
  - Chuyển hình 3D sang hình chiếu trục đo nghiêng (Cavalier), nền trắng, mực đen nét liền / nét đứt y hệt sách giáo khoa.
  - Tích hợp thanh công cụ vẽ tay trực tiếp trên 2D: Bút tự do, Đoạn thẳng, Mũi tên, Hình chữ nhật, Elip, Viết chữ, Tẩy xóa, vẽ Nét đứt (phím D).
  - Nút **Chụp ảnh vùng chọn (Snap Crop - phím 9)** và **Sao chép vào bộ nhớ tạm (Copy to clipboard)** để dán ngay (`Ctrl + V`) vào Word, PowerPoint, Zalo.
- **Bộ công cụ dựng hình chuẩn**: Trung trực đoạn thẳng, Hạ đường vuông góc từ điểm xuống đường thẳng, Dựng đường song song.
- **Ràng buộc hình học động (Dynamic Constraints)**: Điểm trung điểm, điểm hình chiếu tự động di chuyển theo khi kéo các đỉnh gốc.
- **Kéo đỉnh trực tiếp (Live Vertex Dragging)**: Cho phép kéo di chuyển đỉnh bất kỳ trực tiếp bằng chuột/chạm trong chế độ Xoay.
- **Lưới không gian vô hạn (Infinite Grid Shader)**: Lưới 3 mặt phẳng trải rộng vô tận, tự làm mờ theo khoảng cách, nhãn trục X, Y, Z luôn cố định kích thước rõ ràng.
- **Tự động sinh mặt phẳng cho hình do AI vẽ (`autoCreateFacesFromGeometry`)**, hỗ trợ nét đứt khuất và tô mặt phẳng.
- **Tự động nhận diện độ dài cạnh & chiều cao** từ câu lệnh AI (VD: "SA = 3", "SO = 4").
- **Khắc phục triệt để lỗi co rúm màn hình khi mở bàn phím ảo** trên điện thoại; chữ gõ to rõ 15px.

### 3. Phân hệ Khảo sát Đồ thị 2D (`dothi2d.html`)
- **Thanh tham số m động & Animation**: Slider chọn m từ -5 đến 5 và nút Play chạy biến thiên chuyển động thời gian thực cho cả đồ thị và bảng biến thiên.
- **Bố cục Topbar 1 hàng siêu gọn**: Gom Tiêu đề, Toolbar và Param Control vào 1 hàng duy nhất (~44px), giải phóng hơn gấp 4 lần chiều cao cho trục Oy.
- **Lưu ảnh đồ thị kết hợp Bảng biến thiên (PNG)**: Xuất 1 file ảnh chất lượng cao chứa cả đồ thị và bảng biến thiên (1 hàm hoặc tất cả các hàm).
- **Trình phân tích biểu thức toán học mới `mathToJs()`**: Tự động nhận diện nhân ngầm (`2x`, `2pi x`, `(x+1)(x-1)`), hỗ trợ biến thời gian t cho dao động điều hòa.
- **Nhận diện Lỗ thủng hàm phân thức**: Tự động phát hiện nghiệm triệt tiêu tử/mẫu để vẽ lỗ khuyết tròn rỗng thay vì vẽ nhầm tiệm cận.
- **Lịch sử lệnh vẽ (phím mũi tên lên/xuống)** và quản lý lịch sử chat AI.
- **Khắc phục triệt để lỗi co rúm màn hình khi mở bàn phím ảo**.

### 4. Đóng gói & Phát hành
- **Android**: File APK Release `MathAILab-v1.0.4.apk` đã ký số đầy đủ.
- **iOS**: Đóng gói tự động file IPA Unsigned `MathAILab-iOS-v1.0.4.ipa` qua GitHub Actions.
