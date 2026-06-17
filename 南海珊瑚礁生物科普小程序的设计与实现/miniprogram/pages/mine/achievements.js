var app = getApp()

Page({
  data: {
    loading: false,
    achieved: [],
    remaining: [],
    achievedCount: 0,
    totalCount: 0
  },

  onLoad: function() {
    this.loadAchievements()
  },

  loadAchievements: function() {
    var self = this
    this.setData({
      loading: true
    })

    app.request({
      url: '/users/achievements',
      method: 'GET'
    }).then(function(res) {
      if (res.code === 200) {
        var achieved = res.data.achieved || []
        var remaining = res.data.remaining || []
        
        // 为成就添加图片
        for (var i = 0; i < achieved.length; i++) {
          achieved[i].icon = self.getAchievementIcon(achieved[i].type)
          achieved[i].image = '/images/n' + ((achieved[i].id % 5) + 1) + '.png'
        }
        for (var i = 0; i < remaining.length; i++) {
          remaining[i].icon = self.getAchievementIcon(remaining[i].type)
          remaining[i].image = '/images/n' + ((remaining[i].id % 5) + 1) + '.png'
        }
        
        self.setData({
          achieved: achieved,
          remaining: remaining,
          achievedCount: achieved.length,
          totalCount: achieved.length + remaining.length,
          loading: false
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载成就失败:', error)
    })
  },

  getAchievementIcon: function(type) {
    var icons = {
      'browse': '👁',
      'learn': '📚',
      'collect': '⭐',
      'share': '📤'
    }
    return icons[type] || '🏆'
  }
})
