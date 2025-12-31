const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.getAll = async (req, res, next) => {
  try {
    const filters = {
      user_id: req.user.role === 'customer' ? req.user.id : req.query.user_id,
      order_status: req.query.order_status,
      limit: req.query.limit
    };
    const orders = await Order.getAll(filters);
    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const order = await Order.getById(req.params.id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn hàng'
      });
    }
    
    // Check permission
    if (req.user.role === 'customer' && order.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Không có quyền truy cập'
      });
    }
    
    const items = await Order.getOrderItems(order.id);
    
    res.json({
      success: true,
      data: {
        ...order,
        items
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getByOrderCode = async (req, res, next) => {
  try {
    const order = await Order.getByOrderCode(req.params.orderCode);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn hàng'
      });
    }
    
    const items = await Order.getOrderItems(order.id);
    
    res.json({
      success: true,
      data: {
        ...order,
        items
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { shipping_address, shipping_phone, shipping_name, payment_method, notes } = req.body;
    
    if (!shipping_address || !shipping_phone || !shipping_name) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ thông tin giao hàng'
      });
    }
    
    // Get cart items
    const cartItems = await Cart.getByUserId(req.user.id);
    if (cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Giỏ hàng trống'
      });
    }
    
    // Calculate total
    let totalAmount = 0;
    const orderItems = [];
    
    for (const item of cartItems) {
      const product = await Product.getById(item.product_id);
      if (!product || product.status !== 'active') {
        continue;
      }
      
      const price = item.sale_price || item.price;
      const subtotal = price * item.quantity;
      totalAmount += subtotal;
      
      orderItems.push({
        product_id: item.product_id,
        product_name: item.product_name,
        product_price: price,
        quantity: item.quantity,
        subtotal
      });
    }
    
    if (orderItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Không có sản phẩm hợp lệ trong giỏ hàng'
      });
    }
    
    // Create order
    const orderCode = Order.generateOrderCode();
    const order = await Order.create({
      user_id: req.user.id,
      order_code: orderCode,
      total_amount: totalAmount,
      shipping_address,
      shipping_phone,
      shipping_name,
      payment_method: payment_method || 'cod',
      notes
    });
    
    // Add order items
    for (const item of orderItems) {
      await Order.addOrderItem(order.id, item);
    }
    
    // Clear cart
    await Cart.clearCart(req.user.id);
    
    const fullOrder = await Order.getById(order.id);
    const items = await Order.getOrderItems(order.id);
    
    res.status(201).json({
      success: true,
      message: 'Đặt hàng thành công',
      data: {
        ...fullOrder,
        items
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const order = await Order.update(req.params.id, req.body);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn hàng'
      });
    }
    res.json({
      success: true,
      message: 'Cập nhật đơn hàng thành công',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

