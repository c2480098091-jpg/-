const express = require('express');
const router = express.Router();
const Achievement = require('../models/Achievement');

// 获取所有成就
router.get('/', async (req, res, next) => {
  try {
    const achievements = await Achievement.findAll();
    res.json({
      code: 200,
      message: 'success',
      data: achievements
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
