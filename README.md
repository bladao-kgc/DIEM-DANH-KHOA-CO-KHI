# 📚 Điểm danh & Chấm điểm — Khoa Cơ khí

Hệ thống web **điểm danh và chấm điểm kiểm tra** dành cho **giáo viên**, **sinh viên** và **quản trị**, giao diện màu chủ đạo **xanh lá + trắng**, chữ đổi màu **đen / đỏ / vàng** theo mức cảnh báo.

> **Công nghệ:** Node.js (API + SQLite) · React 19 · Vite · Tailwind CSS 4 · shadcn/ui style (CVA + Radix pattern) · SheetJS (đọc Excel)

---

## ✨ Tính năng chính

| Vai trò | Quyền hạn |
|---|---|
| **Quản trị** | Toàn quyền; cấp tài khoản **admin / giáo viên / sinh viên**; cấu hình tỷ lệ vắng, trọng số điểm; sao lưu & khôi phục CSDL; xem nhật ký. |
| **Giáo viên** | Tạo lớp (tay hoặc **từ file**), nhập danh sách SV từ **Excel / CSV / TXT**, thêm buổi định kỳ, điểm danh, ghi vi phạm, chấm điểm, cấp tài khoản SV. |
| **Sinh viên** | Đăng nhập bằng mã SV (do giáo viên cấp), xem lịch sử điểm danh, điểm kiểm tra, vi phạm và điểm tác phong của bản thân. |

### Điểm tác phong (tự động)
- Điểm khởi điểm **10**, trừ dần theo quy định:

| Loại | Điểm |
|---|---|
| Vắng không phép (**V**) | −1.0 |
| Vắng có phép (**P**) | −0.5 |
| Vi phạm khác (dép, trễ, xem điện thoại, chơi game…) | −0.5 |
| Buộc học lại | −2.0 |
| Phát biểu / dọn vệ sinh | +0.5 |

- Màu hiển thị: **xanh** ≥ 6.5 · **vàng** 5–6.5 · **đỏ** < 5 · **đỏ đậm** khi vượt tỷ lệ vắng cho phép (mặc định 20%).

### Điểm học phần
`Điểm = tổng(điểm × trọng số) / tổng trọng số` — trọng số mặc định: Thường xuyên 20% · Giữa kỳ 30% · Cuối kỳ 50%.

---

## 🚀 Cài đặt & chạy

**Yêu cầu:** Node.js ≥ 22.5 (dùng `node:sqlite` có sẵn, không cần cài database).

```bash
npm install
npm run build      # build giao diện vào thư mục dist/
npm start          # build + chạy server
# hoặc chỉ chạy server khi đã build:
node server.js
```

Mở trình duyệt: **http://localhost:3100**

### Chế độ phát triển (hot-reload giao diện)
```bash
# Cửa sổ 1 — API + DB
node server.js
# Cửa sổ 2 — Vite dev server (proxy /api sang :3100)
npm run dev
```

---

## 🔑 Tài khoản mặc định

| Vai trò | Tên đăng nhập | Mật khẩu |
|---|---|---|
| Quản trị | `admin` | `Admin@123` (nên đổi ngay) |
| Giáo viên (mẫu) | `gv.anh` | `Gv@123456` |
| Sinh viên (mẫu) | `CK24OT3301` | `123456` |

> Mật khẩu SV mặc định khi giáo viên cấp tài khoản: **123456** (cấu hình qua `STUDENT_PASSWORD` trong `.env`).

---

## ⚙️ Cấu hình (`.env`)

```ini
PORT=3100
HOST=0.0.0.0
STUDENT_PASSWORD=123456
ADMIN_PASSWORD=Admin@123
```

---

## 📥 Nhập danh sách sinh viên từ file

Hỗ trợ **Excel (.xlsx/.xls)** và **CSV/TXT** (phẩy, chấm phẩy hoặc tab). Cột tối thiểu:

| Mã SV | Họ tên | Ngày sinh |
|---|---|---|
| CK24OT3301 | Lê Hùng Anh | 10/04/2009 |

- Ngày sinh **dd/mm/yyyy** (tự nhận diện cả `yyyy-mm-dd` và số serial Excel).
- Giáo viên có thể **tạo lớp mới + nhập danh sách trong một bước** (nút **“Tạo lớp bằng file”**).
- Hệ thống tự cấp tài khoản đăng nhập cho từng sinh viên sau khi nhập.
- Có thể sửa trực tiếp ô trong bảng xem trước trước khi lưu.

---

## 🌐 Truy cập trong mạng WLAN

Server lắng nghe `0.0.0.0`, nên điện thoại cùng Wi-Fi có thể vào bằng `http://<IP-máy-tính>:3100`.
Nếu Windows Firewall chặn, mở cổng bằng PowerShell **quyền Administrator**:

```powershell
New-NetFirewallRule -DisplayName "Web Diem Danh (3100)" -Direction Inbound -Protocol TCP -LocalPort 3100 -Action Allow -Profile Private
```

Lấy IP máy: `Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' }`

---

## 🗂️ Cấu trúc dự án

```
web-diem-danh/
├─ server.js                 # HTTP server + API (Node thuần + SQLite)
├─ seed.js                   # Dữ liệu mẫu (17 SV, 14 buổi, 4 đầu điểm)
├─ index.html                # HTML gốc của Vite
├─ vite.config.js            # Alias @ → /src, proxy /api
├─ data/
│  └─ diemdanh.db            # CSDL SQLite (không đưa lên git)
└─ src/
   ├─ main.jsx  ·  App.jsx   # Khởi động + định tuyến hash
   ├─ index.css              # Tailwind + design tokens
   ├─ lib/                   # api client, utils, đọc file Excel/CSV
   ├─ context/AuthContext.jsx
   ├─ components/
   │  ├─ AppShell.jsx        # Sidebar + thanh di động
   │  ├─ ImportStudentsModal.jsx
   │  └─ ui/                 # Button, Card, Input, Modal, Toast, Tabs…
   └─ pages/
      ├─ Login.jsx
      ├─ ClassesPage.jsx
      ├─ StudentPage.jsx
      ├─ class/              # Điểm danh · Tác phong · Điểm thi · Tài khoản SV
      └─ admin/              # Tổng quan · Tài khoản · Giáo viên · Cấu hình · Nhật ký
```

---

## 🔒 Ghi chú bảo mật

- Mật khẩu băm bằng **scrypt**; phiên đăng nhập dùng **HMAC-signed token** trong cookie `HttpOnly`.
- **Dữ liệu thật** (thư mục `data/`, `.env`) đã được đưa vào `.gitignore` — **không** tự đẩy lên GitHub.
- Nên đổi mật khẩu `admin` ngay sau khi triển khai và bật **HTTPS** nếu mở ra Internet.

---

## 📸 Giao diện

Chủ đề xanh lá chủ đạo, thẻ trắng, bo góc mềm; cột mốc điểm 10 tác phong, ma trận điểm danh cuộn được, cảnh báo đỏ/vàng theo tỷ lệ vắng.
