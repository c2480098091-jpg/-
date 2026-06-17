const db = require('../config/database');

class UserHistory {
  // 添加浏览记录
  static async add(userId, type, targetId) {
    await db.execute(
      'INSERT INTO user_history (user_id, type, target_id) VALUES (?, ?, ?)',
      [userId, type, targetId]
    );
    return true;
  }

  // 获取用户浏览历史
  static async getUserHistory(userId, type = null, limit = 20) {
    let whereClause = 'WHERE uh.user_id = ?';
    let queryParams = [userId];

    if (type) {
      whereClause += ' AND uh.type = ?';
      queryParams.push(type);
    }

    // 获取物种历史
    if (!type || type === 'species') {
      const [rows] = await db.execute(
        `SELECT DISTINCT s.id, s.name_cn, s.name_en, s.images, c.name as category_name, uh.created_at 
         FROM user_history uh
         JOIN species s ON uh.target_id = s.id
         LEFT JOIN species_categories c ON s.category_id = c.id
         ${whereClause} AND uh.type = 'species'
         ORDER BY uh.created_at DESC
         LIMIT ?`,
        [...queryParams, parseInt(limit)]
      );
      
      return rows;
    }

    // 获取文章历史
    if (!type || type === 'article') {
      const [rows] = await db.execute(
        `SELECT DISTINCT a.id, a.title, a.cover_image, a.category, uh.created_at 
         FROM user_history uh
         JOIN articles a ON uh.target_id = a.id
         ${whereClause} AND uh.type = 'article'
         ORDER BY uh.created_at DESC
         LIMIT ?`,
        [...queryParams, parseInt(limit)]
      );
      
      return rows;
    }

    return [];
  }

  // 清空浏览历史
  static async clearHistory(userId, type = null) {
    let sql = 'DELETE FROM user_history WHERE user_id = ?';
    let params = [userId];

    if (type) {
      sql += ' AND type = ?';
      params.push(type);
    }

    await db.execute(sql, params);
    return true;
  }

  // 获取用户最近浏览的物种ID列表（用于推荐）
  static async getRecentSpeciesIds(userId, limit = 10) {
    const [rows] = await db.execute(
      `SELECT DISTINCT target_id 
       FROM user_history 
       WHERE user_id = ? AND type = 'species' 
       ORDER BY created_at DESC 
       LIMIT ?`,
      [userId, parseInt(limit)]
    );
    
    return rows.map(row => row.target_id);
  }
}

module.exports = UserHistory;
