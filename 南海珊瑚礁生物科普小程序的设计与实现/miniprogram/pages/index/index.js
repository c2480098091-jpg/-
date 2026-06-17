const app = getApp()

Page({
  data: {
    loading: false,
    banners: [
      {
        id: 1,
        image: '/images/n1.png',
        url: '/pages/articles/list'
      },
      {
        id: 2,
        image: '/images/n2.png',
        url: '/pages/articles/list'
      },
      {
        id: 3,
        image: '/images/n3.png',
        url: '/pages/articles/list'
      }
    ],
    quickNavs: [
      { id: 1, name: '物种图谱', icon: '🐠', color: '#1890ff', page: '/pages/species/list' },
      { id: 2, name: '分类浏览', icon: '📂', color: '#52c41a', page: '/pages/categories/index' },
      { id: 3, name: '科普文章', icon: '📚', color: '#faad14', page: '/pages/articles/list' },
      { id: 4, name: '我的成就', icon: '🏆', color: '#f5222d', page: '/pages/mine/achievements' }
    ],
    popularSpecies: [],
    recommendArticles: [],
    dailyFact: '珊瑚礁被誉为"海底热带雨林"，是海洋中生物多样性最丰富的生态系统之一。'
  },

  onLoad() {
    this.loadPopularSpecies()
    this.loadRecommendArticles()
    this.loadDailyFact()
  },

  onShow() {
    // 页面显示时刷新数据
  },

  onPullDownRefresh() {
    this.loadPopularSpecies()
    this.loadRecommendArticles()
    this.loadDailyFact()
    setTimeout(function() {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  loadPopularSpecies: function() {
    const self = this
    app.request({
      url: '/species/popular/list',
      method: 'GET',
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        self.setData({
          popularSpecies: res.data
        })
      }
    }).catch(function(error) {
      console.error('加载热门物种失败:', error)
    })
  },

  loadRecommendArticles: function() {
    const self = this
    app.request({
      url: '/articles/popular/list',
      method: 'GET',
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var articles = res.data
        var categoryMap = {
          'ecosystem': '生态系统',
          'bleaching': '珊瑚白化',
          'protection': '保护措施',
          'research': '科研动态',
          'policy': '法规政策'
        }
        
        for (var i = 0; i < articles.length; i++) {
          articles[i].categoryName = categoryMap[articles[i].category] || articles[i].category
        }

        self.setData({
          recommendArticles: articles
        })
      }
    }).catch(function(error) {
      console.error('加载推荐文章失败:', error)
    })
  },

  loadDailyFact: function() {
    var facts = [
      '珊瑚礁被誉为"海底热带雨林"，是海洋中生物多样性最丰富的生态系统之一。',
      '世界上25%的海洋生物都生活在珊瑚礁生态系统中。',
      '珊瑚礁仅占海洋面积的0.1%，却为30%的海洋物种提供栖息地。',
      '珊瑚白化现象是全球变暖导致的最严重的海洋生态问题之一。',
      '南海拥有世界上最丰富的珊瑚礁生物多样性之一。',
      '一个珊瑚虫大约只有米粒大小，但可以建造巨大的珊瑚礁。',
      '珊瑚需要2-5年才能恢复生长1厘米的骨骼。',
      '南海已发现的珊瑚物种超过300种。',
      '珊瑚礁可以保护海岸线免受风暴和海浪的侵蚀。',
      '珊瑚虫与虫黄藻共生，通过光合作用获取营养。'
    ]
    var randomIndex = Math.floor(Math.random() * facts.length)
    this.setData({
      dailyFact: facts[randomIndex]
    })
  },

  onSearch: function() {
    wx.navigateTo({
      url: '/pages/search/index'
    })
  },

  onBannerTap: function(e) {
    var url = e.currentTarget.dataset.url
    if (url) {
      wx.navigateTo({ url: url })
    }
  },

  onQuickNavTap: function(e) {
    var page = e.currentTarget.dataset.page
    wx.switchTab({
      url: page,
      fail: function() {
        wx.navigateTo({ url: page })
      }
    })
  },

  onMoreSpecies: function() {
    wx.switchTab({
      url: '/pages/species/list'
    })
  },

  onMoreArticles: function() {
    wx.switchTab({
      url: '/pages/articles/list'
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
