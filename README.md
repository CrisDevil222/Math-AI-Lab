# Math AI Lab 📐🤖

[![Release](https://img.shields.io/github/v/release/CrisDevil222/Math-AI-Lab?color=blue&label=Phi%C3%AAn%20b%E1%BA%A3n)](https://github.com/CrisDevil222/Math-AI-Lab/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Web%20%7C%20Windows-brightgreen)](https://github.com/CrisDevil222/Math-AI-Lab)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Math AI Lab** là nền tảng ứng dụng hỗ trợ học tập, nghiên cứu và trực quan hóa toán học tương tác toàn diện, đa nền tảng (**Android, Web và Windows Desktop**). 

Ứng dụng tích hợp mô hình hình học không gian 3D bắt mắt, công cụ khảo sát đồ thị hàm số 2D giải tích chuyên sâu, và **Trợ lý Trí tuệ Nhân tạo (AI Chatbot & Dựng hình)** hỗ trợ xử lý bằng câu lệnh tiếng Việt tự nhiên!

---

## ✨ Tính năng nổi bật

### 1. 🧊 Hình học Không gian 3D Tương tác (`ungdunghinhhoc3d.html`)
- **Dựng hình đa dạng & chuyên sâu**: Dựng khối đa diện (chóp, lăng trụ, lập phương), khối tròn xoay (nón, trụ, nón cụt, chóp cụt đều, mặt cầu và **Khối cầu đặc 3D** đổ bóng không gian bắt ánh sáng chân thực).
- **Bộ dựng điểm đặc biệt của tam giác**: Tự động tính và dựng **Tâm đường tròn nội tiếp** (kèm đường phân giác), **Tâm đường tròn ngoại tiếp** (kèm trung trực và góc vuông $90^\circ$), trọng tâm và trực tâm trong không gian 3 chiều.
- **Tương tác 3D mượt mà**: Xoay tự do $360^\circ$, thu phóng, lia camera, di chuyển đỉnh động (khối cầu và các đường ràng buộc tự động bám theo), đo góc, tính khoảng cách và diện tích/thể tích.
- **Chế độ Vẽ trên giấy (Paper Mode - phím P)**: Chuyển toàn bộ hình 3D sang hình chiếu trục đo nghiêng (Cavalier) nét liền / nét đứt đen trắng y hệt sách giáo khoa; tích hợp bộ công cụ vẽ tay trực tiếp (bút tự do, thước thẳng, elip, viết chữ, tẩy).
- **Hệ trục tọa độ Oxyz & Mặt phẳng**: Hỗ trợ nhập phương trình mặt phẳng $(P)$ dạng $Ax + By + Cz + D = 0$, hiển thị pháp vectơ $\vec{n}$ trực quan.
- **Trợ lý AI Dựng hình & Chatbot hỏi công thức**: 
  - Ra lệnh dựng hình bằng tiếng Việt tự nhiên (*"Chóp S.ABCD đáy vuông SA vuông góc đáy"*, *"Dựng khối cầu đặc tâm O bán kính 3"*).
  - Khung Chatbot hỏi đáp công thức toán học không gian theo thời gian thực (hỗ trợ mô hình `openai/gpt-oss-120b` siêu tốc độ từ Groq).

---

### 2. 📈 Khảo sát Đồ thị Hàm số 2D Chuyên sâu (`dothi2d.html`)
- **Đa dạng hàm số & Độ chính xác cao**: Đa thức bậc 3, bậc 4, phân thức hữu tỉ bậc nhất/bậc nhất, bậc hai/bậc nhất, hàm lượng giác, mũ, logarit, trị tuyệt đối.
- **Hệ thống Bất phương trình & Miền nghiệm (Inequalities)**:
  - Nhập bất phương trình 1 ẩn hoặc hệ bất phương trình bậc nhất 2 ẩn (cách nhau bởi dấu `;`).
  - Tự động tô màu / gạch bóng mờ biểu diễn miền nghiệm đa giác lồi, tự động giải tọa độ đỉnh để phục vụ trực tiếp bài toán **Quy hoạch tuyến tính**.
  - Tự động chiếu và phân tích khoảng nghiệm của bất phương trình 1 ẩn.
- **Biện luận số nghiệm theo tham số $k$ (Đường thẳng $y = k$)**:
  - Thanh trượt tham số $k$ động với nút tăng/giảm bước nhảy $\pm 0.5$.
  - Tự động giải phương trình tương giao $f(x) = k$, đánh dấu các giao điểm và kết luận số nghiệm thời gian thực.
- **Tìm Giá trị lớn nhất & Giá trị nhỏ nhất (GTLN - GTNN)**: Nhập đoạn $[a, b]$ trực tiếp trên bảng biến thiên, tự động so sánh cực trị và hai đầu mút, đánh dấu trực quan điểm `Max` và `Min` trên đồ thị.
- **Cực trị động & Điểm uốn (phím U)**:
  - Cực đại (CĐ) và Cực tiểu (CT) bám chuyển động theo tham số $m$ thời gian thực.
  - Thuật toán số học quét đạo hàm cấp hai $y'' = f''(x)$ để xác định điểm uốn chính xác.
- **Tiệm cận nâng cao**: Nhận diện cực điểm vô cực để dựng tiệm cận đứng, tự động giải tích tiệm cận ngang và tiệm cận xiên $y = ax + b$.
- **Xuất ảnh chất lượng cao**: Xuất file ảnh PNG kết hợp Đồ thị + Bảng biến thiên với tỷ lệ vàng cân đối, bo góc thẩm mỹ phục vụ chèn vào tài liệu Word, bài giảng PowerPoint.

---

### 3. ⚙️ Hệ thống Cài đặt Toàn diện (Settings Modal)
- Nút Cài đặt ⚙️ đồng bộ tức thời giữa Trang chủ, Khảo sát 2D và Hình học 3D.
- **Tùy chỉnh độ phân giải đồ họa (Render Quality)**: Thấp (0.8x - tiết kiệm pin), Tiêu chuẩn (1.0x), Cao (1.8x), Cực nét (Native Max).
- **Tùy chỉnh cỡ giao diện (UI Scale)** & **Chất lượng xuất ảnh** (HD 720p, Full HD 1080p, 2K/4K).
- **Cơ chế cập nhật tự động 1 chạm**: Nút kiểm tra bản cập nhật trực tiếp từ GitHub Releases với thông báo tiếng Việt trực quan, tự động đối chiếu số phiên bản Semantic Versioning.

---

## 📲 Hướng dẫn Cài đặt

Truy cập trang [Releases Mới Nhất](../../releases/latest) để tải về gói cài đặt phù hợp với thiết bị của bạn:

### 🤖 Cho điện thoại Android (`.apk`)
1. Tải về file `MathAILab-v1.0.9.5.apk`.
2. Mở file APK trên điện thoại và chọn **Cài đặt**.
3. *(Nếu có cảnh báo bảo mật: Bật tùy chọn **Cho phép cài đặt ứng dụng từ nguồn không xác định**).*

### 💻 Cho máy tính (Windows / Web)
- Mở trực tiếp file `www/index.html` (hoặc `www/home.html`) trên mọi trình duyệt web hiện đại (Google Chrome, Edge, Cốc Cốc, Brave).
- Hoặc đóng gói thành ứng dụng desktop độc lập thông qua Electron.

---

## 🛠️ Hướng dẫn Phát triển & Build từ Mã nguồn

### Yêu cầu môi trường
- **Node.js**: Phiên bản 22.x LTS trở lên.
- **Android**: Android Studio & JDK 21 (Java 21 LTS).

### 1. Cài đặt phụ thuộc
```bash
git clone https://github.com/CrisDevil222/Math-AI-Lab.git
cd Math-AI-Lab
npm install
```

### 2. Cấu hình API Key AI (Tùy chọn)
Tạo file `www/config.js` từ mẫu:
```bash
cp www/config.example.js www/config.js
```
Điền API Key của bạn từ [Groq Console](https://console.groq.com/keys) vào `www/config.js`:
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
*(File `config.js` đã được `.gitignore` bảo vệ, đảm bảo an toàn tuyệt đối không bị lộ lên Git).*

### 3. Build cho Android
```bash
npx cap sync android
cd android
./gradlew assembleRelease
```
File APK Release sẽ được tạo tại: `android/app/build/outputs/apk/release/app-release.apk`.

---

## 📁 Cấu trúc Dự án

```
mathailab-mobile/
├── www/                         # Mã nguồn giao diện Web App & Thuật toán lõi
│   ├── index.html               # Trang chủ chính ASTRAL X, Lab Vật Lý & Tài liệu
│   ├── dothi2d.html             # Phân hệ Khảo sát Đồ thị 2D & Bất phương trình
│   ├── ungdunghinhhoc3d.html    # Phân hệ Hình học Không gian 3D & AI Chatbot
│   ├── settings.js              # Hệ thống cài đặt giao diện & đồ họa toàn diện
│   ├── config.example.js        # File cấu hình mẫu
│   └── config.js                # File cấu hình chứa API Key (bảo mật, không push git)
├── android/                     # Dự án Native Android (Capacitor)
├── capacitor.config.json        # Cấu hình Capacitor
└── package.json                 # Cấu hình dependencies npm
```

---

## 👥 Tác giả & Người đóng góp (Contributors)

Dự án **Math AI Lab** được khởi xướng, thiết kế và phát triển bởi:

<table align="center">
  <tr>
    <td align="center" width="33%">
      <a href="https://github.com/CrisDevil222">
        <img src="https://avatars.githubusercontent.com/u/196066229?v=4&s=100" width="96" height="96" alt="CrisDevil222" style="border-radius:50%;"/><br/>
        <b>Phạm Hoàng Sơn</b><br/>
        <sub>@CrisDevil222</sub>
      </a><br/>
      <sub>Mobile App (Android / Capacitor) · Cài đặt · CI/CD · Phát hành</sub>
    </td>
    <td align="center" width="33%">
      <a href="https://github.com/raidenbmei">
        <img src="https://avatars.githubusercontent.com/u/225247166?v=4&s=100" width="96" height="96" alt="raidenbmei" style="border-radius:50%;"/><br/>
        <b>Nguyễn Vĩnh Thiên</b><br/>
        <sub>@raidenbmei</sub>
      </a><br/>
      <sub>Hình học 3D · Đồ thị 2D · AI Groq</sub>
    </td>
    <td align="center" width="33%">
      <a href="https://github.com/RuidevCODEX">
        <img src="https://avatars.githubusercontent.com/u/265225560?v=4&s=100" width="96" height="96" alt="RuidevCODEX" style="border-radius:50%;"/><br/>
        <b>Phan Khánh Thông</b><br/>
        <sub>@RuidevCODEX</sub>
      </a><br/>
      <sub>Lab Vật Lý 10–12 · Mô phỏng thí nghiệm · Claude AI</sub>
    </td>
  </tr>
</table>

- **Nguyễn Vĩnh Thiên** ([@raidenbmei](https://github.com/raidenbmei))
  - *Ý tưởng thiết kế & Phát triển nhân thuật toán lõi Hình học Không gian 3D, Khảo sát Giải tích Đồ thị 2D, Tích hợp Trợ lý Trí tuệ Nhân tạo Groq AI*.

- **Phan Khánh Thông** ([@RuidevCODEX](https://github.com/RuidevCODEX))
  - *Ý tưởng thiết kế & Phát triển Lab Vật Lý, Mô phỏng thí nghiệm vật lý từ 10 đến 12, sử dụng Claude AI*.

- **Phạm Hoàng Sơn** ([@CrisDevil222](https://github.com/CrisDevil222))
  - *Kiến trúc & Tối ưu hóa nền tảng Ứng dụng Di động (Android APK / Capacitor), Hệ thống Cài đặt đa màn hình, Tự động hóa CI/CD, Đóng gói & Phát hành bản phát hành chính thức*.

---

## 📬 Liên hệ (Contact)

Mọi ý kiến đóng góp, báo lỗi hoặc đề xuất tính năng mới, vui lòng liên hệ nhóm phát triển qua:

- **GitHub Issues (Báo lỗi / Đề xuất)**: [Math-AI-Lab/issues](https://github.com/CrisDevil222/Math-AI-Lab/issues)
- **GitHub Repos & Nhóm phát triển**:
  - **Phạm Hoàng Sơn** (Phát hành & Mobile): [@CrisDevil222](https://github.com/CrisDevil222)
  - **Nguyễn Vĩnh Thiên** (Toán 2D/3D & AI): [@raidenbmei](https://github.com/raidenbmei)
  - **Phan Khánh Thông** (Lab Vật Lý 10–12): [@RuidevCODEX](https://github.com/RuidevCODEX) • `khanhthongphan388@gmail.com`

---

## 📄 Bản quyền & Giấy phép
Dự án được phân phối dưới giấy phép mã nguồn mở [MIT License](LICENSE). Mọi đóng góp (Pull Request, Báo lỗi Issue) từ cộng đồng đều được hoan nghênh nhiệt tình!
