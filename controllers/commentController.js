const Comment = require('../models/Comment');

exports.getByProductId = async (req, res, next) => {
  try {
    const comments = await Comment.getByProductId(req.params.productId);
    res.json({
      success: true,
      data: comments
    });
  } catch (error) {
    next(error);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const filters = {
      product_id: req.query.product_id,
      status: req.query.status,
      limit: req.query.limit
    };
    const comments = await Comment.getAll(filters);
    res.json({
      success: true,
      data: comments
    });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const comment = await Comment.getById(req.params.id);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy bình luận'
      });
    }
    res.json({
      success: true,
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { product_id, rating, content } = req.body;
    
    if (!product_id || !rating || !content) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ thông tin'
      });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Đánh giá phải từ 1 đến 5 sao'
      });
    }
    
    const comment = await Comment.create({
      product_id,
      user_id: req.user.id,
      rating,
      content
    });
    
    res.status(201).json({
      success: true,
      message: 'Thêm bình luận thành công',
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const comment = await Comment.getById(req.params.id);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy bình luận'
      });
    }
    
    // Check permission
    if (req.user.role !== 'admin' && comment.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Không có quyền chỉnh sửa bình luận này'
      });
    }
    
    const updated = await Comment.update(req.params.id, req.body);
    res.json({
      success: true,
      message: 'Cập nhật bình luận thành công',
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const comment = await Comment.getById(req.params.id);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy bình luận'
      });
    }
    
    // Check permission
    if (req.user.role !== 'admin' && comment.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Không có quyền xóa bình luận này'
      });
    }
    
    await Comment.delete(req.params.id);
    res.json({
      success: true,
      message: 'Xóa bình luận thành công'
    });
  } catch (error) {
    next(error);
  }
};

exports.approve = async (req, res, next) => {
  try {
    const comment = await Comment.update(req.params.id, { status: 'approved' });
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy bình luận'
      });
    }
    res.json({
      success: true,
      message: 'Duyệt bình luận thành công',
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

