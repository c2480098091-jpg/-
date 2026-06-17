const express = require('express');
const router = express.Router();
const User = require('../models/User');
const UserCollection = require('../models/UserCollection');
const UserHistory = require('../models/UserHistory');
const Achievement = require('../models/Achievement');
const { authMiddleware } = require('../middleware/auth');

// 微信小程序登录
router.post('/login', async (req, res, next) => {
  try {
    const { code, userInfo } = req.body;

    if (!code) {
      return res.json({
        code: 400,
        message: '缺少code参数'
      });
    }

    // 这里应该调用微信API获取openid
    // 由于需要真实的appid和secret，这里模拟返回
    // 实际使用时需要调用: https://api.weixin.qq.com/sns/jscode2session
    
    const mockOpenid = `mock_openid_${Date.now()}`;
    
    // 查找或创建用户
    let user = await User.findByOpenid(mockOpenid);
    
    if (!user) {
      const userId = await User.create({
        openid: mockOpenid,
        nickname: userInfo?.nickName || '用户' + Date.now(),
        avatar: userInfo?.avatarUrl || '/images/default-avatar.png',
        gender: userInfo?.gender || 0,
        city: userInfo?.city || '',
        province: userInfo?.province || '',
        country: userInfo?.country || ''
      });
      user = await User.findById(userId);
    }

    // 生成Token
    const token = require('jsonwebtoken').sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      code: 200,
      message: '登录成功',
      data: {
        token,
        user: {
          id: user.id,
          nickname: user.nickname,
          avatar: user.avatar,
          points: user.points,
          collected_species: user.collected_species,
          role: user.role
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

// 获取用户信息
router.get('/info', authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.json({
        code: 404,
        message: '用户不存在'
      });
    }

    res.json({
      code: 200,
      message: 'success',
      data: user
    });
  } catch (error) {
    next(error);
  }
});

// 更新用户信息
router.put('/info', authMiddleware, async (req, res, next) => {
  try {
    const { nickname, avatar } = req.body;
    
    const updateData = {};
    if (nickname) updateData.nickname = nickname;
    if (avatar) updateData.avatar = avatar;

    await User.update(req.userId, updateData);

    res.json({
      code: 200,
      message: '更新成功'
    });
  } catch (error) {
    next(error);
  }
});

// 获取用户统计信息
router.get('/stats', authMiddleware, async (req, res, next) => {
  try {
    const stats = await User.getUserStats(req.userId);

    res.json({
      code: 200,
      message: 'success',
      data: stats
    });
  } catch (error) {
    next(error);
  }
});

// 添加收藏
router.post('/collection', authMiddleware, async (req, res, next) => {
  try {
    const { type, target_id } = req.body;

    if (!type || !['species', 'article'].includes(type)) {
      return res.json({
        code: 400,
        message: '无效的收藏类型'
      });
    }

    if (!target_id) {
      return res.json({
        code: 400,
        message: '缺少目标ID'
      });
    }

    const result = await UserCollection.add(req.userId, type, target_id);

    if (result) {
      // 增加用户收集物种数（如果是收藏物种）
      if (type === 'species') {
        await User.incrementCollectedSpecies(req.userId);
      }
      
      // 检查并更新成就
      const newAchievements = await Achievement.checkAndAward(req.userId);

      res.json({
        code: 200,
        message: '收藏成功',
        data: {
          new_achievements: newAchievements
        }
      });
    } else {
      res.json({
        code: 400,
        message: '已经收藏过了'
      });
    }
  } catch (error) {
    next(error);
  }
});

// 取消收藏
router.delete('/collection/:type/:target_id', authMiddleware, async (req, res, next) => {
  try {
    const { type, target_id } = req.params;

    await UserCollection.remove(req.userId, type, parseInt(target_id));

    res.json({
      code: 200,
      message: '取消收藏成功'
    });
  } catch (error) {
    next(error);
  }
});

// 获取收藏列表
router.get('/collections/:type', authMiddleware, async (req, res, next) => {
  try {
    const { type } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const result = await UserCollection.getUserCollections(
      req.userId,
      type,
      parseInt(page),
      parseInt(limit)
    );

    res.json({
      code: 200,
      message: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// 判断是否已收藏
router.get('/collection/check/:type/:target_id', authMiddleware, async (req, res, next) => {
  try {
    const { type, target_id } = req.params;

    const isCollected = await UserCollection.isCollected(req.userId, type, parseInt(target_id));

    res.json({
      code: 200,
      message: 'success',
      data: {
        is_collected: isCollected
      }
    });
  } catch (error) {
    next(error);
  }
});

// 收藏物种 - 添加收藏
router.post('/collections/species/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await UserCollection.add(req.userId, 'species', parseInt(id));

    if (result) {
      // 增加用户收集物种数
      await User.incrementCollectedSpecies(req.userId);

      // 检查并更新成就
      const newAchievements = await Achievement.checkAndAward(req.userId);

      res.json({
        code: 200,
        message: '收藏成功',
        data: {
          collected: true,
          new_achievements: newAchievements
        }
      });
    } else {
      res.json({
        code: 400,
        message: '已经收藏过了'
      });
    }
  } catch (error) {
    next(error);
  }
});

// 取消收藏物种
router.delete('/collections/species/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    await UserCollection.remove(req.userId, 'species', parseInt(id));

    res.json({
      code: 200,
      message: '取消收藏成功',
      data: {
        collected: false
      }
    });
  } catch (error) {
    next(error);
  }
});

// 检查物种收藏状态
router.get('/collections/species/:id/check', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    const isCollected = await UserCollection.isCollected(req.userId, 'species', parseInt(id));

    res.json({
      code: 200,
      message: 'success',
      data: {
        collected: isCollected
      }
    });
  } catch (error) {
    next(error);
  }
});

// 收藏文章 - 添加收藏
router.post('/collections/article/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await UserCollection.add(req.userId, 'article', parseInt(id));

    if (result) {
      res.json({
        code: 200,
        message: '收藏成功',
        data: {
          collected: true
        }
      });
    } else {
      res.json({
        code: 400,
        message: '已经收藏过了'
      });
    }
  } catch (error) {
    next(error);
  }
});

// 取消收藏文章
router.delete('/collections/article/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    await UserCollection.remove(req.userId, 'article', parseInt(id));

    res.json({
      code: 200,
      message: '取消收藏成功',
      data: {
        collected: false
      }
    });
  } catch (error) {
    next(error);
  }
});

// 检查文章收藏状态
router.get('/collections/article/:id/check', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    const isCollected = await UserCollection.isCollected(req.userId, 'article', parseInt(id));

    res.json({
      code: 200,
      message: 'success',
      data: {
        collected: isCollected
      }
    });
  } catch (error) {
    next(error);
  }
});

// 获取浏览历史
router.get('/history/:type?', authMiddleware, async (req, res, next) => {
  try {
    const { type } = req.params;
    const { limit = 20 } = req.query;

    const history = await UserHistory.getUserHistory(
      req.userId,
      type || null,
      parseInt(limit)
    );

    res.json({
      code: 200,
      message: 'success',
      data: history
    });
  } catch (error) {
    next(error);
  }
});

// 清空浏览历史
router.delete('/history/:type?', authMiddleware, async (req, res, next) => {
  try {
    const { type } = req.params;

    await UserHistory.clearHistory(req.userId, type || null);

    res.json({
      code: 200,
      message: '清空成功'
    });
  } catch (error) {
    next(error);
  }
});

// 获取用户成就
router.get('/achievements', authMiddleware, async (req, res, next) => {
  try {
    const achievements = await Achievement.getUserAchievements(req.userId);
    const remaining = await Achievement.getRemainingAchievements(req.userId);

    res.json({
      code: 200,
      message: 'success',
      data: {
        achieved: achievements,
        remaining: remaining
      }
    });
  } catch (error) {
    next(error);
  }
});

// 获取排行榜
router.get('/leaderboard/list', async (req, res, next) => {
  try {
    const { limit = 100 } = req.query;
    const leaderboard = await User.getLeaderboard(parseInt(limit));

    res.json({
      code: 200,
      message: 'success',
      data: leaderboard
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
