var app = getApp()

Page({
  data: {
    userInfo: null,
    stats: null
  },

  onLoad: function() {
    this.loadUserInfo()
  },

  onShow: function() {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      })
      this.loadUserStats()
    }
  },

  loadUserInfo: function() {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      })
      this.loadUserStats()
    }
  },

  loadUserStats: function() {
    var self = this
    app.request({
      url: '/users/stats',
      method: 'GET'
    }).then(function(res) {
      if (res.code === 200) {
        self.setData({
          stats: res.data
        })
      }
    }).catch(function(error) {
      console.error('加载用户统计失败:', error)
    })
  },

  onLogin: function() {
    var self = this
    wx.login({
      success: function(res) {
        // 模拟登录
        app.request({
          url: '/users/login',
          method: 'POST',
          data: {
            code: res.code
          }
        }).then(function(res) {
          if (res.code === 200) {
            app.setToken(res.data.token)
            app.setUserInfo(res.data.user)
            self.setData({
              userInfo: res.data.user
            })
            self.loadUserStats()
            wx.showToast({
              title: '登录成功',
              icon: 'success'
            })
          }
        }).catch(function(error) {
          console.error('登录失败:', error)
        })
      }
    })
  },

  onNavTo: function(e) {
    var url = e.currentTarget.dataset.url
    wx.navigateTo({
      url: url
    })
  },

  onAbout: function() {
    wx.showModal({
      title: '关于我们',
      content: '南海珊瑚礁生物科普小程序致力于海洋生态保护，通过生动的图文内容让用户了解珊瑚礁生态系统的多样性和脆弱性，提高公众的海洋保护意识。',
      showCancel: false,
      confirmText: '我知道了'
    })
  },

  onFeedback: function() {
    wx.showModal({
      title: '意见反馈',
      content: '感谢您的反馈！您可以通过以下方式联系我们：\n\n邮箱：contact@coral-reef.cn\n\n我们会认真处理每一条反馈。',
      showCancel: false,
      confirmText: '我知道了'
    })
  }
})
