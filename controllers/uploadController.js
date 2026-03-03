const path = require('path');

// Upload single image
exports.uploadSingle = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Không có file được upload'
      });
    }

    const fileUrl = `/uploads/images/${req.file.filename}`;
    
    res.json({
      success: true,
      message: 'Upload hình ảnh thành công',
      data: {
        url: fileUrl,
        filename: req.file.filename,
        originalname: req.file.originalname,
        size: req.file.size
      }
    });
  } catch (error) {
    next(error);
  }
};

// Upload multiple images
exports.uploadMultiple = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Không có file được upload'
      });
    }

    const files = req.files.map(file => ({
      url: `/uploads/images/${file.filename}`,
      filename: file.filename,
      originalname: file.originalname,
      size: file.size
    }));
    
    res.json({
      success: true,
      message: `Upload ${files.length} hình ảnh thành công`,
      data: files
    });
  } catch (error) {
    next(error);
  }
};

// Delete image
exports.deleteImage = async (req, res, next) => {
  try {
    const fs = require('fs');
    const imagePath = path.join(__dirname, '../public', req.body.url);
    
    // Kiểm tra file có tồn tại không
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
      res.json({
        success: true,
        message: 'Xóa hình ảnh thành công'
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Không tìm thấy file'
      });
    }
  } catch (error) {
    next(error);
  }
};

