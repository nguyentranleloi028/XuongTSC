# 🌸 API Hệ thống Thương mại Điện tử Bán Hoa Tươi

Dự án Node.js với MySQL theo mô hình MVC cho hệ thống bán hoa tươi trực tuyến.

## 📋 Mục lục

- [Tính năng](#tính-năng)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cài đặt](#cài-đặt)
- [Cấu hình](#cấu-hình)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Admin Panel](#admin-panel)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)

## ✨ Tính năng

- ✅ Quản lý danh mục sản phẩm
- ✅ Quản lý sản phẩm (hoa tươi)
- ✅ Đăng ký/Đăng nhập người dùng
- ✅ Quản lý giỏ hàng
- ✅ Đặt hàng và quản lý đơn hàng
- ✅ Bình luận và đánh giá sản phẩm
- ✅ API bán chạy (Bestsellers)
- ✅ API sản phẩm mới (New Arrivals)
- ✅ API khuyến mãi (Promotions)
- ✅ API danh mục hot (Hot Categories)
- ✅ Quản lý banners
- ✅ Quản lý sliders
- ✅ Xác thực JWT
- ✅ Phân quyền Admin/Customer

## 🛠 Công nghệ sử dụng

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables

## 📦 Cài đặt

### 1. Clone repository và cài đặt dependencies

```bash
npm install
```

### 2. Cấu hình database

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Chỉnh sửa file `.env` với thông tin database của bạn:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=flower_ecommerce
DB_PORT=3306

JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d

PORT=3000
NODE_ENV=development
```

### 3. Tạo database

Chạy file SQL để tạo database và các bảng:

```bash
mysql -u root -p < database/schema.sql
```

Hoặc import file `database/schema.sql` vào MySQL bằng phpMyAdmin hoặc MySQL Workbench.

### 4. Chạy server

```bash
# Development mode (với nodemon)
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## 🎛 Admin Panel

Hệ thống có trang quản trị (Admin Panel) với giao diện web để quản lý các chức năng.

### Truy cập Admin Panel

1. Khởi động server
2. Truy cập: `http://localhost:3000/admin/login.html`
3. Đăng nhập với tài khoản có quyền **admin**

### Tạo tài khoản Admin

Bạn cần tạo tài khoản admin thông qua API hoặc database:

**Cách 1: Qua API (sau đó cập nhật role trong database)**
```bash
POST /api/auth/register
{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "password123",
  "role": "customer"
}
```

Sau đó cập nhật role trong database:
```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

**Cách 2: Trực tiếp trong database**
```sql
INSERT INTO users (name, email, password, role) 
VALUES ('Admin', 'admin@example.com', '$2a$10$...', 'admin');
```

### Tính năng Admin Panel

- ✅ **Quản lý Danh mục (Categories)**
  - Xem danh sách danh mục
  - Thêm/Sửa/Xóa danh mục
  - Đánh dấu danh mục hot
  - Quản lý trạng thái (active/inactive)

- ✅ **Quản lý Sản phẩm (Products)**
  - Xem danh sách sản phẩm
  - Thêm/Sửa/Xóa sản phẩm
  - Quản lý giá, tồn kho
  - Đánh dấu: Bán chạy, Mới về, Khuyến mãi
  - Upload nhiều hình ảnh
  - Quản lý trạng thái

- ✅ **Quản lý Sliders**
  - Xem danh sách sliders
  - Thêm/Sửa/Xóa slider
  - Quản lý thứ tự hiển thị
  - Quản lý trạng thái

### Các trang Admin

- `/admin/login.html` - Trang đăng nhập
- `/admin/dashboard.html` - Dashboard
- `/admin/categories.html` - Quản lý danh mục
- `/admin/products.html` - Quản lý sản phẩm
- `/admin/sliders.html` - Quản lý sliders

## 📁 Cấu trúc dự án

```
BE-NodeJS/
├── config/
│   └── database.js          # Cấu hình kết nối MySQL
├── controllers/             # Controllers (MVC)
│   ├── authController.js
│   ├── categoryController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── orderController.js
│   ├── commentController.js
│   ├── bannerController.js
│   └── sliderController.js
├── models/                  # Models (MVC)
│   ├── Category.js
│   ├── Product.js
│   ├── User.js
│   ├── Cart.js
│   ├── Order.js
│   ├── Comment.js
│   ├── Banner.js
│   └── Slider.js
├── routes/                  # Routes
│   ├── authRoutes.js
│   ├── categoryRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   ├── commentRoutes.js
│   ├── bannerRoutes.js
│   └── sliderRoutes.js
├── middleware/              # Middleware
│   ├── auth.js
│   └── errorHandler.js
├── database/
│   └── schema.sql           # Database schema
├── public/                  # Static files
│   └── admin/              # Admin Panel
│       ├── css/
│       │   └── admin.css
│       ├── js/
│       │   ├── api.js
│       │   ├── auth.js
│       │   ├── categories.js
│       │   ├── products.js
│       │   └── sliders.js
│       ├── login.html
│       ├── dashboard.html
│       ├── categories.html
│       ├── products.html
│       └── sliders.html
├── .env.example             # Example environment variables
├── .gitignore
├── package.json
├── server.js                # Entry point
└── README.md
```

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/profile` - Lấy thông tin profile (cần auth)

### Categories

- `GET /api/categories` - Lấy tất cả danh mục
- `GET /api/categories/hot` - Lấy danh mục hot ⭐
- `GET /api/categories/:id` - Lấy danh mục theo ID
- `GET /api/categories/slug/:slug` - Lấy danh mục theo slug
- `POST /api/categories` - Tạo danh mục (Admin)
- `PUT /api/categories/:id` - Cập nhật danh mục (Admin)
- `DELETE /api/categories/:id` - Xóa danh mục (Admin)

### Products

- `GET /api/products` - Lấy tất cả sản phẩm
- `GET /api/products/bestsellers` - Lấy sản phẩm bán chạy ⭐
- `GET /api/products/new-arrivals` - Lấy sản phẩm mới về ⭐
- `GET /api/products/promotions` - Lấy sản phẩm khuyến mãi ⭐
- `GET /api/products/:id` - Lấy sản phẩm theo ID
- `GET /api/products/slug/:slug` - Lấy sản phẩm theo slug
- `POST /api/products` - Tạo sản phẩm (Admin)
- `PUT /api/products/:id` - Cập nhật sản phẩm (Admin)
- `DELETE /api/products/:id` - Xóa sản phẩm (Admin)

### Cart

- `GET /api/cart` - Lấy giỏ hàng (cần auth)
- `POST /api/cart/add` - Thêm sản phẩm vào giỏ (cần auth)
- `PUT /api/cart/update` - Cập nhật số lượng (cần auth)
- `DELETE /api/cart/:productId` - Xóa sản phẩm khỏi giỏ (cần auth)
- `DELETE /api/cart` - Xóa toàn bộ giỏ hàng (cần auth)

### Orders

- `GET /api/orders` - Lấy danh sách đơn hàng (cần auth)
- `GET /api/orders/:id` - Lấy chi tiết đơn hàng (cần auth)
- `GET /api/orders/code/:orderCode` - Lấy đơn hàng theo mã (cần auth)
- `POST /api/orders` - Tạo đơn hàng (cần auth)
- `PUT /api/orders/:id` - Cập nhật đơn hàng (Admin)

### Comments

- `GET /api/comments` - Lấy tất cả bình luận
- `GET /api/comments/product/:productId` - Lấy bình luận theo sản phẩm
- `GET /api/comments/:id` - Lấy bình luận theo ID
- `POST /api/comments` - Tạo bình luận (cần auth)
- `PUT /api/comments/:id` - Cập nhật bình luận (cần auth)
- `DELETE /api/comments/:id` - Xóa bình luận (cần auth)
- `PUT /api/comments/:id/approve` - Duyệt bình luận (Admin)

### Banners

- `GET /api/banners` - Lấy tất cả banners
- `GET /api/banners/active` - Lấy banners đang active ⭐
- `GET /api/banners/:id` - Lấy banner theo ID
- `POST /api/banners` - Tạo banner (Admin)
- `PUT /api/banners/:id` - Cập nhật banner (Admin)
- `DELETE /api/banners/:id` - Xóa banner (Admin)

### Sliders

- `GET /api/sliders` - Lấy tất cả sliders
- `GET /api/sliders/active` - Lấy sliders đang active ⭐
- `GET /api/sliders/:id` - Lấy slider theo ID
- `POST /api/sliders` - Tạo slider (Admin)
- `PUT /api/sliders/:id` - Cập nhật slider (Admin)
- `DELETE /api/sliders/:id` - Xóa slider (Admin)

## 🗄 Database Schema

### Các bảng chính:

1. **categories** - Danh mục sản phẩm
2. **products** - Sản phẩm (hoa tươi)
3. **users** - Người dùng
4. **cart** - Giỏ hàng
5. **orders** - Đơn hàng
6. **order_items** - Chi tiết đơn hàng
7. **comments** - Bình luận/Đánh giá
8. **banners** - Banners quảng cáo
9. **sliders** - Sliders trang chủ

## 🔐 Authentication

API sử dụng JWT (JSON Web Token) để xác thực. Khi đăng nhập thành công, bạn sẽ nhận được token. Sử dụng token này trong header:

```
Authorization: Bearer <your_token>
```

## 📝 Ghi chú

- Tất cả các API đặc biệt (bán chạy, mới về, khuyến mãi, danh mục hot, banners, sliders) đã được triển khai
- Mô hình MVC được áp dụng đầy đủ
- Hệ thống phân quyền Admin/Customer
- Admin Panel với giao diện web đầy đủ chức năng CRUD
- Xử lý lỗi toàn diện
- Validation cơ bản

## 👨‍💻 Tác giả

Dự án được phát triển với Node.js và MySQL.

## 📄 License

ISC

