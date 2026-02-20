const express = require('express')
const router = express.Router()
const { getProducts, getProduct, getCategories } = require('../controllers/productController')

// 公开路由
router.get('/categories', getCategories)
router.get('/', getProducts)
router.get('/:id', getProduct)

module.exports = router
