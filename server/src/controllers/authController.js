const prisma = require('../config/database')
const { hashPassword, comparePassword, generateToken } = require('../utils/auth')

// 注册
const register = async (req, res) => {
  try {
    const { email, phone, password, nickname } = req.body

    // 检查用户是否存在
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { phone }]
      }
    })

    if (existingUser) {
      return res.status(400).json({ error: '邮箱或手机号已被注册' })
    }

    // 创建用户
    const hashedPassword = await hashPassword(password)
    const user = await prisma.user.create({
      data: {
        email,
        phone,
        password: hashedPassword,
        nickname: nickname || email.split('@')[0]
      }
    })

    // 生成 token
    const token = generateToken({ id: user.id, email: user.email, role: user.role })

    res.status(201).json({
      message: '注册成功',
      user: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        role: user.role
      },
      token
    })
  } catch (error) {
    console.error('注册错误:', error)
    res.status(500).json({ error: '注册失败' })
  }
}

// 登录
const login = async (req, res) => {
  try {
    const { account, password } = req.body // account 可以是邮箱或手机号

    // 查找用户
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: account }, { phone: account }]
      }
    })

    if (!user) {
      return res.status(401).json({ error: '用户不存在' })
    }

    // 验证密码
    const isValid = await comparePassword(password, user.password)
    if (!isValid) {
      return res.status(401).json({ error: '密码错误' })
    }

    // 生成 token
    const token = generateToken({ id: user.id, email: user.email, role: user.role })

    res.json({
      message: '登录成功',
      user: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        avatar: user.avatar,
        role: user.role
      },
      token
    })
  } catch (error) {
    console.error('登录错误:', error)
    res.status(500).json({ error: '登录失败' })
  }
}

// 获取当前用户信息
const getProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        phone: true,
        nickname: true,
        avatar: true,
        role: true,
        createdAt: true
      }
    })

    if (!user) {
      return res.status(404).json({ error: '用户不存在' })
    }

    res.json(user)
  } catch (error) {
    res.status(500).json({ error: '获取用户信息失败' })
  }
}

module.exports = { register, login, getProfile }
