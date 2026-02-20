const express = require('express')
const router = express.Router()
const adminController = require('../controllers/adminController')
const authMiddleware = require('../middlewares/auth')

// 所有管理路由都需要认证
router.use(authMiddleware)

// 检查管理员权限
router.use((req, res, next) => {
  if (req.user.role !== 'ADMIN' && req.user.role !== 'MERCHANT') {
    return res.status(403).json({ error: '无权访问' })
  }
  next()
})

// 统计数据
router.get('/stats', adminController.getStats)

// 商品管理
router.get('/products', adminController.getProducts)
router.post('/products', adminController.createProduct)
router.put('/products/:id', adminController.updateProduct)
router.delete('/products/:id', adminController.deleteProduct)

// 订单管理
router.get('/orders', adminController.getOrders)
router.get('/orders/:id', adminController.getOrder)
router.post('/orders/:id/ship', adminController.shipOrder)
router.post('/orders/:id/confirm', adminController.confirmOrder)

// 用户管理（仅ADMIN）
router.get('/users', (req, res, next) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: '无权访问' })
  }
  next()
}, adminController.getUsers)

router.put('/users/:id/role', (req, res, next) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: '无权访问' })
  }
  next()
}, adminController.updateUserRole)

module.exports = router
