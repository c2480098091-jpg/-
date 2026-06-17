const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const errorHandler = require('./middleware/errorHandler');

// 创建Express应用
const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 路由
app.use('/api/species', require('./routes/species'));
app.use('/api/articles', require('./routes/articles'));
app.use('/api/users', require('./routes/users'));
app.use('/api/achievements', require('./routes/achievements'));
app.use('/api/upload', require('./routes/upload'));

// 健康检查
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: require('./package.json').version
  });
});

// API文档
app.get('/api/docs', (req, res) => {
  res.json({
    message: '南海珊瑚礁生物科普小程序API',
    endpoints: {
      species: {
        'GET /api/species': '获取所有物种列表',
        'GET /api/species/:id': '获取物种详情',
        'GET /api/species/search': '搜索物种',
        'GET /api/species/categories': '获取分类树',
        'GET /api/species/popular/list': '获取热门物种',
        'GET /api/species/protected/list': '获取保护物种',
        'GET /api/species/map/data': '获取地图数据'
      },
      articles: {
        'GET /api/articles': '获取科普文章列表',
        'GET /api/articles/:id': '获取文章详情',
        'GET /api/articles/popular/list': '获取热门文章',
        'GET /api/articles/categories': '获取文章分类',
        'POST /api/articles/:id/like': '点赞文章'
      },
      users: {
        'POST /api/users/login': '用户登录',
        'GET /api/users/info': '获取用户信息',
        'PUT /api/users/info': '更新用户信息',
        'GET /api/users/stats': '获取用户统计',
        'POST /api/users/collection': '添加收藏',
        'DELETE /api/users/collection/:type/:target_id': '取消收藏',
        'GET /api/users/collections/:type': '获取收藏列表',
        'GET /api/users/leaderboard/list': '获取排行榜'
      },
      achievements: {
        'GET /api/achievements': '获取所有成就'
      },
      upload: {
        'POST /api/upload/image': '上传图片',
        'POST /api/upload/images': '上传多个图片'
      }
    }
  });
});

// 错误处理中间件
app.use(errorHandler);

// 404处理
app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: '接口不存在'
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log('=========================================');
  console.log('  南海珊瑚礁生物科普小程序API服务');
  console.log('=========================================');
  console.log(`服务地址: http://localhost:${PORT}`);
  console.log(`环境: ${process.env.NODE_ENV || 'development'}`);
  console.log(`API文档: http://localhost:${PORT}/api/docs`);
  console.log('=========================================');
  console.log('');
});

module.exports = app;
