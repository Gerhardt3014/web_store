const express = require('express')
const router = express.Router()
const { getCart, addToCart, updateCart, removeFromCart } = require('../controllers/cartController')
const authMiddleware = require('../middlewares/auth')

// 所有购物车路由都需要认证
router.use(authMiddleware)

router.get('/', getCart)
router.post('/', addToCart)
router.put('/:id', updateCart)
router.delete('/:id', removeFromCart)

module.exports = router
