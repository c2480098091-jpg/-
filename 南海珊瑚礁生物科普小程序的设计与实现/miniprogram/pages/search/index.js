var app = getApp()
var imageUtils = require('../../utils/imageUtils.js')

Page({
  data: {
    keyword: '',
    history: [],
    hotKeywords: ['珊瑚', '鱼类', '海龟', '海葵', '软珊瑚', '石斑鱼', '蝴蝶鱼', '清洁虾'],
    results: [],
    loading: false
  },

  onLoad: function() {
    this.loadHistory()
  },

  onInput: function(e) {
    this.setData({
      keyword: e.detail.value
    })
  },

  onSearch: function() {
    if (!this.data.keyword || this.data.keyword.trim() === '') {
      return
    }

    this.saveHistory(this.data.keyword)
    this.doSearch(this.data.keyword)
  },

  doSearch: function(keyword) {
    var self = this
    this.setData({
      loading: true
    })

    app.request({
      url: '/species/search',
      method: 'GET',
      data: {
        keyword: keyword,
        limit: 20
      },
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var results = res.data || []
        // 处理搜索结果的图片
        for (var i = 0; i < results.length; i++) {
          results[i].processedImages = imageUtils.processSpeciesImages(results[i].images, results[i].id)
        }
        
        self.setData({
          results: results,
          loading: false
        })
      }
    }).catch(function(error) {
      self.setData({
        loading: false
      })
      console.error('搜索失败:', error)
    })
  },

  saveHistory: function(keyword) {
    var history = wx.getStorageSync('searchHistory') || []
    var index = history.indexOf(keyword)
    if (index > -1) {
      history.splice(index, 1)
    }
    history.unshift(keyword)
    if (history.length > 10) {
      history = history.slice(0, 10)
    }
    wx.setStorageSync('searchHistory', history)
    this.setData({
      history: history
    })
  },

  loadHistory: function() {
    var history = wx.getStorageSync('searchHistory') || []
    this.setData({
      history: history
    })
  },

  onClearHistory: function() {
    wx.removeStorageSync('searchHistory')
    this.setData({
      history: []
    })
  },

  onHistoryTap: function(e) {
    var keyword = e.currentTarget.dataset.keyword
    this.setData({
      keyword: keyword
    })
    this.doSearch(keyword)
  },

  onHotTap: function(e) {
    var keyword = e.currentTarget.dataset.keyword
    this.setData({
      keyword: keyword
    })
    this.doSearch(keyword)
  },

  onResultTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/species/detail?id=' + id
    })
  }
})
