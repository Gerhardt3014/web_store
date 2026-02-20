const prisma = require('../config/database')

// 获取用户地址列表
const getAddresses = async (req, res) => {
  try {
    const addresses = await prisma.address.findMany({
      where: { userId: req.user.id },
      orderBy: [
        { isDefault: 'desc' },
        { createdAt: 'desc' }
      ]
    })
    res.json(addresses)
  } catch (error) {
    res.status(500).json({ error: '获取地址失败' })
  }
}

// 添加地址
const addAddress = async (req, res) => {
  try {
    const { name, phone, province, city, district, detail, isDefault } = req.body

    if (!name || !phone || !detail) {
      return res.status(400).json({ error: '请填写完整信息' })
    }

    // 如果设为默认，先取消其他默认地址
    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId: req.user.id, isDefault: true },
        data: { isDefault: false }
      })
    }

    const address = await prisma.address.create({
      data: {
        userId: req.user.id,
        name,
        phone,
        province: province || '',
        city: city || '',
        district: district || '',
        detail,
        isDefault: isDefault || false
      }
    })

    res.json({ message: '添加成功', address })
  } catch (error) {
    console.error('添加地址错误:', error)
    res.status(500).json({ error: '添加地址失败' })
  }
}

// 更新地址
const updateAddress = async (req, res) => {
  try {
    const { id } = req.params
    const { name, phone, province, city, district, detail, isDefault } = req.body

    // 验证地址属于当前用户
    const existing = await prisma.address.findFirst({
      where: { id: parseInt(id), userId: req.user.id }
    })

    if (!existing) {
      return res.status(404).json({ error: '地址不存在' })
    }

    // 如果设为默认，先取消其他默认地址
    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId: req.user.id, isDefault: true },
        data: { isDefault: false }
      })
    }

    const address = await prisma.address.update({
      where: { id: parseInt(id) },
      data: {
        name,
        phone,
        province: province || '',
        city: city || '',
        district: district || '',
        detail,
        isDefault: isDefault || false
      }
    })

    res.json({ message: '更新成功', address })
  } catch (error) {
    res.status(500).json({ error: '更新地址失败' })
  }
}

// 删除地址
const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params

    // 验证地址属于当前用户
    const existing = await prisma.address.findFirst({
      where: { id: parseInt(id), userId: req.user.id }
    })

    if (!existing) {
      return res.status(404).json({ error: '地址不存在' })
    }

    await prisma.address.delete({
      where: { id: parseInt(id) }
    })

    res.json({ message: '删除成功' })
  } catch (error) {
    res.status(500).json({ error: '删除地址失败' })
  }
}

// 设置默认地址
const setDefault = async (req, res) => {
  try {
    const { id } = req.params

    // 验证地址属于当前用户
    const existing = await prisma.address.findFirst({
      where: { id: parseInt(id), userId: req.user.id }
    })

    if (!existing) {
      return res.status(404).json({ error: '地址不存在' })
    }

    // 取消其他默认地址
    await prisma.address.updateMany({
      where: { userId: req.user.id, isDefault: true },
      data: { isDefault: false }
    })

    // 设置当前为默认
    await prisma.address.update({
      where: { id: parseInt(id) },
      data: { isDefault: true }
    })

    res.json({ message: '设置成功' })
  } catch (error) {
    res.status(500).json({ error: '设置默认地址失败' })
  }
}

module.exports = {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefault
}
