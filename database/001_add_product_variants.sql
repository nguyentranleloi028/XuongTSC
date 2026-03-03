-- Migration: Thêm bảng biến thể sản phẩm (Product Variants)
-- Ngày tạo: 2024
-- Mô tả: Tạo bảng product_variants để lưu trữ các biến thể của sản phẩm
--         với các thuộc tính: color, size, price, price_sale, stock, sold

USE flower_ecommerce;

-- Tạo bảng biến thể sản phẩm (Product Variants)
CREATE TABLE IF NOT EXISTS product_variants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  color VARCHAR(100),
  size VARCHAR(100),
  price DECIMAL(10, 2) NOT NULL,
  price_sale DECIMAL(10, 2),
  stock INT DEFAULT 0,
  sold INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_product (product_id),
  INDEX idx_color (color),
  INDEX idx_size (size)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Thông báo hoàn thành
SELECT 'Migration completed: Bảng product_variants đã được tạo thành công!' AS message;

