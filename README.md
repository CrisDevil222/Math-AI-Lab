# Math AI Lab 📐⚛️🤖

[![Release](https://img.shields.io/github/v/release/CrisDevil222/Math-AI-Lab?color=blue&label=Phi%C3%AAn%20b%E1%BA%A3n)](https://github.com/CrisDevil222/Math-AI-Lab/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Web%20%7C%20Windows-brightgreen)](https://github.com/CrisDevil222/Math-AI-Lab)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Math AI Lab** là ứng dụng hỗ trợ học tập và trực quan hóa **Toán học & Vật lý** tương tác đa nền tảng (**Android, Web, Windows**), tích hợp trợ lý AI.

---

## ✨ Tính năng chính

- **Trang chủ ASTRAL X & Lab Vật Lý** (`www/index.html`):
  - 36 mô phỏng thí nghiệm Vật lý 10–12 và mục *Vật lý trong thực tế*.
  - Kho tài liệu ôn tập, theo dõi giờ học, chuỗi ngày liên tiếp và nhiệm vụ hằng ngày.
  - Trợ lý AI Vật lý thời gian thực.
- **Khảo sát Đồ thị 2D** (`www/dothi2d.html`):
  - Vẽ đồ thị hàm số, đường thẳng/conic theo phương trình và bất phương trình miền nghiệm.
  - Cực trị động theo `m`, biện luận `y = k`, GTLN–GTNN, điểm uốn, tiệm cận và xuất ảnh PNG.
- **Hình học Không gian 3D** (`www/ungdunghinhhoc3d.html`):
  - Dựng đa diện, khối tròn xoay, khối cầu đặc, tâm đặc biệt tam giác và đường thẳng 3D theo phương trình.
  - Chế độ vẽ trên giấy (`Paper Mode`), hệ trục `Oxyz`, AI dựng hình và Chatbot.
- **Cài đặt đồng bộ & Cập nhật trong app** (`www/app-shell.js`, `www/settings.js`):
  - Phóng to/thu nhỏ trang chủ, độ phân giải đồ họa, tỷ lệ giao diện 2D/3D, chất lượng xuất ảnh và hướng xoay màn hình (*Tự động / Ngang / Dọc*).
  - Tự kiểm tra, báo chuông 🔔 và tải/cài đặt bản cập nhật APK trực tiếp trong ứng dụng.

---

## 📲 Cài đặt

- **Android (`.apk`)**: Tải bản mới nhất tại [Releases](https://github.com/CrisDevil222/Math-AI-Lab/releases/latest) (`MathAILab-v1.0.9.5.apk`). Từ bản `v1.0.9` trở đi có thể cập nhật trực tiếp trong app.
- **Web / Windows**: Mở trực tiếp file `www/index.html` trên trình duyệt.

---

## 🛠️ Build từ mã nguồn

Yêu cầu: **Node.js 22+**, **JDK 21**, Android SDK (Gradle 8.14.3).

```bash
git clone https://github.com/CrisDevil222/Math-AI-Lab.git
cd Math-AI-Lab
npm install
cp www/config.example.js www/config.js   # Điền API Key Groq nếu cần
npx cap sync android
cd android && ./gradlew assembleRelease
```

---

## 👥 Tác giả & Đóng góp

- **Nguyễn Vĩnh Thiên** ([@raidenbmei](https://github.com/raidenbmei))
  - *Ý tưởng thiết kế & Phát triển nhân thuật toán lõi Hình học Không gian 3D, Khảo sát Giải tích Đồ thị 2D, Tích hợp Trợ lý Trí tuệ Nhân tạo Groq AI*.
- **Phan Khánh Thông** ([@RuidevCODEX](https://github.com/RuidevCODEX))
  - *Ý tưởng thiết kế & Phát triển Lab Vật Lý, Mô phỏng thí nghiệm vật lý từ 10 đến 12, sử dụng Claude AI*.
- **Phạm Hoàng Sơn** ([@CrisDevil222](https://github.com/CrisDevil222))
  - *Kiến trúc & Tối ưu hóa nền tảng Ứng dụng Di động (Android APK / Capacitor), Hệ thống Cài đặt đồng bộ đa màn hình, Cập nhật trực tiếp trong app, Tự động hóa CI/CD, Đóng gói & Phát hành bản phát hành chính thức*.

---

## 📬 Liên hệ

- **Báo lỗi / Đề xuất**: [GitHub Issues](https://github.com/CrisDevil222/Math-AI-Lab/issues)
- **Nhóm phát triển**: [@CrisDevil222](https://github.com/CrisDevil222) · [@raidenbmei](https://github.com/raidenbmei) · [@RuidevCODEX](https://github.com/RuidevCODEX) (`khanhthongphan388@gmail.com`)

---

## 📄 Giấy phép

Phân phối theo giấy phép [MIT License](LICENSE).
