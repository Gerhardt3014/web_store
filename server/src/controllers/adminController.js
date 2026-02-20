const prisma = require('../config/database')

// 获取统计数据
const getStats = async (req, res) => {
  try {
    // 总销售额（已付款的订单）
    const paidOrders = await prisma.order.findMany({
      where: { status: { in: ['PAID', 'SHIPPED', 'RECEIVED'] } },
      select: { totalAmount: true }
    })
    const totalSales = paidOrders.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0)

    // 总订单数
    const totalOrders = await prisma.order.count()

    // 总用户数
    const totalUsers = await prisma.user.count()

    // 总商品数
    const totalProducts = await prisma.product.count()

    // 今日销售额和订单数
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayOrders = await prisma.order.findMany({
      where: {
        createdAt: { gte: today },
        status: { in: ['PAID', 'SHIPPED', 'RECEIVED'] }
      },
      select: { totalAmount: true }
    })
    const todaySales = todayOrders.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0)
    const todayOrderCount = await prisma.order.count({
      where: { createdAt: { gte: today } }
    })

    // 待处理订单数
    const pendingOrders = await prisma.order.count({
      where: { status: 'PAID' }
    })

    // 库存不足商品数
    const lowStock = await prisma.product.count({
      where: { stock: { lt: 10 } }
    })

    res.json({
      totalSales,
      totalOrders,
      totalUsers,
      totalProducts,
      todaySales,
      todayOrders: todayOrderCount,
      pendingOrders,
      lowStock
    })
  } catch (error) {
    console.error('获取统计数据失败:', error)
    res.status(500).json({ error: '获取统计数据失败' })
  }
}

// ========== 商品管理 ==========

// 获取商品列表
const getProducts = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 20 } = req.query
    const where = {}

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { desc: { contains: search } }
      ]
    }

    if (status !== undefined && status !== '') {
      where.status = parseInt(status)
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: parseInt(limit)
    })

    const total = await prisma.product.count({ where })

    res.json({
      products,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error('获取商品列表失败:', error)
    res.status(500).json({ error: '获取商品列表失败' })
  }
}

// 创建商品
const createProduct = async (req, res) => {
  try {
    const { name, desc, content, price, originalPrice, stock, categoryId, mainImage, images } = req.body

    const product = await prisma.product.create({
      data: {
        name,
        desc,
        content,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        stock: parseInt(stock),
        categoryId: parseInt(categoryId),
        mainImage,
        images: images ? JSON.stringify(images) : null,
        status: 1
      }
    })

    res.json(product)
  } catch (error) {
    console.error('创建商品失败:', error)
    res.status(500).json({ error: '创建商品失败' })
  }
}

// 更新商品
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params
    const data = { ...req.body }

    if (data.price) data.price = parseFloat(data.price)
    if (data.originalPrice) data.originalPrice = parseFloat(data.originalPrice)
    if (data.stock) data.stock = parseInt(data.stock)
    if (data.categoryId) data.categoryId = parseInt(data.categoryId)

    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data
    })

    res.json(product)
  } catch (error) {
    console.error('更新商品失败:', error)
    res.status(500).json({ error: '更新商品失败' })
  }
}

// 删除商品
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.product.delete({
      where: { id: parseInt(id) }
    })

    res.json({ success: true })
  } catch (error) {
    console.error('删除商品失败:', error)
    res.status(500).json({ error: '删除商品失败' })
  }
}

// ========== 订单管理 ==========

// 获取订单列表
const getOrders = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 20 } = req.query
    const where = {}

    if (search) {
      where.OR = [
        { orderNo: { contains: search } },
        { receiverName: { contains: search } },
        { receiverPhone: { contains: search } }
      ]
    }

    if (status) {
      where.status = status
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        items: true,
        user: { select: { id: true, nickname: true, email: true } }
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: parseInt(limit)
    })

    const total = await prisma.order.count({ where })

    res.json({
      orders,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error('获取订单列表失败:', error)
    res.status(500).json({ error: '获取订单列表失败' })
  }
}

// 获取订单详情
const getOrder = async (req, res) => {
  try {
    const { id } = req.params

    const order = await prisma.order.findFirst({
      where: { id: parseInt(id) },
      include: {
        items: true,
        user: { select: { id: true, nickname: true, email: true } }
      }
    })

    if (!order) {
      return res.status(404).json({ error: '订单不存在' })
    }

    res.json(order)
  } catch (error) {
    console.error('获取订单详情失败:', error)
    res.status(500).json({ error: '获取订单详情失败' })
  }
}

// 发货
const shipOrder = async (req, res) => {
  try {
    const { id } = req.params
    const { trackingCompany, trackingNumber } = req.body

    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        status: 'SHIPPED',
        shippedAt: new Date(),
        trackingCompany: trackingCompany || null,
        trackingNumber: trackingNumber || null
      }
    })

    res.json(order)
  } catch (error) {
    console.error('发货失败:', error)
    res.status(500).json({ error: '发货失败' })
  }
}

// 确认收货
const confirmOrder = async (req, res) => {
  try {
    const { id } = req.params

    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        status: 'RECEIVED',
        receivedAt: new Date()
      }
    })

    res.json(order)
  } catch (error) {
    console.error('确认收货失败:', error)
    res.status(500).json({ error: '确认收货失败' })
  }
}

// ========== 用户管理 ==========

// 获取用户列表
const getUsers = async (req, res) => {
  try {
    const { search, role, page = 1, limit = 20 } = req.query
    const where = {}

    if (search) {
      where.OR = [
        { nickname: { contains: search } },
        { email: { contains: search } }
      ]
    }

    if (role) {
      where.role = role
    }

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        nickname: true,
        role: true,
        createdAt: true
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: parseInt(limit)
    })

    const total = await prisma.user.count({ where })

    res.json({
      users,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error('获取用户列表失败:', error)
    res.status(500).json({ error: '获取用户列表失败' })
  }
}

// 更新用户角色
const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params
    const { role } = req.body

    if (!['CUSTOMER', 'MERCHANT', 'ADMIN'].includes(role)) {
      return res.status(400).json({ error: '无效的角色' })
    }

    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { role }
    })

    res.json(user)
  } catch (error) {
    console.error('更新用户角色失败:', error)
    res.status(500).json({ error: '更新用户角色失败' })
  }
}

module.exports = {
  getStats,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getOrders,
  getOrder,
  shipOrder,
  confirmOrder,
  getUsers,
  updateUserRole
}
