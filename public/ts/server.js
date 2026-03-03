const express = require('express');
const path = require('path');
const app = express();
const PORT = 5000; // Bạn có thể đổi cổng khác nếu muốn

// Cấu hình để phục vụ file tĩnh (CSS, JS, Hình ảnh)
app.use(express.static(__dirname));

// Điều hướng trang chủ trả về file index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});

