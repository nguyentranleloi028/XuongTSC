const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const upload = require('../middleware/upload');
const { authenticate, authorize } = require('../middleware/auth');

// Upload single image (Admin only)
router.post('/single', authenticate, authorize('admin'), upload.single('image'), uploadController.uploadSingle);

// Upload multiple images (Admin only)
router.post('/multiple', authenticate, authorize('admin'), upload.array('images', 10), uploadController.uploadMultiple);

// Delete image (Admin only)
router.delete('/image', authenticate, authorize('admin'), uploadController.deleteImage);

module.exports = router;

