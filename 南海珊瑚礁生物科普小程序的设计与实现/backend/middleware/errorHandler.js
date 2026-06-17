// 错误处理中间件
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // 默认错误信息
  let statusCode = err.statusCode || 500;
  let message = err.message || '服务器内部错误';

  // 处理特定类型的错误
  if (err.code === 'ER_DUP_ENTRY') {
    statusCode = 409;
    message = '数据已存在';
  }

  if (err.code === 'ER_NO_REFERENCED_ROW' || err.code === 'ER_NO_REFERENCED_ROW_2') {
    statusCode = 400;
    message = '关联数据不存在';
  }

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = '验证错误: ' + Object.values(err.errors).map(e => e.message).join(', ');
  }

  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = '无效的Token';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token已过期';
  }

  // 生产环境不返回详细的错误堆栈
  const isProduction = process.env.NODE_ENV === 'production';
  const errorResponse = {
    code: statusCode,
    message: message,
    ...(isProduction ? {} : { stack: err.stack })
  };

  res.status(statusCode).json(errorResponse);
};

module.exports = errorHandler;
