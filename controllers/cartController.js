const Cart = require('../models/Cart');

exports.getCart = async (req, res, next) => {
  try {
    const cartItems = await Cart.getByUserId(req.user.id);
    
    // Parse images JSON and calculate totals
    const items = cartItems.map(item => {
      if (item.images) {
        try {
          item.images = JSON.parse(item.images);
        } catch (e) {
          item.images = [];
        }
      }
      
      const price = item.sale_price || item.price;
      item.subtotal = price * item.quantity;
      
      return item;
    });
    
    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    
    res.json({
      success: true,
      data: {
        items,
        total
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.addItem = async (req, res, next) => {
  try {
    const { product_id, quantity } = req.body;
    
    if (!product_id) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn sản phẩm'
      });
    }
    
    const item = await Cart.addItem(req.user.id, product_id, quantity || 1);
    res.status(201).json({
      success: true,
      message: 'Thêm vào giỏ hàng thành công',
      data: item
    });
  } catch (error) {
    next(error);
  }
};

exports.updateQuantity = async (req, res, next) => {
  try {
    const { product_id, quantity } = req.body;
    
    if (!product_id || !quantity) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp product_id và quantity'
      });
    }
    
    const item = await Cart.updateQuantity(req.user.id, product_id, quantity);
    res.json({
      success: true,
      message: 'Cập nhật số lượng thành công',
      data: item
    });
  } catch (error) {
    next(error);
  }
};

exports.removeItem = async (req, res, next) => {
  try {
    await Cart.removeItem(req.user.id, req.params.productId);
    res.json({
      success: true,
      message: 'Xóa sản phẩm khỏi giỏ hàng thành công'
    });
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    await Cart.clearCart(req.user.id);
    res.json({
      success: true,
      message: 'Xóa giỏ hàng thành công'
    });
  } catch (error) {
    next(error);
  }
};

