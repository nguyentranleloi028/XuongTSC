const Product = require('../models/Product');

exports.getAll = async (req, res, next) => {
  try {
    const filters = {
      category_id: req.query.category_id,
      search: req.query.search,
      limit: req.query.limit,
      offset: req.query.offset
    };

    const products = await Product.getAll(filters);

    // Gọi helper để tự động xử lý mảng images cho tất cả sản phẩm
    formatProductImages(products, req);

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }
    
    // Parse images JSON
    if (product.images) {
      try {
        product.images = JSON.parse(product.images);
      } catch (e) {
        product.images = [];
      }
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

exports.getBySlug = async (req, res, next) => {
  try {
    const product = await Product.getBySlug(req.params.slug);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }
    
    if (product.images) {
      try {
        product.images = JSON.parse(product.images);
      } catch (e) {
        product.images = [];
      }
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};



exports.getTop10Sold = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const products = await Product.getTop10Sold(limit);

    // Chỉ cần gọi duy nhất 1 dòng này
    formatProductImages(products, req);

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

exports.getBestsellers = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const products = await Product.getBestsellers(limit);
    
    // Xử lý gắn domain tuyệt đối
    formatProductImages(products, req);
    
    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

exports.getNewArrivals = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const products = await Product.getNewArrivals(limit);
    
    // Xử lý gắn domain tuyệt đối
    formatProductImages(products, req);
    
    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

exports.getPromotions = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const products = await Product.getPromotions(limit);
    
    // Xử lý gắn domain tuyệt đối
    formatProductImages(products, req);
    
    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

const formatProductImages = (products, req) => {
  const fullDomain = `${req.protocol}://${req.get('host')}`;
  
  return products.forEach(product => {
    if (product.images) {
      try {
        // Parse nếu là chuỗi JSON, nếu đã là mảng thì giữ nguyên
        let imageArray = typeof product.images === 'string' 
          ? JSON.parse(product.images) 
          : product.images;

        if (Array.isArray(imageArray)) {
          product.images = imageArray.map(img => {
            if (img && !img.startsWith('http')) {
              const separator = img.startsWith('/') ? '' : '/';
              return `${fullDomain}${separator}${img}`;
            }
            return img;
          });
        }
      } catch (e) {
        product.images = [];
      }
    } else {
      product.images = [];
    }
  });
};



exports.create = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Tạo sản phẩm thành công',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const product = await Product.update(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }
    res.json({
      success: true,
      message: 'Cập nhật sản phẩm thành công',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    await Product.delete(req.params.id);
    res.json({
      success: true,
      message: 'Xóa sản phẩm thành công'
    });
  } catch (error) {
    next(error);
  }
};

