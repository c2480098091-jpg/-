const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

class User {
  // 根据openid查找用户
  static async findByOpenid(openid) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE openid = ?',
      [openid]
    );
    
    return rows[0] || null;
  }

  // 创建新用户
  static async create(userData) {
    const {
      openid,
      nickname,
      avatar,
      gender,
      city,
      province,
      country
    } = userData;

    const [result] = await db.execute(
      `INSERT INTO users (openid, nickname, avatar, gender, city, province, country) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [openid, nickname, avatar, gender, city, province, country]
    );
    
    return result.insertId;
  }

  // 更新用户信息
  static async update(userId, userData) {
    const fields = [];
    const values = [];

    Object.keys(userData).forEach(key => {
      fields.push(`${key} = ?`);
      values.push(userData[key]);
    });

    values.push(userId);

    await db.execute(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    
    return true;
  }

  // 根据ID查找用户
  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );
    
    return rows[0] || null;
  }

  // 增加用户积分
  static async addPoints(userId, points) {
    await db.execute(
      'UPDATE users SET points = points + ? WHERE id = ?',
      [points, userId]
    );
    
    return true;
  }

  // 增加收集物种数
  static async incrementCollectedSpecies(userId) {
    await db.execute(
      'UPDATE users SET collected_species = collected_species + 1 WHERE id = ?',
      [userId]
    );
    
    return true;
  }

  // 获取用户统计
  static async getUserStats(userId) {
    const [rows] = await db.execute(
      `SELECT 
         u.points,
         u.collected_species,
         COUNT(DISTINCT uc.id) as collection_count,
         COUNT(DISTINCT uh.id) as history_count,
         COUNT(DISTINCT ua.id) as achievement_count
       FROM users u
       LEFT JOIN user_collections uc ON u.id = uc.user_id
       LEFT JOIN user_history uh ON u.id = uh.user_id
       LEFT JOIN user_achievements ua ON u.id = ua.user_id
       WHERE u.id = ?`,
      [userId]
    );
    
    return rows[0] || null;
  }

  // 获取排行榜
  static async getLeaderboard(limit = 100) {
    const [rows] = await db.execute(
      `SELECT id, nickname, avatar, points, collected_species, created_at 
       FROM users 
       ORDER BY points DESC, collected_species DESC 
       LIMIT ?`,
      [parseInt(limit)]
    );
    
    return rows;
  }
}

module.exports = User;
