const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/bannerController');
const { authenticate, authorize } = require('../middleware/auth');

// Public routes
router.get('/active', bannerController.getActive);
router.get('/', bannerController.getAll);
router.get('/:id', bannerController.getById);

// Protected routes (Admin only)
router.post('/', authenticate, authorize('admin'), bannerController.create);
router.put('/:id', authenticate, authorize('admin'), bannerController.update);
router.delete('/:id', authenticate, authorize('admin'), bannerController.delete);

module.exports = router;

