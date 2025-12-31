const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticate, authorize } = require('../middleware/auth');

// Public routes
router.get('/product/:productId', commentController.getByProductId);
router.get('/', commentController.getAll);
router.get('/:id', commentController.getById);

// Protected routes
router.post('/', authenticate, commentController.create);
router.put('/:id', authenticate, commentController.update);
router.delete('/:id', authenticate, commentController.delete);
router.put('/:id/approve', authenticate, authorize('admin'), commentController.approve);

module.exports = router;

