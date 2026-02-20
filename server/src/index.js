require('dotenv').config()
const express = require('express')
const cors = require('cors')
const prisma = require('./config/database')

const app = express()

// 中间件
app.use(cors())
app.use(express.json())

// 请求日志
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`)
  next()
})

// 路由
app.get('/', (req, res) => {
  res.json({
    name: 'PetJoy API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      cart: '/api/cart'
    }
  })
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API 路由
app.use('/api/auth', require('./routes/auth'))
app.use('/api/products', require('./routes/products'))
app.use('/api/cart', require('./routes/cart'))
app.use('/api/orders', require('./routes/orders'))
app.use('/api/addresses', require('./routes/addresses'))
app.use('/api/admin', require('./routes/admin'))

// 404 处理
app.use((req, res) => {
  res.status(404).json({ error: '路由不存在' })
})

// 错误处理
app.use((err, req, res, next) => {
  console.error('错误:', err)
  res.status(500).json({ error: '服务器内部错误' })
})

// 启动服务
const PORT = process.env.PORT || 3000

async function startServer() {
  try {
    // 测试数据库连接
    await prisma.$connect()
    console.log('✓ 数据库连接成功')

    app.listen(PORT, () => {
      console.log(`\n🚀 PetJoy API 运行在 http://localhost:${PORT}`)
      console.log(`📌 健康检查: http://localhost:${PORT}/health\n`)
    })
  } catch (error) {
    console.error('数据库连接失败:', error)
    process.exit(1)
  }
}

startServer()

// 优雅关闭
process.on('SIGINT', async () => {
  await prisma.$disconnect()
  process.exit(0)
})
