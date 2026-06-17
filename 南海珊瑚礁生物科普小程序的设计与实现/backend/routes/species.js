const express = require('express');
const router = express.Router();
const db = require('../config/database');
const Species = require('../models/Species');
const SpeciesCategory = require('../models/SpeciesCategory');
const UserHistory = require('../models/UserHistory');
const { optionalAuth } = require('../middleware/auth');

// 获取生物分类树
router.get('/categories', async (req, res, next) => {
  try {
    const categories = await SpeciesCategory.getCategoryTree();
    res.json({
      code: 200,
      message: 'success',
      data: categories
    });
  } catch (error) {
    next(error);
  }
});

// 获取顶级分类
router.get('/categories/top', async (req, res, next) => {
  try {
    const categories = await SpeciesCategory.getTopCategories();
    res.json({
      code: 200,
      message: 'success',
      data: categories
    });
  } catch (error) {
    next(error);
  }
});

// 获取分类下的物种列表
router.get('/by-category/:categoryId', optionalAuth, async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const {
      page = 1,
      limit = 20,
      keyword,
      sortBy = 'sort_order',
      order = 'ASC'
    } = req.query;

    const result = await Species.findAll({
      page: parseInt(page),
      limit: parseInt(limit),
      category_id: parseInt(categoryId),
      keyword,
      sortBy,
      order
    });

    // 记录浏览历史
    if (req.userId) {
      // 这里记录的是分类浏览，不是具体物种，暂时不记录
    }

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 获取所有物种列表
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      category_id,
      protection_level,
      keyword,
      sortBy = 'sort_order',
      order = 'ASC'
    } = req.query;

    const result = await Species.findAll({
      page: parseInt(page),
      limit: parseInt(limit),
      category_id: category_id ? parseInt(category_id) : undefined,
      protection_level,
      keyword,
      sortBy,
      order
    });

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 搜索物种
router.get('/search', optionalAuth, async (req, res, next) => {
  try {
    const { keyword, limit = 20 } = req.query;

    if (!keyword) {
      return res.json({
        code: 400,
        message: '请输入搜索关键词'
      });
    }

    const result = await Species.search(keyword, parseInt(limit));

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 获取物种详情
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const species = await Species.findById(id);

    if (!species) {
      return res.json({
        code: 404,
        message: '物种不存在'
      });
    }

    // 增加浏览次数
    await Species.incrementViewCount(id);

    // 记录浏览历史
    if (req.userId) {
      await UserHistory.add(req.userId, 'species', id);
    }

    res.json({
      code: 200,
      message: 'success',
      data: species
    });
  } catch (error) {
    next(error);
  }
});

// 获取热门物种
router.get('/popular/list', async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;
    const result = await Species.getPopular(parseInt(limit));

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 获取保护物种
router.get('/protected/list', async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;
    const result = await Species.getProtectedSpecies(parseInt(limit));

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 获取地图数据
router.get('/map/data', async (req, res, next) => {
  try {
    const result = await Species.getMapData();

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 获取随机物种（用于推荐）
router.get('/random/recommend', async (req, res, next) => {
  try {
    const { limit = 5, exclude_id } = req.query;
    
    let sql = `SELECT s.*, c.name as category_name 
               FROM species s 
               LEFT JOIN species_categories c ON s.category_id = c.id 
               WHERE s.status = 1`;
    let params = [];
    
    if (exclude_id) {
      sql += ' AND s.id != ?';
      params.push(parseInt(exclude_id));
    }
    
    sql += ' ORDER BY RAND() LIMIT ?';
    params.push(parseInt(limit));
    
    const [rows] = await db.execute(sql, params);

    res.json({
      code: 200,
      message: 'success',
      data: rows
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
