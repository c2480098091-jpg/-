var app = getApp()
var imageUtils = require('../../utils/imageUtils.js')

Page({
  data: {
    loading: false,
    speciesList: [],
    page: 1,
    limit: 20,
    hasMore: true
  },

  onLoad: function() {
    this.loadSpecies()
  },

  onPullDownRefresh: function() {
    this.setData({
      page: 1,
      hasMore: true
    })
    this.loadSpecies()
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
      this.loadSpecies()
    }
  },

  loadSpecies: function() {
    var self = this
    this.setData({
      loading: true
    })

    app.request({
      url: '/species',
      method: 'GET',
      data: {
        page: this.data.page,
        limit: this.data.limit
      },
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var list = res.data.list
        
        // 处理每个物种的图片
        for (var i = 0; i < list.length; i++) {
          var species = list[i]
          species.processedImages = imageUtils.processSpeciesImages(species.images, species.id)
        }
        
        self.setData({
          speciesList: self.data.page === 1 ? list : self.data.speciesList.concat(list),
          hasMore: list.length >= self.data.limit,
          loading: false
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('加载物种列表失败:', error)
    })
  },

  onSpeciesTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/species/detail?id=' + id
    })
  }
})
