# Math AI Lab 📐⚛️🤖

[![Release](https://img.shields.io/github/v/release/CrisDevil222/Math-AI-Lab?color=blue&label=Phi%C3%AAn%20b%E1%BA%A3n)](https://github.com/CrisDevil222/Math-AI-Lab/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Web%20%7C%20Windows-brightgreen)](https://github.com/CrisDevil222/Math-AI-Lab)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Math AI Lab** là nền tảng ứng dụng hỗ trợ học tập, nghiên cứu và trực quan hóa **Toán học & Vật lý** tương tác toàn diện trên **Android, Web và Windows**.

Ứng dụng kết hợp không gian học tập **ASTRAL X** (Lab Vật Lý 10–12, Tài liệu, Mục tiêu học tập), phân hệ **Khảo sát Đồ thị 2D**, phân hệ **Hình học Không gian 3D**, cùng hệ thống **Trợ lý AI** (Groq AI & Claude AI).

---

## ✨ Tính năng nổi bật

### 1. ⚛️ Trang chủ ASTRAL X, Lab Vật Lý & Tài liệu (`www/index.html`)
- **Lab Vật Lý 10–12**: Gồm **36 mô phỏng thí nghiệm** tương tác theo từng lớp (động học, động lực học, quang học, khí lý tưởng, hạt nhân...).
- **Chế độ riêng tư (`🔒 Vật lý trong thực tế`)**: Có hộp thoại cảnh báo trước khi truy cập đối với các nội dung thử nghiệm mang tính riêng tư.
- **Khu vực `TOP SECRET` (Phản ứng hạt nhân)**: Mở khóa ngay khi tích đồng ý điều khoản (đã gỡ bỏ thời gian chờ), hỗ trợ tốt vùng an toàn trên điện thoại tai thỏ.
- **Quản lý học tập (Tab Mục Tiêu)**: Theo dõi thời gian học trong tuần, chuỗi ngày liên tiếp (streak) và nhiệm vụ hằng ngày.
- **Tài liệu & Trợ lý AI Vật lý**: Tra cứu nhanh tài liệu ôn tập và hỏi đáp trực tiếp qua Chatbot AI (`GROQ_KEY_CHAT_VATLY`).
- **Tối ưu hiển thị đa hướng**: Hoạt động mượt mà ở cả **màn hình dọc (Portrait)** và **màn hình ngang (Landscape)**, tự động căn chỉnh lưới nút và thanh điều hướng dưới.

### 2. 📈 Khảo sát Đồ thị Hàm số 2D (`www/dothi2d.html`)
- **Đa dạng hàm số**: Đa thức bậc 3, bậc 4, phân thức hữu tỉ, lượng giác, mũ, logarit, trị tuyệt đối.
- **Vẽ đường thẳng & Đường cong theo phương trình**: Nhập trực tiếp phương trình tổng quát/tham số, các đường conic (đường tròn, elip, hypebol, parabol) kèm quản lý hoàn tác (Undo) đồng bộ.
- **Hệ thống Bất phương trình & Miền nghiệm**: Hỗ trợ BPT 1 ẩn và hệ BPT 2 ẩn (tô miền nghiệm đa giác, tự tìm tọa độ đỉnh quy hoạch tuyến tính).
- **Giải tích nâng cao**: Biện luận số nghiệm `y = k`, tìm **GTLN - GTNN** trên đoạn `[a; b]`, cực trị động theo tham số `m`, tìm **điểm uốn (`U`)**, nhận diện tiệm cận đứng / ngang / xiên.
- **Nhật ký AI & Xuất ảnh PNG**: Hỗ trợ lưu/xóa nhật ký tương tác AI qua Google Sheet (`AI_LOG_SHEET_URL`) và xuất ảnh PNG kết hợp Đồ thị + Bảng biến thiên.

### 3. 🧊 Hình học Không gian 3D (`www/ungdunghinhhoc3d.html`)
- **Dựng hình đa dạng**: Khối đa diện (chóp, lăng trụ, lập phương), khối tròn xoay (nón, trụ, nón cụt, mặt cầu và **khối cầu đặc 3D** đổ bóng chân thực).
- **Đường thẳng 3D theo phương trình**: Hỗ trợ phân tích phương trình tham số / chính tắc, hiển thị vectơ chỉ phương và tùy chỉnh độ dài.
- **Điểm đặc biệt của tam giác**: Tâm nội tiếp (kèm phân giác), tâm ngoại tiếp (kèm trung trực, góc vuông 90°), trọng tâm và trực tâm.
- **Chế độ Vẽ trên giấy (Paper Mode - phím `P`)**: Chuyển hình 3D sang nét liền / nét đứt kiểu sách giáo khoa kèm bộ công cụ vẽ tay trực tiếp.
- **Hệ trục Oxyz & Trợ lý AI 3D**: Nhập phương trình mặt phẳng, dựng hình bằng câu lệnh tiếng Việt tự nhiên, Chatbot hiển thị công thức toán học trực quan (`renderChatMath`) và đồng bộ nhật ký AI qua Google Sheet.

### 4. ⚙️ Cài đặt Đồng bộ & Cập nhật Trong App
- **Đồng bộ 100% giữa Trang chủ và 2D/3D** (`www/app-shell.js` & `www/settings.js`, dùng chung `mathailab_app_settings`):
  - **Phóng to / Thu nhỏ trang chủ**: Thanh trượt `75%`–`130%` cùng 4 mức nhanh (`85%`, `100%`, `112%`, `125%`).
  - **Độ phân giải đồ họa 2D/3D**: Thấp / Chuẩn / Cao / Cực nét.
  - **Kích cỡ giao diện 2D/3D**: Nhỏ gọn / Vừa vặn / To rõ.
  - **Chất lượng xuất ảnh PNG**: HD 720p / Full HD 1080p / 2K / 4K.
  - **Chế độ Camera 3D**: Camera Tự Do / Tự Động Căn Giữa.
  - **Hướng xoay màn hình**: `Tự động` / `Ngang` / `Dọc` (điều khiển trực tiếp qua native Android kèm thông báo gợi ý).
  - **Khôi phục mặc định**.
- **Tinh chỉnh cho điện thoại tai thỏ**: Áp dụng khoảng đệm an toàn `env(safe-area-inset-*)`, bố cục modal 2 cột gọn gàng ở chế độ ngang.
- **Cập nhật trực tiếp trong app (In-App APK Updater)**: Plugin native `AppUpdaterPlugin.java` tự đọc phiên bản cài đặt thật, hiển thị **biểu tượng chuông thông báo** khi có bản mới, tải file `.apk` kèm thanh tiến trình `%` & `MB`, và tự mở trình cài đặt Android mà không cần chuyển qua trình duyệt GitHub.

---

## 📲 Hướng dẫn Cài đặt

Truy cập trang [Releases Mới Nhất](https://github.com/CrisDevil222/Math-AI-Lab/releases/latest) để tải bản mới nhất:

### 🤖 Cho điện thoại Android (`.apk`)
1. Tải về file `MathAILab-v1.0.9.5.apk`.
2. Mở file APK và chọn **Cài đặt** *(bật **Cho phép cài đặt từ nguồn không xác định** nếu hệ thống yêu cầu)*.
3. Từ phiên bản `v1.0.9` trở đi, bạn có thể cập nhật các bản mới **trực tiếp trong app** thông qua biểu tượng **🔔** hoặc **⚙️ → Kiểm tra bản mới → Cập nhật ngay**.

### 💻 Cho máy tính (Web / Desktop)
- Mở trực tiếp file `www/index.html` trên trình duyệt web hiện đại (Chrome, Edge, Brave, Cốc Cốc...).

---

## 🛠️ Hướng dẫn Phát triển & Build từ Mã nguồn

### Yêu cầu môi trường
- **Node.js**: `22.x LTS` trở lên.
- **Android**: **JDK 21** (Eclipse Temurin 21), Android SDK (Platform 36, Build-Tools 35), **Gradle 8.14.3** (đã cấu hình sẵn trong wrapper).

### 1. Cài đặt phụ thuộc
```bash
git clone https://github.com/CrisDevil222/Math-AI-Lab.git
cd Math-AI-Lab
npm install
```

### 2. Cấu hình API Key AI (Tùy chọn)
Tạo file `www/config.js` từ file mẫu:
```bash
cp www/config.example.js www/config.js
```
Điền khóa API từ [Groq Console](https://console.groq.com/keys) và link Apps Script Google Sheet (nếu dùng tính năng lưu nhật ký AI):
```javascript
window.APP_CONFIG = {
    GROQ_KEY_DRAW_2D: "gsk_your_draw_key_here",
    GROQ_KEY_CHAT_2D: "gsk_your_chat_key_here",
    GROQ_KEY_DRAW_3D: "gsk_your_draw_3d_key_here",
    GROQ_KEY_CHAT_3D: "gsk_your_chat_3d_key_here",
    GROQ_KEY_CHAT_VATLY: "gsk_your_physics_chat_key_here",
    AI_LOG_SHEET_URL: "https://script.google.com/macros/s/your_deployment_id/exec"
};
```
*(File `www/config.js` đã được `.gitignore` bảo vệ để không bao giờ bị đẩy lên Git).*

### 3. Đồng bộ & Build Android APK
```bash
npx cap sync android
cd android
./gradlew assembleRelease
```
File APK Release sẽ được tạo tại: `android/app/build/outputs/apk/release/app-release.apk`.

---

## 📁 Cấu trúc Dự án

```text
mathailab-mobile/
├── www/                                             # Mã nguồn Web App & Thuật toán lõi
│   ├── index.html                                   # Trang chủ chính ASTRAL X, Lab Vật Lý & Tài liệu
│   ├── dothi2d.html                                 # Phân hệ Khảo sát Đồ thị 2D, BPT & Conic
│   ├── ungdunghinhhoc3d.html                        # Phân hệ Hình học Không gian 3D & AI Chatbot
│   ├── app-shell.js                                 # Cài đặt trang chủ, chuông báo & cập nhật trong app
│   ├── settings.js                                  # Cài đặt đồng bộ cho 2D / 3D
│   ├── config.example.js                            # File cấu hình mẫu
│   └── config.js                                    # File API Key cá nhân (gitignored)
├── android/
│   └── app/src/main/java/com/mathailab/app/
│       ├── MainActivity.java                        # Activity chính, đăng ký plugin & immersive mode
│       └── AppUpdaterPlugin.java                    # Plugin native tải/cài APK & xoay màn hình
├── capacitor.config.json                            # Cấu hình Capacitor
├── package.json                                     # Phiên bản & dependencies npm
└── RELEASE_NOTES.md                                 # Lịch sử thay đổi từng phiên bản
```

---

## 👥 Tác giả & Người đóng góp (Contributors)

Dự án **Math AI Lab** được khởi xướng, thiết kế và phát triển bởi:

- **Nguyễn Vĩnh Thiên** ([@raidenbmei](https://github.com/raidenbmei))
  - *Ý tưởng thiết kế & Phát triển nhân thuật toán lõi Hình học Không gian 3D, Khảo sát Giải tích Đồ thị 2D, Tích hợp Trợ lý Trí tuệ Nhân tạo Groq AI*.

- **Phan Khánh Thông** ([@RuidevCODEX](https://github.com/RuidevCODEX))
  - *Ý tưởng thiết kế & Phát triển Lab Vật Lý, Mô phỏng thí nghiệm vật lý từ 10 đến 12, sử dụng Claude AI*.

- **Phạm Hoàng Sơn** ([@CrisDevil222](https://github.com/CrisDevil222))
  - *Kiến trúc & Tối ưu hóa nền tảng Ứng dụng Di động (Android APK / Capacitor), Hệ thống Cài đặt đồng bộ đa màn hình, Cập nhật trực tiếp trong app, Tự động hóa CI/CD, Đóng gói & Phát hành bản phát hành chính thức*.

---

## 📬 Liên hệ (Contact)

Mọi ý kiến đóng góp, báo lỗi hoặc đề xuất tính năng mới, vui lòng liên hệ nhóm phát triển qua:

- **GitHub Issues (Báo lỗi / Đề xuất)**: [Math-AI-Lab/issues](https://github.com/CrisDevil222/Math-AI-Lab/issues)
- **Nhóm phát triển**:
  - **Phạm Hoàng Sơn** (Phát hành & Mobile): [@CrisDevil222](https://github.com/CrisDevil222)
  - **Nguyễn Vĩnh Thiên** (Toán 2D/3D & AI): [@raidenbmei](https://github.com/raidenbmei)
  - **Phan Khánh Thông** (Lab Vật Lý 10–12): [@RuidevCODEX](https://github.com/RuidevCODEX) • `khanhthongphan388@gmail.com`

---

## 📄 Bản quyền & Giấy phép

Dự án được phân phối dưới giấy phép mã nguồn mở [MIT License](LICENSE). Mọi đóng góp (Pull Request, Báo lỗi Issue) từ cộng đồng đều được hoan nghênh!
