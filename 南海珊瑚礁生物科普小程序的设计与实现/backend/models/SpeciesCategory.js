const db = require('../config/database');

class SpeciesCategory {
  // 获取分类树
  static async getCategoryTree() {
    const [rows] = await db.execute(
      'SELECT * FROM species_categories ORDER BY level, sort_order'
    );
    
    // 构建树形结构
    const tree = [];
    const map = {};
    
    rows.forEach(item => {
      map[item.id] = { ...item, children: [] };
    });
    
    rows.forEach(item => {
      if (item.parent_id) {
        if (map[item.parent_id]) {
          map[item.parent_id].children.push(map[item.id]);
        }
      } else {
        tree.push(map[item.id]);
      }
    });
    
    return tree;
  }

  // 获取所有顶级分类
  static async getTopCategories() {
    const [rows] = await db.execute(
      `SELECT * FROM species_categories 
       WHERE parent_id IS NULL 
       ORDER BY sort_order`
    );
    
    return rows;
  }

  // 根据ID获取分类
  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT * FROM species_categories WHERE id = ?',
      [id]
    );
    
    return rows[0] || null;
  }

  // 获取子分类
  static async getChildren(parentId) {
    const [rows] = await db.execute(
      `SELECT * FROM species_categories 
       WHERE parent_id = ? 
       ORDER BY sort_order`,
      [parentId]
    );
    
    return rows;
  }

  // 统计每个分类的物种数量
  static async getSpeciesCountByCategory() {
    const [rows] = await db.execute(
      `SELECT c.id, c.name, COUNT(s.id) as species_count 
       FROM species_categories c 
       LEFT JOIN species s ON c.id = s.category_id AND s.status = 1 
       GROUP BY c.id, c.name 
       ORDER BY c.sort_order`
    );
    
    return rows;
  }
}

module.exports = SpeciesCategory;
