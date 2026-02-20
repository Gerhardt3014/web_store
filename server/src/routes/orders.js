const express = require('express')
const router = express.Router()
const { createOrder, payOrder, getOrders, getOrder, cancelOrder, confirmReceipt } = require('../controllers/orderController')
const authMiddleware = require('../middlewares/auth')

// 所有订单路由都需要认证
router.use(authMiddleware)

router.post('/', createOrder)
router.post('/:id/pay', payOrder)
router.post('/:id/cancel', cancelOrder)
router.post('/:id/confirm', confirmReceipt)
router.get('/', getOrders)
router.get('/:id', getOrder)

module.exports = router
