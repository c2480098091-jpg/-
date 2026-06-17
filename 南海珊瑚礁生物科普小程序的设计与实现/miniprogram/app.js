// 引入图片工具
try {
  var imageUtils = require('./utils/imageUtils.js')
} catch (e) {
  console.error('图片工具模块加载失败:', e)
  var imageUtils = {
    DEFAULT_IMAGES: ['/images/n1.png', '/images/n2.png', '/images/n3.png', '/images/n4.png', '/images/n5.png'],
    getDefaultBanners: function() {
      return [
        {
          id: 1,
          image: '/images/n1.png',
          url: '/pages/articles/list'
        },
        {
          id: 2,
          image: '/images/n2.png',
          url: '/pages/species/list'
        },
        {
          id: 3,
          image: '/images/n3.png',
          url: '/pages/articles/list'
        },
        {
          id: 4,
          image: '/images/n4.png',
          url: '/pages/categories/index'
        },
        {
          id: 5,
          image: '/images/n5.png',
          url: '/pages/mine/achievements'
        }
      ]
    },
    processSpeciesImages: function(images, index) {
      if (!images || !Array.isArray(images) || images.length === 0) {
        return [this.DEFAULT_IMAGES[index % this.DEFAULT_IMAGES.length]]
      }
      return images
    }
  }
}

App({
  globalData: {
    userInfo: null,
    token: null,
    baseUrl: 'http://localhost:3000/api'
  },

  onLaunch: function() {
    // 初始化
    this.checkLogin()
    this.loadUserInfo()
  },

  // 检查登录状态
  checkLogin: function() {
    var token = wx.getStorageSync('token')
    if (token) {
      this.globalData.token = token
    }
  },

  // 加载用户信息
  loadUserInfo: function() {
    var userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
    }
  },

  // 设置用户信息
  setUserInfo: function(userInfo) {
    this.globalData.userInfo = userInfo
    wx.setStorageSync('userInfo', userInfo)
  },

  // 设置Token
  setToken: function(token) {
    this.globalData.token = token
    wx.setStorageSync('token', token)
  },

  // 清除用户信息
  clearUserInfo: function() {
    this.globalData.userInfo = null
    this.globalData.token = null
    wx.removeStorageSync('userInfo')
    wx.removeStorageSync('token')
  },

  // 封装请求方法
  request: function(options) {
    var self = this
    var opts = options || {}
    var url = opts.url || ''
    var method = opts.method || 'GET'
    var data = opts.data || {}
    var needAuth = opts.needAuth !== false

    // 添加baseUrl
    var fullUrl = url.indexOf('http') === 0 ? url : this.globalData.baseUrl + url

    return new Promise(function(resolve, reject) {
      var header = {
        'content-type': 'application/json'
      }

      // 添加token
      if (needAuth && self.globalData.token) {
        header['Authorization'] = 'Bearer ' + self.globalData.token
      }

      wx.request({
        url: fullUrl,
        method: method,
        data: data,
        header: header,
        success: function(res) {
          var statusCode = res.statusCode
          var responseData = res.data

          if (statusCode === 200) {
            if (responseData.code === 200) {
              resolve(responseData)
            } else if (responseData.code === 401) {
              // Token过期
              self.clearUserInfo()
              wx.showToast({
                title: '请重新登录',
                icon: 'none'
              })
              setTimeout(function() {
                wx.switchTab({
                  url: '/pages/mine/index'
                })
              }, 1500)
              reject(responseData)
            } else {
              wx.showToast({
                title: responseData.message || '请求失败',
                icon: 'none'
              })
              reject(responseData)
            }
          } else {
            wx.showToast({
              title: '网络错误',
              icon: 'none'
            })
            reject(res)
          }
        },
        fail: function(err) {
          wx.showToast({
            title: '网络连接失败',
            icon: 'none'
          })
          reject(err)
        }
      })
    })
  }
})
