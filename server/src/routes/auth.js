const express = require('express')
const router = express.Router()
const { register, login, getProfile } = require('../controllers/authController')
const authMiddleware = require('../middlewares/auth')

// 公开路由
router.post('/register', register)
router.post('/login', login)

// 需要认证的路由
router.get('/profile', authMiddleware, getProfile)

module.exports = router
