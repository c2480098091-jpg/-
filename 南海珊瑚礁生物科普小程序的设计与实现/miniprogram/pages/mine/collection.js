var app = getApp()
var imageUtils = require('../../utils/imageUtils.js')

Page({
  data: {
    loading: false,
    activeTab: 'species',
    collections: []
  },

  onLoad: function() {
    this.loadCollections()
  },

  onTabChange: function(e) {
    var tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab
    })
    this.loadCollections()
  },

  loadCollections: function() {
    var self = this
    this.setData({
      loading: true
    })

    app.request({
      url: '/users/collections/' + this.data.activeTab,
      method: 'GET'
    }).then(function(res) {
      if (res.code === 200) {
        var list = res.data.list || []
        
        if (self.data.activeTab === 'species') {
          // 处理物种数据
          for (var i = 0; i < list.length; i++) {
            list[i].processedImages = imageUtils.processSpeciesImages(list[i].images, list[i].id)
          }
        } else {
          // 处理文章数据
          var categoryMap = {
            'ecosystem': '生态系统',
            'bleaching': '珊瑚白化',
            'protection': '保护措施',
            'research': '科研动态',
            'policy': '法规政策'
          }
          for (var i = 0; i < list.length; i++) {
            list[i].categoryName = categoryMap[list[i].category] || list[i].category
            // 如果没有封面图，使用 n1-n5
            if (!list[i].cover_image) {
              list[i].cover_image = imageUtils.DEFAULT_IMAGES[i % imageUtils.DEFAULT_IMAGES.length]
            }
          }
        }

        self.setData({
          collections: list,
          loading: false
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载收藏失败:', error)
    })
  },

  onSpeciesTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/species/detail?id=' + id
    })
  },

  onArticleTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/articles/detail?id=' + id
    })
  }
})
