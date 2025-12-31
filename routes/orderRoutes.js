const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticate, authorize } = require('../middleware/auth');

// All order routes require authentication
router.use(authenticate);

router.get('/', orderController.getAll);
router.get('/code/:orderCode', orderController.getByOrderCode);
router.get('/:id', orderController.getById);
router.post('/', orderController.create);
router.put('/:id', authenticate, authorize('admin'), orderController.update);

module.exports = router;

