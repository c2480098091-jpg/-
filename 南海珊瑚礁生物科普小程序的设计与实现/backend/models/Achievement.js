const db = require('../config/database');
const User = require('./User');

class Achievement {
  // 获取所有成就
  static async findAll() {
    const [rows] = await db.execute(
      'SELECT * FROM achievements ORDER BY sort_order, id'
    );
    
    return rows;
  }

  // 根据ID获取成就
  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT * FROM achievements WHERE id = ?',
      [id]
    );
    
    return rows[0] || null;
  }

  // 检查并更新用户成就
  static async checkAndAward(userId) {
    const achievements = await this.findAll();
    const stats = await User.getUserStats(userId);
    
    const awardedAchievements = [];
    
    for (const achievement of achievements) {
      const hasAchieved = await this.hasAchieved(userId, achievement.id);
      
      if (!hasAchieved) {
        let shouldAward = false;
        
        switch (achievement.type) {
          case 'browse':
            if (stats.history_count >= achievement.target) {
              shouldAward = true;
            }
            break;
          case 'learn':
            const articleHistory = await db.execute(
              'SELECT COUNT(*) as count FROM user_history WHERE user_id = ? AND type = "article"',
              [userId]
            );
            if (articleHistory[0][0].count >= achievement.target) {
              shouldAward = true;
            }
            break;
          case 'collect':
            if (stats.collection_count >= achievement.target) {
              shouldAward = true;
            }
            break;
          case 'share':
            // 分享功能需要在分享时单独记录
            shouldAward = false;
            break;
        }
        
        if (shouldAward) {
          await this.award(userId, achievement.id);
          awardedAchievements.push(achievement);
        }
      }
    }
    
    return awardedAchievements;
  }

  // 授予成就
  static async award(userId, achievementId) {
    try {
      await db.execute(
        'INSERT INTO user_achievements (user_id, achievement_id) VALUES (?, ?)',
        [userId, achievementId]
      );
      
      // 增加积分
      const achievement = await this.findById(achievementId);
      if (achievement) {
        await User.addPoints(userId, achievement.points);
      }
      
      return true;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return false; // 已经获得过该成就
      }
      throw error;
    }
  }

  // 检查用户是否已获得某个成就
  static async hasAchieved(userId, achievementId) {
    const [rows] = await db.execute(
      'SELECT id FROM user_achievements WHERE user_id = ? AND achievement_id = ?',
      [userId, achievementId]
    );
    
    return rows.length > 0;
  }

  // 获取用户获得的成就列表
  static async getUserAchievements(userId) {
    const [rows] = await db.execute(
      `SELECT a.*, ua.achieved_at 
       FROM user_achievements ua
       JOIN achievements a ON ua.achievement_id = a.id
       WHERE ua.user_id = ?
       ORDER BY ua.achieved_at DESC`,
      [userId]
    );
    
    return rows;
  }

  // 获取用户未获得的成就
  static async getRemainingAchievements(userId) {
    const [rows] = await db.execute(
      `SELECT a.* 
       FROM achievements a
       LEFT JOIN user_achievements ua ON a.id = ua.achievement_id AND ua.user_id = ?
       WHERE ua.id IS NULL
       ORDER BY a.sort_order, a.id`,
      [userId]
    );
    
    return rows;
  }
}

module.exports = Achievement;
