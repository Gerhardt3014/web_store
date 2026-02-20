const { verifyToken } = require('../utils/auth')

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')

    if (!token) {
      return res.status(401).json({ error: '请先登录' })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(401).json({ error: 'Token 无效或已过期' })
    }

    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ error: '认证失败' })
  }
}

module.exports = authMiddleware
