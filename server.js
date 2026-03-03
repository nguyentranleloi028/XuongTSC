const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const db = require("./config/database.js");
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const commentRoutes = require('./routes/commentRoutes');
const bannerRoutes = require('./routes/bannerRoutes');
const sliderRoutes = require('./routes/sliderRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API Hệ thống thương mại điện tử bán hoa tươi',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      categories: '/api/categories',
      products: '/api/products',
      cart: '/api/cart',
      orders: '/api/orders',
      comments: '/api/comments',
      banners: '/api/banners',
      sliders: '/api/sliders'
    }
  });
});

/* ---------------- PAGE ROUTES ---------------- */

// Trang home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin', 'home.html'));
});

// Admin pages
app.get('/admin/:page', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin', req.params.page));
});

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/sliders', sliderRoutes);
app.use('/api/upload', uploadRoutes);

// Error handler
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy route'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;

