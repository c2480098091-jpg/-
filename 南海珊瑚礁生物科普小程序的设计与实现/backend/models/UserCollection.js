const db = require('../config/database');

class UserCollection {
  // 添加收藏
  static async add(userId, type, targetId) {
    try {
      await db.execute(
        'INSERT INTO user_collections (user_id, type, target_id) VALUES (?, ?, ?)',
        [userId, type, targetId]
      );
      return true;
    } catch (error) {
      // 如果已经收藏，返回false
      if (error.code === 'ER_DUP_ENTRY') {
        return false;
      }
      throw error;
    }
  }

  // 取消收藏
  static async remove(userId, type, targetId) {
    await db.execute(
      'DELETE FROM user_collections WHERE user_id = ? AND type = ? AND target_id = ?',
      [userId, type, targetId]
    );
    return true;
  }

  // 判断是否已收藏
  static async isCollected(userId, type, targetId) {
    const [rows] = await db.execute(
      'SELECT id FROM user_collections WHERE user_id = ? AND type = ? AND target_id = ?',
      [userId, type, targetId]
    );
    
    return rows.length > 0;
  }

  // 获取用户收藏列表
  static async getUserCollections(userId, type, page = 1, limit = 20) {
    const offset = (page - 1) * limit;
    
    if (type === 'species') {
      const [rows] = await db.execute(
        `SELECT s.*, c.name as category_name 
         FROM user_collections uc
         JOIN species s ON uc.target_id = s.id
         LEFT JOIN species_categories c ON s.category_id = c.id
         WHERE uc.user_id = ? AND uc.type = 'species'
         ORDER BY uc.created_at DESC
         LIMIT ? OFFSET ?`,
        [userId, parseInt(limit), parseInt(offset)]
      );
      
      const [countResult] = await db.execute(
        'SELECT COUNT(*) as total FROM user_collections WHERE user_id = ? AND type = "species"',
        [userId]
      );
      
      return {
        list: rows,
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit)
      };
    } else if (type === 'article') {
      const [rows] = await db.execute(
        `SELECT a.id, a.title, a.cover_image, a.category, a.tags, a.created_at 
         FROM user_collections uc
         JOIN articles a ON uc.target_id = a.id
         WHERE uc.user_id = ? AND uc.type = 'article'
         ORDER BY uc.created_at DESC
         LIMIT ? OFFSET ?`,
        [userId, parseInt(limit), parseInt(offset)]
      );
      
      const [countResult] = await db.execute(
        'SELECT COUNT(*) as total FROM user_collections WHERE user_id = ? AND type = "article"',
        [userId]
      );
      
      return {
        list: rows,
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit)
      };
    }
    
    return { list: [], total: 0, page: 1, limit: 20 };
  }
}

module.exports = UserCollection;
