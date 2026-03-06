# Frontend Vue

Ứng dụng frontend điểm danh, xây dựng bằng **Vue 3** và **Vite**. Giao diện gồm Dashboard, điểm danh (có camera) và lịch sử.

## Công nghệ

- **Vue 3** – framework giao diện
- **Vite** – build tool và dev server
- **Vue Router** – điều hướng (trong `src/router/`)
- **Pinia/Vuex** – quản lý trạng thái (trong `src/store/`)

## Yêu cầu

- **Node.js** (phiên bản 18 trở lên khuyến nghị)
- **npm** hoặc **yarn** / **pnpm**

## Cài đặt thư viện

Mở terminal tại thư mục dự án và chạy:

```bash
npm install
```

Hoặc dùng yarn:

```bash
yarn install
```

Hoặc pnpm:

```bash
pnpm install
```

## Cấu hình môi trường

1. Tạo hoặc chỉnh file **`.env`** ở thư mục gốc.
2. Thêm URL Backend Python (ví dụ):

```env
VITE_API_URL=http://localhost:8000
```

Ứng dụng dùng biến `VITE_API_URL` để gọi API (axios) tới Backend.

## Lệnh chạy

| Lệnh | Mô tả |
|------|--------|
| `npm run dev` | Chạy máy chủ phát triển (thường tại http://localhost:5173) |
| `npm run build` | Build dự án ra thư mục `dist/` |
| `npm run preview` | Chạy xem trước bản build (sau khi đã `npm run build`) |

### Chạy chế độ phát triển

```bash
npm run dev
```

Sau đó mở trình duyệt tại địa chỉ hiển thị trong terminal (mặc định thường là http://localhost:5173).

### Build để triển khai

```bash
npm run build
```

File tĩnh sẽ nằm trong thư mục **`dist/`**. Đưa thư mục này lên web server (Nginx, Apache, Vercel, Netlify, …) để chạy production.

## Cấu trúc dự án (tóm tắt)

- **`src/api/`** – Gọi API tới Backend (axios), ví dụ `attendance.js`
- **`src/components/`** – Component dùng chung (ví dụ `CameraFeed.vue`)
- **`src/views/`** – Các trang: Dashboard, Attendance, History
- **`src/layouts/`** – Khung giao diện (Sidebar, Navbar)
- **`src/router/`** – Cấu hình Vue Router
- **`src/store/`** – Store Pinia/Vuex
- **`public/`** – File tĩnh (favicon, …)
