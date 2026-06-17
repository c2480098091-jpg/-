/**
 * 图片工具函数
 * 处理图片加载失败和默认图片
 */

// 默认图片列表
var DEFAULT_IMAGES = [
  '/images/n1.png',
  '/images/n2.png',
  '/images/n3.png',
  '/images/n4.png',
  '/images/n5.png'
]

/**
 * 获取图片URL，如果为空或无效则返回默认图片
 * @param {string} imageUrl 原始图片URL
 * @param {number} defaultIndex 默认图片索引（0-4）
 * @returns {string} 有效的图片URL
 */
function getImageUrl(imageUrl, defaultIndex) {
  if (!imageUrl || imageUrl === '' || imageUrl === 'null' || imageUrl === 'undefined') {
    return DEFAULT_IMAGES[defaultIndex % DEFAULT_IMAGES.length]
  }
  return imageUrl
}

/**
 * 获取图片数组，如果为空或无效则返回默认图片数组
 * @param {array} images 原始图片数组
 * @returns {array} 有效的图片数组
 */
function getImageArray(images) {
  if (!images || !Array.isArray(images) || images.length === 0) {
    return DEFAULT_IMAGES
  }
  return images
}

/**
 * 从图片数组中获取第一张有效图片
 * @param {array} images 图片数组
 * @returns {string} 第一张有效图片URL
 */
function getFirstValidImage(images) {
  if (!images || !Array.isArray(images) || images.length === 0) {
    return DEFAULT_IMAGES[0]
  }
  return images[0]
}

/**
 * 轮播图的默认数据
 * @returns {array} 轮播图数据
 */
function getDefaultBanners() {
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
}

/**
 * 验证图片URL是否有效
 * @param {string} imageUrl 图片URL
 * @returns {boolean} 是否有效
 */
function isValidImageUrl(imageUrl) {
  if (!imageUrl || imageUrl === '' || imageUrl === 'null' || imageUrl === 'undefined') {
    return false
  }
  // 检查是否是相对路径
  if (imageUrl.indexOf('/') === 0 || imageUrl.indexOf('http') === 0) {
    return true
  }
  return false
}

/**
 * 处理物种图片
 * @param {array} images 物种图片数组
 * @param {number} index 默认图片索引
 * @returns {array} 处理后的图片数组
 */
function processSpeciesImages(images, index) {
  var processed = getImageArray(images)
  if (processed.length === 1 && !isValidImageUrl(processed[0])) {
    processed = [DEFAULT_IMAGES[index % DEFAULT_IMAGES.length]]
  }
  return processed
}

module.exports = {
  getImageUrl: getImageUrl,
  getImageArray: getImageArray,
  getFirstValidImage: getFirstValidImage,
  getDefaultBanners: getDefaultBanners,
  processSpeciesImages: processSpeciesImages,
  DEFAULT_IMAGES: DEFAULT_IMAGES
}
