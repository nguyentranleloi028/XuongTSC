const express = require('express');
const router = express.Router();
const sliderController = require('../controllers/sliderController');
const { authenticate, authorize } = require('../middleware/auth');

// Public routes
router.get('/active', sliderController.getActive);
router.get('/', sliderController.getAll);
router.get('/:id', sliderController.getById);

// Protected routes (Admin only)
router.post('/', authenticate, authorize('admin'), sliderController.create);
router.put('/:id', authenticate, authorize('admin'), sliderController.update);
router.delete('/:id', authenticate, authorize('admin'), sliderController.delete);

module.exports = router;

