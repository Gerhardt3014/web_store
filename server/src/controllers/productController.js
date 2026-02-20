const prisma = require('../config/database')

// 根据语言获取本地化商品数据
const localizeProduct = (product, lang = 'zh') => {
  if (!product) return product

  const localized = { ...product }

  if (lang === 'en') {
    localized.name = product.nameEn || product.name
    localized.desc = product.descEn || product.desc
    localized.content = product.contentEn || product.content
  } else if (lang === 'ja') {
    localized.name = product.nameJa || product.name
    localized.desc = product.descJa || product.desc
    localized.content = product.contentJa || product.content
  }

  // 移除内部翻译字段
  delete localized.nameEn
  delete localized.nameJa
  delete localized.descEn
  delete localized.descJa
  delete localized.contentEn
  delete localized.contentJa

  return localized
}

// 根据语言获取本地化分类数据
const localizeCategory = (category, lang = 'zh') => {
  if (!category) return category

  const localized = { ...category }

  // 分类名称翻译映射
  const categoryNames = {
    '狗粮': { en: 'Dog Food', ja: 'ドッグフード' },
    '猫粮': { en: 'Cat Food', ja: 'キャットフード' },
    '狗粮主粮': { en: 'Dog Food', ja: 'ドッグフード' },
    '猫粮主粮': { en: 'Cat Food', ja: 'キャットフード' },
    '宠物零食': { en: 'Pet Treats', ja: 'ペットおやつ' },
    '清洁用品': { en: 'Cleaning', ja: 'ケア用品' },
    '宠物玩具': { en: 'Pet Toys', ja: 'ペット玩具' },
    '保健用品': { en: 'Health Care', ja: '健康用品' },
    '保健营养': { en: 'Health & Nutrition', ja: '健康と栄養' },
    '狗粮': { en: 'Dog Food', ja: 'ドッグフード' },
    '猫粮': { en: 'Cat Food', ja: 'キャットフード' },
    '零食': { en: 'Treats', ja: 'おやつ' },
    '清洁': { en: 'Cleaning', ja: '清潔' },
    '保健': { en: 'Health', ja: '健康' }
  }

  if (lang !== 'zh' && categoryNames[category.name]) {
    localized.name = categoryNames[category.name][lang] || category.name
  }

  return localized
}

// 获取商品列表
const getProducts = async (req, res) => {
  try {
    const { category, page = 1, pageSize = 12, keyword, lang = 'zh' } = req.query
    const skip = (parseInt(page) - 1) * parseInt(pageSize)

    const where = { status: 1 }

    if (category) {
      where.categoryId = parseInt(category)
    }

    if (keyword) {
      const keywordConditions = [
        { name: { contains: keyword } },
        { desc: { contains: keyword } }
      ]
      // 也搜索英文名称
      if (lang === 'en') {
        keywordConditions.push({ nameEn: { contains: keyword } })
      } else if (lang === 'ja') {
        keywordConditions.push({ nameJa: { contains: keyword } })
      }
      where.OR = keywordConditions
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: true },
        skip,
        take: parseInt(pageSize),
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ])

    // 本地化商品数据
    const localizedProducts = products.map(p => ({
      ...localizeProduct(p, lang),
      category: localizeCategory(p.category, lang)
    }))

    res.json({
      products: localizedProducts,
      pagination: {
        page: parseInt(page),
        pageSize: parseInt(pageSize),
        total,
        totalPages: Math.ceil(total / parseInt(pageSize))
      }
    })
  } catch (error) {
    console.error('获取商品列表错误:', error)
    res.status(500).json({ error: '获取商品列表失败' })
  }
}

// 获取商品详情
const getProduct = async (req, res) => {
  try {
    const { id } = req.params
    const { lang = 'zh' } = req.query

    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
      include: { category: true }
    })

    if (!product) {
      return res.status(404).json({ error: '商品不存在' })
    }

    // 本地化商品数据
    const localizedProduct = {
      ...localizeProduct(product, lang),
      category: localizeCategory(product.category, lang)
    }

    res.json(localizedProduct)
  } catch (error) {
    res.status(500).json({ error: '获取商品详情失败' })
  }
}

// 获取分类列表
const getCategories = async (req, res) => {
  try {
    const { lang = 'zh' } = req.query

    const categories = await prisma.category.findMany({
      include: {
        _count: { select: { products: true } }
      },
      orderBy: { sort: 'asc' }
    })

    // 本地化分类数据
    const localizedCategories = categories.map(c => localizeCategory(c, lang))

    res.json(localizedCategories)
  } catch (error) {
    res.status(500).json({ error: '获取分类失败' })
  }
}

module.exports = { getProducts, getProduct, getCategories }
