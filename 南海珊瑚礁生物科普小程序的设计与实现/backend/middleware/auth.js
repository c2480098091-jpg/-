const jwt = require('jsonwebtoken');
require('dotenv').config();

// 验证Token的中间件
const authMiddleware = (req, res, next) => {
  // 跳过OPTIONS请求
  if (req.method === 'OPTIONS') {
    return next();
  }

  // 从请求头获取Token
  const token = req.headers['authorization'];
  
  if (!token) {
    return res.status(401).json({
      code: 401,
      message: '未提供认证令牌'
    });
  }

  try {
    // 验证Token
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      code: 401,
      message: '无效的认证令牌'
    });
  }
};

// 可选的认证中间件（不强制要求登录）
const optionalAuth = (req, res, next) => {
  const token = req.headers['authorization'];
  
  if (token) {
    try {
      const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
      req.userId = decoded.userId;
    } catch (error) {
      // Token无效，但不阻止请求
    }
  }
  
  next();
};

module.exports = {
  authMiddleware,
  optionalAuth
};
