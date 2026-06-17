var app = getApp()
var imageUtils = require('../../utils/imageUtils.js')

Page({
  data: {
    loading: false,
    activeTab: 'species',
    history: []
  },

  onLoad: function() {
    this.loadHistory()
  },

  onTabChange: function(e) {
    var tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab
    })
    this.loadHistory()
  },

  loadHistory: function() {
    var self = this
    this.setData({
      loading: true
    })

    app.request({
      url: '/users/history/' + this.data.activeTab,
      method: 'GET'
    }).then(function(res) {
      if (res.code === 200) {
        var list = res.data || []
        
        // 处理图片
        for (var i = 0; i < list.length; i++) {
          var item = list[i]
          if (self.data.activeTab === 'species') {
            // 处理物种图片
            item.processedImages = imageUtils.processSpeciesImages(item.images, item.id)
          } else {
            // 处理文章封面图
            if (!item.cover_image) {
              item.cover_image = imageUtils.DEFAULT_IMAGES[i % imageUtils.DEFAULT_IMAGES.length]
            }
          }
        }
        
        self.setData({
          history: list,
          loading: false
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载浏览历史失败:', error)
    })
  },

  onClearHistory: function() {
    var self = this
    wx.showModal({
      title: '确认清空',
      content: '确定要清空浏览历史吗？',
      success: function(modalRes) {
        if (modalRes.confirm) {
          app.request({
            url: '/users/history/' + self.data.activeTab,
            method: 'DELETE'
          }).then(function(res) {
            if (res.code === 200) {
              self.setData({
                history: []
              })
              wx.showToast({
                title: '清空成功',
                icon: 'success'
              })
            }
          })
        }
      }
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
