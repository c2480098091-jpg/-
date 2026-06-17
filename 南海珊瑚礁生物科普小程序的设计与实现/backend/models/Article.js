const db = require('../config/database');

class Article {
  // 获取所有文章列表
  static async findAll(params = {}) {
    const {
      page = 1,
      limit = 20,
      category,
      keyword,
      sortBy = 'created_at',
      order = 'DESC'
    } = params;

    const offset = (page - 1) * limit;
    let whereClause = 'WHERE status = 1';
    let queryParams = [];

    if (category) {
      whereClause += ' AND category = ?';
      queryParams.push(category);
    }

    if (keyword) {
      whereClause += ' AND (title LIKE ? OR content LIKE ? OR tags LIKE ?)';
      const keywordPattern = `%${keyword}%`;
      queryParams.push(keywordPattern, keywordPattern, keywordPattern);
    }

    // 获取数据
    const [rows] = await db.execute(
      `SELECT id, title, cover_image, category, tags, author, view_count, like_count, created_at 
       FROM articles 
       ${whereClause} 
       ORDER BY ${sortBy} ${order} 
       LIMIT ? OFFSET ?`,
      [...queryParams, parseInt(limit), parseInt(offset)]
    );

    // 获取总数
    const [countResult] = await db.execute(
      `SELECT COUNT(*) as total 
       FROM articles 
       ${whereClause}`,
      queryParams
    );

    return {
      list: rows,
      total: countResult[0].total,
      page: parseInt(page),
      limit: parseInt(limit)
    };
  }

  // 根据ID获取文章详情
  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT * FROM articles WHERE id = ? AND status = 1',
      [id]
    );
    
    return rows[0] || null;
  }

  // 增加浏览次数
  static async incrementViewCount(id) {
    await db.execute(
      'UPDATE articles SET view_count = view_count + 1 WHERE id = ?',
      [id]
    );
  }

  // 增加点赞数
  static async incrementLikeCount(id) {
    await db.execute(
      'UPDATE articles SET like_count = like_count + 1 WHERE id = ?',
      [id]
    );
  }

  // 获取热门文章
  static async getPopular(limit = 10) {
    const [rows] = await db.execute(
      `SELECT id, title, cover_image, view_count, like_count, created_at 
       FROM articles 
       WHERE status = 1 
       ORDER BY view_count DESC 
       LIMIT ?`,
      [parseInt(limit)]
    );
    
    return rows;
  }

  // 获取推荐文章
  static async getRecommended(articleId, category, limit = 5) {
    const [rows] = await db.execute(
      `SELECT id, title, cover_image, created_at 
       FROM articles 
       WHERE id != ? AND category = ? AND status = 1 
       ORDER BY RAND() 
       LIMIT ?`,
      [articleId, category, parseInt(limit)]
    );
    
    return rows;
  }

  // 获取分类列表
  static async getCategories() {
    const [rows] = await db.execute(
      `SELECT category, COUNT(*) as count 
       FROM articles 
       WHERE status = 1 
       GROUP BY category 
       ORDER BY count DESC`
    );
    
    const categoryMap = {
      'ecosystem': '生态系统',
      'bleaching': '珊瑚白化',
      'protection': '保护措施',
      'research': '科研动态',
      'policy': '法规政策'
    };
    
    return rows.map(item => ({
      ...item,
      name: categoryMap[item.category] || item.category
    }));
  }
}

module.exports = Article;
