const Slider = require('../models/Slider');

exports.getAll = async (req, res, next) => {
  try {
    const filters = {
      status: req.query.status
    };
    const sliders = await Slider.getAll(filters);
    res.json({
      success: true,
      data: sliders
    });
  } catch (error) {
    next(error);
  }
};

exports.getActive = async (req, res, next) => {
  try {
    const sliders = await Slider.getActive();
    res.json({
      success: true,
      data: sliders
    });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const slider = await Slider.getById(req.params.id);
    if (!slider) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy slider'
      });
    }
    res.json({
      success: true,
      data: slider
    });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const slider = await Slider.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Tạo slider thành công',
      data: slider
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const slider = await Slider.update(req.params.id, req.body);
    if (!slider) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy slider'
      });
    }
    res.json({
      success: true,
      message: 'Cập nhật slider thành công',
      data: slider
    });
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    await Slider.delete(req.params.id);
    res.json({
      success: true,
      message: 'Xóa slider thành công'
    });
  } catch (error) {
    next(error);
  }
};

