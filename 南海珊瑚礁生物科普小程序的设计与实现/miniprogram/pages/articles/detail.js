var app = getApp()
var imageUtils = require('../../utils/imageUtils.js')

Page({
  data: {
    loading: true,
    article: null,
    isCollected: false,
    isLiked: false
  },

  onLoad: function(options) {
    if (options.id) {
      this.loadDetail(options.id)
      this.checkCollected(options.id)
    }
  },

  loadDetail: function(id) {
    var self = this
    app.request({
      url: '/articles/' + id,
      method: 'GET',
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var categoryMap = {
          'ecosystem': '生态系统',
          'bleaching': '珊瑚白化',
          'protection': '保护措施',
          'research': '科研动态',
          'policy': '法规政策'
        }
        var article = res.data
        article.categoryName = categoryMap[article.category] || article.category
        // 如果没有封面图，使用 n1-n5 中的图片
        if (!article.cover_image) {
          article.cover_image = '/images/n1.png'
        }

        self.setData({
          article: article,
          loading: false
        })
        wx.setNavigationBarTitle({
          title: res.data.title
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载文章详情失败:', error)
    })
  },

  checkCollected: function(id) {
    var self = this
    if (!app.globalData.userInfo) {
      return
    }
    app.request({
      url: '/users/collections/article/' + id + '/check',
      method: 'GET'
    }).then(function(res) {
      if (res.code === 200) {
        self.setData({
          isCollected: res.data.collected || false
        })
      }
    }).catch(function(error) {
      console.error('检查收藏状态失败:', error)
    })
  },

  onLike: function() {
    var self = this
    if (!app.globalData.userInfo) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      return
    }

    app.request({
      url: '/articles/' + this.data.article.id + '/like',
      method: 'POST',
      needAuth: true
    }).then(function(res) {
      if (res.code === 200) {
        var article = self.data.article
        article.like_count = (article.like_count || 0) + 1
        self.setData({
          article: article,
          isLiked: true
        })
        wx.showToast({
          title: '点赞成功',
          icon: 'success'
        })
      }
    }).catch(function(error) {
      console.error('点赞失败:', error)
      wx.showToast({
        title: '点赞失败',
        icon: 'none'
      })
    })
  },

  onToggleCollect: function() {
    var self = this
    if (!app.globalData.userInfo) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      return
    }

    var articleId = this.data.article.id
    var isCollected = this.data.isCollected

    app.request({
      url: '/users/collections/article/' + articleId,
      method: isCollected ? 'DELETE' : 'POST'
    }).then(function(res) {
      if (res.code === 200) {
        self.setData({
          isCollected: !isCollected
        })
        wx.showToast({
          title: isCollected ? '已取消收藏' : '收藏成功',
          icon: 'success'
        })
      }
    }).catch(function(error) {
      console.error('收藏操作失败:', error)
      wx.showToast({
        title: '操作失败',
        icon: 'none'
      })
    })
  },

  onShare: function() {
    var article = this.data.article
    wx.showShareMenu({
      withShareTicket: true
    })
  },

  onShareAppMessage: function() {
    var article = this.data.article
    return {
      title: article.title,
      path: '/pages/articles/detail?id=' + article.id,
      imageUrl: article.cover_image
    }
  },

  onArticleTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.redirectTo({
      url: '/pages/articles/detail?id=' + id
    })
  }
})
