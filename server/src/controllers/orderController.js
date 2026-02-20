const prisma = require('../config/database')

// 创建订单
const createOrder = async (req, res) => {
  try {
    const { items, address } = req.body
    const userId = req.user.id

    if (!items || items.length === 0) {
      return res.status(400).json({ error: '请选择商品' })
    }

    if (!address || !address.name || !address.phone || !address.detail) {
      return res.status(400).json({ error: '请填写完整收货地址' })
    }

    // 获取商品信息
    const productIds = items.map(item => item.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } }
    })

    // 计算总价
    let totalAmount = 0
    const orderItems = items.map(item => {
      const product = products.find(p => p.id === item.productId)
      if (!product) throw new Error(`商品 ${item.productId} 不存在`)
      if (product.stock < item.quantity) throw new Error(`${product.name} 库存不足`)

      const price = parseFloat(product.price)
      totalAmount += price * item.quantity

      return {
        productId: product.id,
        productName: product.name,
        productImage: product.mainImage,
        price,
        quantity: item.quantity
      }
    })

    // 生成订单号
    const orderNo = 'PJ' + Date.now() + Math.random().toString(36).substr(2, 4).toUpperCase()

    // 创建订单
    const order = await prisma.order.create({
      data: {
        orderNo,
        userId,
        totalAmount,
        payAmount: totalAmount,
        receiverName: address.name,
        receiverPhone: address.phone,
        receiverAddress: `${address.province || ''}${address.city || ''}${address.district || ''}${address.detail}`,
        status: 'PENDING',
        items: {
          create: orderItems
        }
      },
      include: {
        items: true
      }
    })

    // 更新库存
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } }
      })
    }

    // 清空购物车中已下单的商品
    await prisma.cartItem.deleteMany({
      where: {
        userId,
        productId: { in: productIds }
      }
    })

    res.json({
      message: '订单创建成功',
      order
    })
  } catch (error) {
    console.error('创建订单错误:', error)
    res.status(500).json({ error: error.message || '创建订单失败' })
  }
}

// 确认付款
const payOrder = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id

    const order = await prisma.order.findFirst({
      where: { id: parseInt(id), userId }
    })

    if (!order) {
      return res.status(404).json({ error: '订单不存在' })
    }

    if (order.status !== 'PENDING') {
      return res.status(400).json({ error: '订单状态不正确' })
    }

    const updated = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        status: 'PAID',
        paidAt: new Date()
      }
    })

    res.json({
      message: '支付成功',
      order: updated
    })
  } catch (error) {
    res.status(500).json({ error: '支付失败' })
  }
}

// 获取订单列表
const getOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: {
        items: true
      },
      orderBy: { createdAt: 'desc' }
    })

    res.json(orders)
  } catch (error) {
    res.status(500).json({ error: '获取订单失败' })
  }
}

// 获取订单详情
const getOrder = async (req, res) => {
  try {
    const { id } = req.params

    const order = await prisma.order.findFirst({
      where: { id: parseInt(id), userId: req.user.id },
      include: {
        items: true
      }
    })

    if (!order) {
      return res.status(404).json({ error: '订单不存在' })
    }

    res.json(order)
  } catch (error) {
    res.status(500).json({ error: '获取订单失败' })
  }
}

// 取消订单
const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id

    const order = await prisma.order.findFirst({
      where: { id: parseInt(id), userId },
      include: { items: true }
    })

    if (!order) {
      return res.status(404).json({ error: '订单不存在' })
    }

    if (order.status !== 'PENDING') {
      return res.status(400).json({ error: '只能取消待付款订单' })
    }

    // 恢复库存
    for (const item of order.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } }
      })
    }

    const updated = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { status: 'CANCELLED' }
    })

    res.json({
      message: '订单已取消',
      order: updated
    })
  } catch (error) {
    console.error('取消订单错误:', error)
    res.status(500).json({ error: '取消订单失败' })
  }
}

// 确认收货
const confirmReceipt = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id

    const order = await prisma.order.findFirst({
      where: { id: parseInt(id), userId }
    })

    if (!order) {
      return res.status(404).json({ error: '订单不存在' })
    }

    if (order.status !== 'SHIPPED') {
      return res.status(400).json({ error: '只能确认已发货的订单' })
    }

    const updated = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        status: 'RECEIVED',
        receivedAt: new Date()
      }
    })

    res.json({
      message: '确认收货成功',
      order: updated
    })
  } catch (error) {
    console.error('确认收货错误:', error)
    res.status(500).json({ error: '确认收货失败' })
  }
}

module.exports = { createOrder, payOrder, getOrders, getOrder, cancelOrder, confirmReceipt }
