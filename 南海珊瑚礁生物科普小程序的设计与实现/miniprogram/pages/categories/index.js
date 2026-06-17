var app = getApp()

Page({
  data: {
    categories: []
  },

  onLoad: function() {
    this.loadCategories()
  },

  loadCategories: function() {
    var self = this
    app.request({
      url: '/species/categories',
      method: 'GET',
      needAuth: false
    }).then(function(res) {
      if (res.code === 200) {
        var categories = self.flattenCategories(res.data)
        self.setData({
          categories: categories
        })
      }
    }).catch(function(error) {
      console.error('加载分类失败:', error)
    })
  },

  flattenCategories: function(categories) {
    var result = []
    var colors = ['#1890ff', '#52c41a', '#faad14', '#f5222d', '#13c2c2', '#722ed1', '#fa8c16', '#52c41a']
    var self = this
    
    var flatten = function(list) {
      for (var i = 0; i < list.length; i++) {
        var item = list[i]
        if (!item.parent_id) {
          item.color = colors[item.id % colors.length]
          item.icon = self.getCategoryIcon(item.name)
          item.image = '/images/n' + ((item.id % 5) + 1) + '.png'
          result.push(item)
        }
        if (item.children && item.children.length > 0) {
          flatten(item.children)
        }
      }
    }
    
    flatten(categories)
    return result
  },

  getCategoryIcon: function(name) {
    if (name.indexOf('珊瑚') > -1) return '🪸'
    if (name.indexOf('鱼') > -1) return '🐟'
    if (name.indexOf('虾') > -1 || name.indexOf('蟹') > -1) return '🦀'
    if (name.indexOf('螺') > -1 || name.indexOf('贝') > -1) return '🐚'
    return '🐠'
  },

  onCategoryTap: function(e) {
    var categoryId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/species/list?category_id=' + categoryId
    })
  }
})
