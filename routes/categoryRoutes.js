const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { authenticate, authorize } = require('../middleware/auth');

// Public routes
router.get('/', categoryController.getAll);
router.get('/hot', categoryController.getHotCategories);
router.get('/:id', categoryController.getById);
router.get('/slug/:slug', categoryController.getBySlug);

// Protected routes (Admin only)
router.post('/', authenticate, authorize('admin'), categoryController.create);
router.put('/:id', authenticate, authorize('admin'), categoryController.update);
router.delete('/:id', authenticate, authorize('admin'), categoryController.delete);

module.exports = router;

