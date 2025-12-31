const Banner = require('../models/Banner');

exports.getAll = async (req, res, next) => {
  try {
    const filters = {
      status: req.query.status,
      position: req.query.position
    };
    const banners = await Banner.getAll(filters);
    res.json({
      success: true,
      data: banners
    });
  } catch (error) {
    next(error);
  }
};

exports.getActive = async (req, res, next) => {
  try {
    const banners = await Banner.getActive();
    res.json({
      success: true,
      data: banners
    });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const banner = await Banner.getById(req.params.id);
    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy banner'
      });
    }
    res.json({
      success: true,
      data: banner
    });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const banner = await Banner.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Tạo banner thành công',
      data: banner
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const banner = await Banner.update(req.params.id, req.body);
    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy banner'
      });
    }
    res.json({
      success: true,
      message: 'Cập nhật banner thành công',
      data: banner
    });
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    await Banner.delete(req.params.id);
    res.json({
      success: true,
      message: 'Xóa banner thành công'
    });
  } catch (error) {
    next(error);
  }
};

