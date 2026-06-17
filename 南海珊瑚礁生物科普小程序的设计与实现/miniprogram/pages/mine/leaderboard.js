var app = getApp()

Page({
  data: {
    loading: false,
    topThree: [],
    otherUsers: [],
    myRank: null,
    myPoints: 0
  },

  onLoad: function() {
    this.loadLeaderboard()
  },

  loadLeaderboard: function() {
    var self = this
    this.setData({
      loading: true
    })

    app.request({
      url: '/users/leaderboard/list',
      method: 'GET',
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var allUsers = res.data || []
        var myUserId = app.globalData.userInfo ? app.globalData.userInfo.id : 0
        var myRank = null
        
        // 为所有用户添加默认头像图片
        for (var i = 0; i < allUsers.length; i++) {
          allUsers[i].rank = i + 1
          if (allUsers[i].id === myUserId) {
            myRank = i + 1
          }
          // 如果没有头像，使用 n1-n5 中的图片
          if (!allUsers[i].avatar) {
            allUsers[i].avatar = '/images/n' + ((allUsers[i].id % 5) + 1) + '.png'
          }
        }
        
        // 分离前3名和其他
        var topThree = allUsers.slice(0, 3)
        var otherUsers = allUsers.slice(3)
        
        self.setData({
          topThree: topThree,
          otherUsers: otherUsers,
          myRank: myRank,
          myPoints: app.globalData.userInfo ? app.globalData.userInfo.points : 0,
          loading: false
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载排行榜失败:', error)
    })
  }
})
