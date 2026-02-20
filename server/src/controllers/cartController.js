const prisma = require('../config/database')

// 获取购物车
const getCart = async (req, res) => {
  try {
    const items = await prisma.cartItem.findMany({
      where: { userId: req.user.id },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            price: true,
            mainImage: true,
            stock: true,
            status: true
          }
        }
      }
    })

    res.json(items)
  } catch (error) {
    res.status(500).json({ error: '获取购物车失败' })
  }
}

// 添加到购物车
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body

    // 检查商品是否存在
    const product = await prisma.product.findUnique({
      where: { id: productId }
    })

    if (!product || product.status !== 1) {
      return res.status(404).json({ error: '商品不存在或已下架' })
    }

    // 检查库存
    if (product.stock < quantity) {
      return res.status(400).json({ error: '库存不足' })
    }

    // 查找或创建购物车项
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: {
          userId: req.user.id,
          productId
        }
      }
    })

    let cartItem
    if (existingItem) {
      cartItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity }
      })
    } else {
      cartItem = await prisma.cartItem.create({
        data: {
          userId: req.user.id,
          productId,
          quantity
        }
      })
    }

    res.json({ message: '添加成功', cartItem })
  } catch (error) {
    console.error('添加购物车错误:', error)
    res.status(500).json({ error: '添加购物车失败' })
  }
}

// 更新购物车数量
const updateCart = async (req, res) => {
  try {
    const { id } = req.params
    const { quantity } = req.body

    if (quantity < 1) {
      return res.status(400).json({ error: '数量不能小于1' })
    }

    const cartItem = await prisma.cartItem.findFirst({
      where: { id: parseInt(id), userId: req.user.id },
      include: { product: true }
    })

    if (!cartItem) {
      return res.status(404).json({ error: '购物车项不存在' })
    }

    if (cartItem.product.stock < quantity) {
      return res.status(400).json({ error: '库存不足' })
    }

    const updated = await prisma.cartItem.update({
      where: { id: parseInt(id) },
      data: { quantity }
    })

    res.json(updated)
  } catch (error) {
    res.status(500).json({ error: '更新购物车失败' })
  }
}

// 删除购物车项
const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.cartItem.deleteMany({
      where: { id: parseInt(id), userId: req.user.id }
    })

    res.json({ message: '删除成功' })
  } catch (error) {
    res.status(500).json({ error: '删除失败' })
  }
}

module.exports = { getCart, addToCart, updateCart, removeFromCart }
