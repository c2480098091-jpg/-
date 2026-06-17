const db = require('../config/database');

class Species {
  // 获取所有物种列表
  static async findAll(params = {}) {
    const {
      page = 1,
      limit = 20,
      category_id,
      protection_level,
      keyword,
      sortBy = 'sort_order',
      order = 'ASC'
    } = params;

    const offset = (page - 1) * limit;
    let whereClause = 'WHERE s.status = 1';
    let queryParams = [];

    if (category_id) {
      whereClause += ' AND s.category_id = ?';
      queryParams.push(category_id);
    }

    if (protection_level) {
      whereClause += ' AND s.protection_level = ?';
      queryParams.push(protection_level);
    }

    if (keyword) {
      whereClause += ' AND (s.name_cn LIKE ? OR s.name_en LIKE ? OR s.name_latin LIKE ?)';
      const keywordPattern = `%${keyword}%`;
      queryParams.push(keywordPattern, keywordPattern, keywordPattern);
    }

    // 获取数据
    const [rows] = await db.execute(
      `SELECT s.*, c.name as category_name 
       FROM species s 
       LEFT JOIN species_categories c ON s.category_id = c.id 
       ${whereClause} 
       ORDER BY s.${sortBy} ${order} 
       LIMIT ? OFFSET ?`,
      [...queryParams, parseInt(limit), parseInt(offset)]
    );

    // 获取总数
    const [countResult] = await db.execute(
      `SELECT COUNT(*) as total 
       FROM species s 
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

  // 根据ID获取物种详情
  static async findById(id) {
    const [rows] = await db.execute(
      `SELECT s.*, c.name as category_name, c.name_en as category_name_en 
       FROM species s 
       LEFT JOIN species_categories c ON s.category_id = c.id 
       WHERE s.id = ? AND s.status = 1`,
      [id]
    );
    
    return rows[0] || null;
  }

  // 增加浏览次数
  static async incrementViewCount(id) {
    await db.execute(
      'UPDATE species SET view_count = view_count + 1 WHERE id = ?',
      [id]
    );
  }

  // 获取热门物种
  static async getPopular(limit = 10) {
    const [rows] = await db.execute(
      `SELECT s.*, c.name as category_name 
       FROM species s 
       LEFT JOIN species_categories c ON s.category_id = c.id 
       WHERE s.status = 1 
       ORDER BY s.view_count DESC 
       LIMIT ?`,
      [parseInt(limit)]
    );
    
    return rows;
  }

  // 获取保护物种
  static async getProtectedSpecies(limit = 10) {
    const [rows] = await db.execute(
      `SELECT s.*, c.name as category_name 
       FROM species s 
       LEFT JOIN species_categories c ON s.category_id = c.id 
       WHERE s.status = 1 AND s.protection_level != 'none' 
       ORDER BY s.sort_order 
       LIMIT ?`,
      [parseInt(limit)]
    );
    
    return rows;
  }

  // 搜索物种
  static async search(keyword, limit = 20) {
    const [rows] = await db.execute(
      `SELECT s.*, c.name as category_name 
       FROM species s 
       LEFT JOIN species_categories c ON s.category_id = c.id 
       WHERE s.status = 1 AND (s.name_cn LIKE ? OR s.name_en LIKE ? OR s.name_latin LIKE ?)
       ORDER BY s.sort_order 
       LIMIT ?`,
      [`%${keyword}%`, `%${keyword}%`, `%${keyword}%`, parseInt(limit)]
    );
    
    return rows;
  }

  // 获取地图数据
  static async getMapData() {
    const [rows] = await db.execute(
      `SELECT id, name_cn, name_en, latitude, longitude, images, protection_level 
       FROM species 
       WHERE status = 1 AND latitude IS NOT NULL AND longitude IS NOT NULL`
    );
    
    return rows;
  }
}

module.exports = Species;
