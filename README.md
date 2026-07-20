📁 Profile Card · Neo-Brutalism
Một profile card cá tính, phá cách theo phong cách Neo-Brutalism – dành cho đội hình Lập trình Web – MHX UIT 2026.

![Neo-Brutalism](https://img.shields.io/badge/Neo--Brutalism-Design-000000?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML-5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS-3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Yes-00C853?style=for-the-badge)

## 📖 Mục lục

- [Tổng quan](#-tổng-quan)
- [Tính năng nổi bật](#-tính-năng-nổi-bật)
- [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Hướng dẫn cài đặt & sử dụng](#-hướng-dẫn-cài-đặt--sử-dụng)
- [Tùy chỉnh giao diện](#-tùy-chỉnh-giao-diện)
- [Hướng dẫn đóng góp](#-hướng-dẫn-đóng-góp)
- [Giấy phép](#-giấy-phép)
- [Liên hệ & tác giả](#-liên-hệ--tác-giả)

## 🎯 Tổng quan

**Profile Card · Neo-Brutalism** là một thành phần giao diện (UI component) được thiết kế theo trường phái **Neo-Brutalism** — sự kết hợp giữa tính thô mộc, mạnh mẽ của Brutalism với sự tươi mới, cá tính của thiết kế hiện đại.

Dự án được phát triển nhằm giới thiệu **Đội hình Lập trình Web – MHX UIT 2026** — nơi có Khóa học Lập trình Web cơ bản, Company Tour giúp khám phá môi trường doanh nghiệp, cùng các hoạt động dạy học cho các em nhỏ phối hợp với đội hình Vì Đàn Em.

Dự án được xây dựng dựa trên một **base template** (Tailwind CSS, tối giản) và được viết lại hoàn toàn bằng **HTML/CSS/JS thuần**, mở rộng thêm màu sắc, hiệu ứng chuyển động, tooltip, thông báo (notification) và phím tắt bàn phím.

> 💡 **Điểm đặc biệt:** Giao diện sử dụng hard shadow thay vì shadow mềm mại, viền đen đậm sắc nét, màu sắc tương phản mạnh và các hiệu ứng tương tác độc đáo – tất cả tạo nên một phong cách thiết kế khác biệt, đầy chất riêng.

## ✨ Tính năng nổi bật

### 🎨 Thiết kế

| Tính năng           | Mô tả                                                                               |
| ------------------- | ----------------------------------------------------------------------------------- |
| Hard Shadow System  | Shadow cứng, không mờ (`4px 4px 0px 0px #000`), tạo cảm giác thô ráp và mạnh mẽ     |
| Viền đen đậm        | `border: 2px–3px solid #000` cho toàn bộ thành phần                                 |
| Màu sắc tương phản  | Xanh dương điện `#3b82f6`, hồng neon `#ec4899`, vàng chanh `#fde047`, cam `#f97316` |
| Hình khối vuông vức | Bo góc nhỏ 4px–8px, giữ nguyên sự thô mộc                                           |
| Typography đậm dày  | Font **Lexend** với `font-weight: 800–900`, mang cảm giác poster                    |
| Block trang trí góc | Các khối màu ở góc card (`::before` / `::after`) tăng tính nhận diện                |

### 🖱️ Tương tác (Micro-interactions)

| Tương tác         | Hiệu ứng                                                        |
| ----------------- | --------------------------------------------------------------- |
| Hover card        | Dịch chuyển shadow và `transform (-2px, -2px)`                  |
| Hover button      | Shadow dịch chuyển, background đậm hơn                          |
| Active button     | Shadow biến mất, `transform (2px, 2px)` – cảm giác bấm thật tay |
| Hover icon        | Đổi màu nền sang xanh dương, stroke chuyển sang trắng           |
| Click avatar      | Xoay nhẹ và scale, hiển thị thông báo giới thiệu đội hình       |
| Click nút / icon  | Hiệu ứng nhấn (scale-down) + hiện toast notification tương ứng  |
| Tooltip Brutalist | Tooltip nền đen, chữ trắng, viền sắc nét                        |

### ♿ Accessibility

- Hỗ trợ `focus-visible` với outline màu hồng neon
- Tương thích với **High Contrast Mode** (`prefers-contrast: high`)
- Hỗ trợ **Reduce Motion** (`prefers-reduced-motion`)
- Các thuộc tính ARIA (`role`, `aria-label`, `aria-hidden`)

### 📱 Responsive

- Tối ưu trên mọi thiết bị: Desktop, Tablet, Mobile
- Breakpoints: `480px`, `360px`
- Tự động điều chỉnh kích thước font, padding, icon

### ⌨️ Keyboard Shortcuts

| Phím | Chức năng                     |
| ---- | ----------------------------- |
| `J`  | Kích hoạt nút "Tham gia ngay" |
| `K`  | Kích hoạt nút "Khám phá"      |

### 🔔 Hệ thống thông báo (Toast Notification)

Thông báo được tạo động bằng JavaScript, hiển thị ở giữa dưới màn hình, tự động biến mất sau 3 giây kèm hiệu ứng trượt + mờ dần — kích hoạt khi click avatar, nút hành động hoặc icon liên kết.

## 🛠 Công nghệ sử dụng

| Công nghệ         | Mô tả                                                               | Phiên bản |
| ----------------- | ------------------------------------------------------------------- | --------- |
| HTML5             | Cấu trúc semantic (`header`, `section`, `nav`, `footer`), chuẩn web | —         |
| CSS3              | Thiết kế giao diện, custom properties (`:root`), media queries      | —         |
| JavaScript (ES6+) | Tương tác người dùng, DOM manipulation, event handling              | ES6       |
| Google Fonts      | Font chữ **Lexend** (đậm, dày, ấn tượng)                            | —         |
| SVG               | Icon vector, sắc nét mọi độ phân giải                               | —         |

## 📂 Cấu trúc dự án

```
profile-card-neo-brutalism/
│
├── index.html      # File HTML chính – cấu trúc giao diện
├── style.css        # File CSS – toàn bộ thiết kế Neo-Brutalism
├── script.js         # File JavaScript – tất cả tương tác và logic
└── README.md        # Tài liệu hướng dẫn dự án (bạn đang đọc)
```

## 🚀 Hướng dẫn cài đặt & sử dụng

### Yêu cầu hệ thống

- Trình duyệt web hiện đại (Chrome, Firefox, Safari, Edge)
- Kết nối Internet (để tải Google Fonts)
- Trình soạn thảo mã nguồn (VS Code, Sublime Text, ...) – tùy chọn

### Cách chạy dự án

**Cách 1: Chạy trực tiếp (không cần cài đặt)**

1. Tải toàn bộ mã nguồn về máy (clone hoặc download ZIP)
2. Mở file `index.html` bằng trình duyệt web (double-click)
3. Tận hưởng giao diện Neo-Brutalism độc đáo!

**Cách 2: Sử dụng Live Server (khuyến nghị cho phát triển)**

```bash
# Clone dự án về máy
git clone https://github.com/your-username/profile-card-neo-brutalism.git

# Di chuyển vào thư mục dự án
cd profile-card-neo-brutalism

# Mở bằng VS Code
code .

# Cài extension Live Server (nếu chưa có)
# Nhấn chuột phải vào index.html > Open with Live Server
```

**Cách 3: Sử dụng các công cụ khác**

| Công cụ               | Lệnh / Cách dùng                                                |
| --------------------- | --------------------------------------------------------------- |
| Python                | `python -m http.server 8000` → truy cập `http://localhost:8000` |
| Node.js (http-server) | `npx http-server` → truy cập địa chỉ hiển thị                   |
| PHP                   | `php -S localhost:8000` → truy cập `http://localhost:8000`      |

## 🎨 Tùy chỉnh giao diện

Bạn có thể dễ dàng tùy chỉnh giao diện thông qua các biến CSS trong file `style.css`.

**Bảng màu**

```css
:root {
  /* Màu sắc chính */
  --color-primary: #3b82f6; /* Xanh dương điện */
  --color-secondary: #ec4899; /* Hồng neon */
  --color-surface-alt: #fde047; /* Vàng chanh */
  --color-accent: #f97316; /* Cam */
  --color-black: #000000; /* Đen tuyền */
  --color-white: #ffffff; /* Trắng tinh */

  /* Văn bản */
  --color-text-primary: #000000;
  --color-text-secondary: #1f2937;
  --color-text-muted: #4b5563;
}
```

**Hard Shadow**

```css
:root {
  --shadow-hard: 4px 4px 0px 0px #000000;
  --shadow-hard-card: 6px 6px 0px 0px #000000;
  --shadow-hard-hover: 2px 2px 0px 0px #000000;
  --shadow-hard-active: 0px 0px 0px 0px #000000;
}
```

**Border & Radius**

```css
:root {
  --border-thick: 2px solid #000000;
  --border-thick-alt: 3px solid #000000;
  --radius-card: 8px;
  --radius-avatar: 8px;
  --radius-button: 4px;
}
```

## 📦 Hướng dẫn đóng góp

Chúng tôi luôn hoan nghênh sự đóng góp từ cộng đồng! Dưới đây là các bước để tham gia:

**Quy trình đóng góp**

1. Fork dự án về tài khoản GitHub của bạn
2. Clone dự án về máy tính

```bash
git clone https://github.com/your-username/profile-card-neo-brutalism.git
```

3. Tạo nhánh mới cho tính năng/sửa lỗi của bạn

```bash
git checkout -b feature/ten-tinh-nang
```

4. Commit các thay đổi

```bash
git add .
git commit -m "Mô tả ngắn gọn về thay đổi"
```

5. Push lên nhánh của bạn

```bash
git push origin feature/ten-tinh-nang
```

6. Tạo Pull Request trên GitHub

**Các hướng phát triển tiềm năng**

- [ ] Hoàn thiện hiệu ứng animation ngẫu nhiên cho block màu trang trí (đã có khung sẵn trong `script.js`)
- [ ] Hỗ trợ Dark/Light mode toggle
- [ ] Tích hợp thêm nhiều icon SVG khác
- [ ] Thêm chế độ xem 3D / parallax
- [ ] Tối ưu performance và bundle size
- [ ] Viết unit tests cho JavaScript

## 📄 Giấy phép

Dự án này được phân phối dưới giấy phép **MIT License**. Bạn có thể tự do sử dụng, sao chép, sửa đổi, và phân phối dự án cho bất kỳ mục đích nào.

## 👤 Liên hệ & Tác giả

Dự án được thực hiện bởi: Châu Hoàng Thúc - Sinh viên Kỹ thuật phần mềm

**Đội hình Lập trình Web – MHX UIT 2026**

Vai trò: Senior Frontend Developer & UI/UX Designer

**Thông tin liên hệ:**

| Kênh        | Địa chỉ                          |
| ----------- | -------------------------------- |
| 📧 Email    | ltw@mhx.uit.edu.vn               |
| 🌐 Website  | https://mhx.uit.edu.vn           |
| 🐙 GitHub   | https://github.com/your-username |
| 📱 Facebook | https://facebook.com/mhx.uit     |

## 🙏 Lời cảm ơn

Cảm ơn bạn đã quan tâm đến dự án này! Hy vọng bạn có trải nghiệm thú vị với phong cách Neo-Brutalism và những hiệu ứng tương tác độc đáo.

⭐ Nếu bạn thấy dự án hữu ích, đừng quên cho chúng tôi một star trên GitHub nhé!

**Made with ❤️ by Đội hình Lập trình Web – MHX UIT 2026**
_"Học hỏi, trải nghiệm và lan tỏa giá trị"_

![License MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)
![Made with love](https://img.shields.io/badge/Made%20with-%E2%9D%A4-red?style=flat-square)
![Status Active](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)

> ⚠️ **Lưu ý:** Sau khi đẩy dự án lên GitHub, hãy thay `your-username/profile-card-neo-brutalism` ở toàn bộ badge phía trên (đầu file) bằng đường dẫn repo thật, và có thể thêm lại badge động dạng:
> `https://img.shields.io/github/stars/<user>/<repo>?style=social` — badge này **chỉ hiển thị đúng khi repo đã public trên GitHub**, nếu repo chưa tồn tại hoặc đang private, ảnh sẽ hiện lỗi/vỡ như bạn gặp.
