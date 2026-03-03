const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authenticate, authorize } = require('../middleware/auth');

// Public routes
router.get('/', productController.getAll);
router.get('/bestsellers', productController.getBestsellers);
router.get('/top10sold', productController.getTop10Sold);
router.get('/new-arrivals', productController.getNewArrivals);
router.get('/promotions', productController.getPromotions);
router.get('/:id', productController.getById);
router.get('/slug/:slug', productController.getBySlug);

// Protected routes (Admin only)
router.post('/', authenticate, authorize('admin'), productController.create);
router.put('/:id', authenticate, authorize('admin'), productController.update);
router.delete('/:id', authenticate, authorize('admin'), productController.delete);

module.exports = router;

