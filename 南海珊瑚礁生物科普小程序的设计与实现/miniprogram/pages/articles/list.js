var app = getApp()
var imageUtils = require('../../utils/imageUtils.js')

Page({
  data: {
    loading: false,
    articleList: [],
    page: 1,
    limit: 20,
    hasMore: true,
    currentCategory: ''
  },

  onLoad: function(options) {
    if (options.category) {
      this.setData({
        currentCategory: options.category
      })
    }
    this.loadArticles()
  },

  onPullDownRefresh: function() {
    this.setData({
      page: 1,
      hasMore: true
    })
    this.loadArticles()
    var self = this
    setTimeout(function() {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  onReachBottom: function() {
    if (this.data.hasMore) {
      this.setData({
        page: this.data.page + 1
      })
      this.loadArticles()
    }
  },

  loadArticles: function() {
    var self = this
    this.setData({
      loading: true
    })

    var data = {
      page: this.data.page,
      limit: this.data.limit
    }
    
    if (this.data.currentCategory) {
      data.category = this.data.currentCategory
    }

    app.request({
      url: '/articles',
      method: 'GET',
      data: data,
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var list = res.data.list
        var categoryMap = {
          'ecosystem': '生态系统',
          'bleaching': '珊瑚白化',
          'protection': '保护措施',
          'research': '科研动态',
          'policy': '法规政策'
        }
        
        // 处理每个文章的封面图
        for (var i = 0; i < list.length; i++) {
          var article = list[i]
          article.categoryName = categoryMap[article.category] || article.category
          // 处理封面图
          if (!article.cover_image) {
            article.cover_image = imageUtils.DEFAULT_IMAGES[i % imageUtils.DEFAULT_IMAGES.length]
          }
        }

        self.setData({
          articleList: self.data.page === 1 ? list : self.data.articleList.concat(list),
          hasMore: list.length >= self.data.limit,
          loading: false
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载文章列表失败:', error)
    })
  },

  onArticleTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/articles/detail?id=' + id
    })
  }
})
