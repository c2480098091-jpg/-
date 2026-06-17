const express = require('express');
const router = express.Router();
const Article = require('../models/Article');
const UserHistory = require('../models/UserHistory');
const { optionalAuth } = require('../middleware/auth');

// 获取文章列表
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      keyword,
      sortBy = 'created_at',
      order = 'DESC'
    } = req.query;

    const result = await Article.findAll({
      page: parseInt(page),
      limit: parseInt(limit),
      category,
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

// 获取热门文章
router.get('/popular/list', async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;
    const result = await Article.getPopular(parseInt(limit));

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 获取文章分类
router.get('/categories', async (req, res, next) => {
  try {
    const result = await Article.getCategories();

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 获取文章详情
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const article = await Article.findById(id);

    if (!article) {
      return res.json({
        code: 404,
        message: '文章不存在'
      });
    }

    // 增加浏览次数
    await Article.incrementViewCount(id);

    // 记录浏览历史
    if (req.userId) {
      await UserHistory.add(req.userId, 'article', id);
    }

    // 获取推荐文章
    const recommendations = await Article.getRecommended(id, article.category, 5);
    article.recommendations = recommendations;

    res.json({
      code: 200,
      message: 'success',
      data: article
    });
  } catch (error) {
    next(error);
  }
});

// 点赞文章
router.post('/:id/like', async (req, res, next) => {
  try {
    const { id } = req.params;
    await Article.incrementLikeCount(id);

    res.json({
      code: 200,
      message: '点赞成功'
    });
  } catch (error) {
    next(error);
  }
});

// 搜索文章
router.get('/search/list', optionalAuth, async (req, res, next) => {
  try {
    const { keyword, limit = 20 } = req.query;

    if (!keyword) {
      return res.json({
        code: 400,
        message: '请输入搜索关键词'
      });
    }

    const result = await Article.findAll({
      page: 1,
      limit: parseInt(limit),
      keyword
    });

    res.json({
      code: 200,
      message: 'success',
      data: result.list
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
