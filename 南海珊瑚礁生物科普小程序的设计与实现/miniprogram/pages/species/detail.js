var app = getApp()
var imageUtils = require('../../utils/imageUtils.js')

Page({
  data: {
    loading: true,
    species: null,
    speciesImages: [],
    isCollected: false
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
      url: '/species/' + id,
      method: 'GET',
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var species = res.data
        // 处理图片，确保至少有一张有效图片
        var images = imageUtils.processSpeciesImages(species.images, species.id)

        self.setData({
          species: species,
          speciesImages: images,
          loading: false
        })

        wx.setNavigationBarTitle({
          title: species.name_cn
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载物种详情失败:', error)
    })
  },

  onPreviewImage: function(e) {
    var url = e.currentTarget.dataset.url
    var urls = e.currentTarget.dataset.urls
    if (urls && urls.length > 0) {
      wx.previewImage({
        current: url,
        urls: urls
      })
    }
  },

  checkCollected: function(id) {
    var self = this
    if (!app.globalData.userInfo) {
      return
    }
    app.request({
      url: '/users/collections/species/' + id + '/check',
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

  onToggleCollect: function() {
    var self = this
    if (!app.globalData.userInfo) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      return
    }

    var speciesId = this.data.species.id
    var isCollected = this.data.isCollected

    app.request({
      url: '/users/collections/species/' + speciesId,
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
    var species = this.data.species
    wx.showShareMenu({
      withShareTicket: true
    })
  },

  onShareAppMessage: function() {
    var species = this.data.species
    return {
      title: species.name_cn + ' - 南海珊瑚礁生物',
      path: '/pages/species/detail?id=' + species.id,
      imageUrl: this.data.speciesImages[0]
    }
  }
})
