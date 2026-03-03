-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th1 07, 2026 lúc 02:12 AM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `flower_ecommerce`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `banners`
--

CREATE TABLE `banners` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `image` varchar(500) NOT NULL,
  `link` varchar(500) DEFAULT NULL,
  `position` enum('home','category','product') DEFAULT 'home',
  `order_index` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart`
--

CREATE TABLE `cart` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(500) DEFAULT NULL,
  `is_hot` tinyint(1) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `image`, `is_hot`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Hoa sinh nhật', 'hoa-sinh-nhat', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(2, 'Hoa khai trương', 'hoa-khai-truong', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(3, 'Hoa chia buồn', 'hoa-chia-buon', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(4, 'Bó hoa tươi', 'bo-hoa-tuoi', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(5, 'Giỏ hoa cao cấp', 'gio-hoa-cao-cap', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(6, 'Chậu lan hồ điệp', 'chau-lan-ho-diep', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(7, 'Hoa sáp thơm', 'hoa-sap-thom', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(8, 'Quà tặng kèm', 'qua-tang-kem', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(9, 'Sức khỏe & Sắc đẹp', 'suc-khoe-sac-dep', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(10, 'Gia dụng thông minh', 'gia-dung-thong-minh', NULL, NULL, 0, 'active', '2026-01-06 13:38:02', '2026-01-06 13:38:02'),
(11, 'Hoa từ tâm', 'hoa-tu-tam', NULL, NULL, 0, 'active', '2026-01-06 14:09:18', '2026-01-06 14:09:18'),
(12, 'Hoa mừng ngày 20/11', 'hoa-mung-ngay-20-11', NULL, NULL, 0, 'active', '2026-01-06 15:04:59', '2026-01-06 15:04:59');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `comments`
--

CREATE TABLE `comments` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `content` text NOT NULL,
  `status` enum('approved','pending','rejected') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `order_code` varchar(50) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `shipping_address` text NOT NULL,
  `shipping_phone` varchar(20) NOT NULL,
  `shipping_name` varchar(255) NOT NULL,
  `payment_method` enum('cod','banking','momo') DEFAULT 'cod',
  `payment_status` enum('pending','paid','failed') DEFAULT 'pending',
  `order_status` enum('pending','processing','shipped','delivered','cancelled') DEFAULT 'pending',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `product_price` decimal(10,2) NOT NULL,
  `quantity` int(11) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `sale_price` decimal(10,2) DEFAULT NULL,
  `images` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`images`)),
  `stock` int(11) DEFAULT 0,
  `sold` int(11) NOT NULL DEFAULT 0,
  `is_new` tinyint(1) DEFAULT 0,
  `is_bestseller` tinyint(1) DEFAULT 0,
  `is_promotion` tinyint(1) DEFAULT 0,
  `promotion_percent` int(11) DEFAULT 0,
  `rating` decimal(3,2) DEFAULT 0.00,
  `total_reviews` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`id`, `category_id`, `name`, `slug`, `description`, `price`, `sale_price`, `images`, `stock`, `sold`, `is_new`, `is_bestseller`, `is_promotion`, `promotion_percent`, `rating`, `total_reviews`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'Bó Hoa Hồng Đỏ Tình Yêu', 'bo-hoa-hong-do-tinh-yeu', NULL, 550000.00, NULL, NULL, 0, 255, 0, 1, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:57'),
(2, 1, 'Bó Hoa Hướng Dương Nắng Mai', 'bo-hoa-huong-duong-nang-mai', NULL, 450000.00, NULL, NULL, 0, 22, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(3, 1, 'Hộp Hoa Baby Trắng Tinh Khôi', 'hop-hoa-baby-trang-tinh-khoi', NULL, 350000.00, NULL, NULL, 0, 25, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(4, 1, 'Bó Hoa Tulip Hà Lan', 'bo-hoa-tulip-ha-lan', NULL, 850000.00, NULL, NULL, 0, 47, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(5, 1, 'Giỏ Hoa Hồng Pink Ohara', 'gio-hoa-hong-pink-ohara', NULL, 1200000.00, NULL, NULL, 0, 61, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(6, 2, 'Lẵng Hoa Khai Trương Thịnh Vượng', 'lang-hoa-khai-truong-thinh-vuong', NULL, 1500000.00, NULL, NULL, 0, 65, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(7, 2, 'Kệ Hoa Chúc Mừng Thành Công', 'ke-hoa-chuc-mung-thanh-cong', NULL, 2000000.00, NULL, NULL, 0, 42, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(8, 2, 'Giỏ Hoa Đồng Tiền May Mắn', 'gio-hoa-dong-tien-may-man', NULL, 600000.00, NULL, NULL, 0, 97, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(9, 2, 'Bình Hoa Ly Vàng Sang Trọng', 'binh-hoa-ly-vang-sang-trong', NULL, 950000.00, NULL, NULL, 0, 74, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(10, 2, 'Chậu Cây Kim Ngân Để Bàn', 'chau-cay-kim-ngan-de-ban', NULL, 300000.00, NULL, NULL, 0, 69, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(11, 3, 'Chậu Lan Hồ Điệp Trắng 5 Cành', 'chau-lan-ho-diep-trang-5-canh', NULL, 1250000.00, NULL, NULL, 0, 22, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(12, 3, 'Chậu Lan Hồ Điệp Tím Thủy Chung', 'chau-lan-ho-diep-tim-thuy-chung', NULL, 1300000.00, NULL, NULL, 0, 76, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(13, 3, 'Lan Hồ Điệp Vàng Hoàng Kim', 'lan-ho-diep-vang-hoang-kim', NULL, 1500000.00, NULL, NULL, 0, 34, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(14, 3, 'Combo Lan Hồ Điệp Đa Sắc', 'combo-lan-ho-diep-da-sac', NULL, 3500000.00, NULL, NULL, 0, 20, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(15, 3, 'Mini Orchid Đặt Kệ Sách', 'mini-orchid-dat-ke-sach', NULL, 450000.00, NULL, NULL, 0, 80, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(16, 4, 'Bó Hoa Cúc Tana Nhỏ Xinh', 'bo-hoa-cuc-tana-nho-xinh', NULL, 280000.00, NULL, NULL, 0, 60, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(17, 4, 'Hoa Thạch Thảo Tím Mộng Mơ', 'hoa-thach-thao-tim-mong-mo', NULL, 200000.00, NULL, NULL, 0, 49, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(18, 4, 'Bó Hoa Sao Tím Nhẹ Nhàng', 'bo-hoa-sao-tim-nhe-nhang', NULL, 150000.00, NULL, NULL, 0, 58, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(19, 4, 'Hoa Cúc Họa Mi Xuống Phố', 'hoa-cuc-hoa-mi-xuong-pho', NULL, 320000.00, NULL, NULL, 0, 39, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(20, 4, 'Bó Hoa Cẩm Tú Cầu Xanh', 'bo-hoa-cam-tu-cau-xanh', NULL, 400000.00, NULL, NULL, 0, 14, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(21, 5, 'Hộp Hoa Hồng Sáp 99 Bông', 'hop-hoa-hong-sap-99-bong', NULL, 750000.00, NULL, NULL, 0, 36, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(22, 5, 'Bó Hoa Gấu Bông Đáng Yêu', 'bo-hoa-gau-bong-dang-yeu', NULL, 350000.00, NULL, NULL, 0, 34, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(23, 5, 'Hoa Hồng Vĩnh Cửu Trong Thủy Tinh', 'hoa-hong-vinh-cuu-trong-thuy-tinh', NULL, 550000.00, NULL, NULL, 0, 53, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(24, 5, 'Hộp Quà Hoa Sáp Và Son', 'hop-qua-hoa-sap-va-son', NULL, 900000.00, NULL, NULL, 0, 65, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(25, 5, 'Bó Hoa Tiền Polyme Độc Đáo', 'bo-hoa-tien-polyme-doc-dao', NULL, 1000000.00, NULL, NULL, 0, 62, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(26, 6, 'Vòng Hoa Chia Buồn Thành Kính', 'vong-hoa-chia-buon-thanh-kinh', NULL, 1200000.00, NULL, NULL, 0, 16, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(27, 6, 'Kệ Hoa Tang Lễ Trang Nghiêm', 'ke-hoa-tang-le-trang-nghiem', NULL, 1800000.00, NULL, NULL, 0, 67, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(28, 6, 'Lẵng Hoa Huệ Trắng Chia Ly', 'lang-hoa-hue-trang-chia-ly', NULL, 900000.00, NULL, NULL, 0, 94, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(29, 6, 'Giỏ Hoa Cúc Trắng Thành Tâm', 'gio-hoa-cuc-trang-thanh-tam', NULL, 500000.00, NULL, NULL, 0, 76, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(30, 6, 'Bình Hoa Lan Trắng Tiễn Biệt', 'binh-hoa-lan-trang-tien-biet', NULL, 1100000.00, NULL, NULL, 0, 92, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(31, 7, 'Bình Hoa Sen Đá Để Bàn', 'binh-hoa-sen-da-de-ban', NULL, 250000.00, NULL, NULL, 0, 37, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(32, 7, 'Tiểu Cảnh Terrarium Mini', 'tieu-canh-terrarium-mini', NULL, 450000.00, NULL, NULL, 0, 84, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(33, 7, 'Cây Xương Rồng Tai Thỏ', 'cay-xuong-rong-tai-tho', NULL, 180000.00, NULL, NULL, 0, 26, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(34, 7, 'Chậu Sen Đá Mix Màu', 'chau-sen-da-mix-mau', NULL, 350000.00, NULL, NULL, 0, 49, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(35, 7, 'Sen Đá Đô La Hồng', 'sen-da-do-la-hong', NULL, 220000.00, NULL, NULL, 0, 66, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(36, 8, 'Bó Hoa Cưới Cầm Tay Cô Dâu', 'bo-hoa-cuoi-cam-tay-co-dau', NULL, 850000.00, NULL, NULL, 0, 85, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(37, 8, 'Hoa Cài Áo Chú Rể', 'hoa-cai-ao-chu-re', NULL, 100000.00, NULL, NULL, 0, 36, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(38, 8, 'Trang Trí Xe Hoa Cưới', 'trang-tri-xe-hoa-cuoi', NULL, 2500000.00, NULL, NULL, 0, 95, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(39, 8, 'Cổng Hoa Cưới Tươi Tắn', 'cong-hoa-cuoi-tuoi-tan', NULL, 5000000.00, NULL, NULL, 0, 84, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(40, 8, 'Hoa Bàn Tiệc Đám Cưới', 'hoa-ban-tiec-dam-cuoi', NULL, 450000.00, NULL, NULL, 0, 35, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(41, 9, 'Hộp Hoa Hồng Juliet Quý Phái', 'hop-hoa-hong-juliet-quy-phai', NULL, 1350000.00, NULL, NULL, 0, 98, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(42, 9, 'Bó Hoa Mẫu Đơn Nhập Khẩu', 'bo-hoa-mau-don-nhap-khau', NULL, 2500000.00, NULL, NULL, 0, 99, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(43, 9, 'Bình Hoa Cẩm Tú Cầu Nhật', 'binh-hoa-cam-tu-cau-nhat', NULL, 1800000.00, NULL, NULL, 0, 12, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(44, 9, 'Bó Hoa Linh Lan Quý Tộc', 'bo-hoa-linh-lan-quy-toc', NULL, 3000000.00, NULL, NULL, 0, 26, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(45, 9, 'Giỏ Hoa Protea Nam Phi', 'gio-hoa-protea-nam-phi', NULL, 2200000.00, NULL, NULL, 0, 84, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(46, 10, 'Thiệp Chúc Mừng Handmade', 'thiep-chuc-mung-handmade', NULL, 30000.00, NULL, NULL, 0, 58, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(47, 10, 'Gấu Bông Teddy Size M', 'gau-bong-teddy-size-m', NULL, 250000.00, NULL, NULL, 0, 28, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(48, 10, 'Hộp Socola Trái Tim', 'hop-socola-trai-tim', NULL, 450000.00, NULL, NULL, 0, 49, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(49, 10, 'Bánh Kem Sinh Nhật Mini', 'banh-kem-sinh-nhat-mini', NULL, 350000.00, NULL, NULL, 0, 59, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(50, 10, 'Nến Thơm Tinh Dầu Cao Cấp', 'nen-thom-tinh-dau-cao-cap', NULL, 280000.00, NULL, NULL, 0, 50, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 13:44:11', '2026-01-06 13:56:18'),
(52, 1, 'Bó hoa cưới loa kèn', 'bo-hoa-cuoi-loa-ken', NULL, 500000.00, 450000.00, '[]', 0, 0, 0, 0, 0, 0, 0.00, 0, 'active', '2026-01-06 14:23:31', '2026-01-06 14:24:09'),
(53, 4, 'Bó hoa cô dâu GenZ', 'bo-hoa-co-dau-genz', 'Loa kèn, Lan', 500000.00, 450000.00, '[\"/uploads/images/Hoa-cuoi-hoa-loa-ken-1-1767746815276-320178470.webp\"]', 20, 0, 1, 0, 0, 0, 0.00, 0, 'active', '2026-01-07 00:46:55', '2026-01-07 00:46:55'),
(54, 4, 'Bó hoa cô dâu GenZ Loa kèn các loại', 'bo-hoa-co-dau-genz-loa-ken-cac-loai', '2 loại', 600000.00, 500000.00, '[\"/uploads/images/bo-hoa-cuoi-loa-ken-1-1767746901747-45009457.jpg\",\"/uploads/images/Hoa-cuoi-hoa-loa-ken-3-1767746901748-321630959.webp\",\"/uploads/images/Hoa-cuoi-hoa-loa-ken-2-1767746901748-457324764.webp\"]', 10, 0, 1, 0, 0, 0, 0.00, 0, 'active', '2026-01-07 00:48:21', '2026-01-07 00:48:21');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_variants`
--

CREATE TABLE `product_variants` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `color` varchar(100) DEFAULT NULL,
  `size` varchar(100) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `price_sale` decimal(10,2) DEFAULT NULL,
  `stock` int(11) DEFAULT 0,
  `sold` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `sliders`
--

CREATE TABLE `sliders` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `image` varchar(500) NOT NULL,
  `link` varchar(500) DEFAULT NULL,
  `order_index` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `role` enum('admin','customer') DEFAULT 'customer',
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `phone`, `address`, `role`, `status`, `created_at`, `updated_at`) VALUES
(4, 'Tran Ba Ho', 'tranbaho@gmail.com', '$2a$10$0zO6R5xjuTDC.aqlHo.HWOZGy.DVxFht90zHTBYsth/.6YwmhxDhy', NULL, NULL, 'admin', 'active', '2025-12-31 14:26:38', '2025-12-31 14:27:09'),
(5, 'Tran Tường', 'tuong@gmail.com', '$2a$10$V2DbWcf1q22EgOrL1UViKum6pRn/UjogUtip2u5qkhMgkuLSOhvXC', NULL, NULL, 'customer', 'active', '2025-12-31 14:31:09', '2025-12-31 14:31:09'),
(6, 'hotran', 'hotb@fpt.edu.vn', '$2a$12$uwAkbuoxvg9nQuLGNAUduuNLRt1Q50uwmpGkibZ6SverzIDKSzJBa', NULL, NULL, 'admin', 'active', '2026-01-06 14:54:45', '2026-01-06 14:54:45'),
(7, 'HOTB', 'hotb2@fe.edu.vn', '$2a$12$q30vnxxSUwdJNJQ9sxI0vO3GIafOJoeR0YJ8rGyyfo2ERmDLMXjFi', NULL, NULL, 'admin', 'active', '2026-01-06 14:57:57', '2026-01-06 14:57:57');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `banners`
--
ALTER TABLE `banners`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_position` (`position`);

--
-- Chỉ mục cho bảng `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_product` (`user_id`,`product_id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `idx_user` (`user_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Chỉ mục cho bảng `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_product` (`product_id`),
  ADD KEY `idx_user` (`user_id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `order_code` (`order_code`),
  ADD KEY `idx_user` (`user_id`),
  ADD KEY `idx_order_code` (`order_code`),
  ADD KEY `idx_status` (`order_status`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `idx_order` (`order_id`);

--
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `idx_category` (`category_id`),
  ADD KEY `idx_bestseller` (`is_bestseller`),
  ADD KEY `idx_new` (`is_new`),
  ADD KEY `idx_promotion` (`is_promotion`);

--
-- Chỉ mục cho bảng `product_variants`
--
ALTER TABLE `product_variants`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_product` (`product_id`),
  ADD KEY `idx_color` (`color`),
  ADD KEY `idx_size` (`size`);

--
-- Chỉ mục cho bảng `sliders`
--
ALTER TABLE `sliders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_status` (`status`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_email` (`email`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `banners`
--
ALTER TABLE `banners`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `cart`
--
ALTER TABLE `cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT cho bảng `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT cho bảng `product_variants`
--
ALTER TABLE `product_variants`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `sliders`
--
ALTER TABLE `sliders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `cart`
--
ALTER TABLE `cart`
  ADD CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `product_variants`
--
ALTER TABLE `product_variants`
  ADD CONSTRAINT `product_variants_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
