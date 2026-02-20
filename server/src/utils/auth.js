const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'petjoy-secret'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

// 密码加密
const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10)
}

// 验证密码
const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash)
}

// 生成 Token
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

// 验证 Token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    return null
  }
}

module.exports = {
  hashPassword,
  comparePassword,
  generateToken,
  verifyToken
}
