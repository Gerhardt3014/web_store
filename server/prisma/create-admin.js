const prisma = require('../src/config/database')
const { hashPassword } = require('../src/utils/auth')

async function createAdmin() {
  try {
    // 检查是否已存在
    const existing = await prisma.user.findUnique({
      where: { email: 'admin@petjoy.com' }
    })

    if (existing) {
      console.log('管理员账户已存在')
      console.log('邮箱: admin@petjoy.com')
      console.log('密码: admin123')
      console.log('角色:', existing.role)
      await prisma.$disconnect()
      return
    }

    // 创建管理员
    const hashedPassword = await hashPassword('admin123')
    const admin = await prisma.user.create({
      data: {
        email: 'admin@petjoy.com',
        password: hashedPassword,
        nickname: 'Admin',
        role: 'ADMIN'
      }
    })

    console.log('✓ 管理员账户创建成功!')
    console.log('邮箱: admin@petjoy.com')
    console.log('密码: admin123')
    console.log('角色:', admin.role)

    // 创建商家账户
    const merchantExists = await prisma.user.findUnique({
      where: { email: 'merchant@petjoy.com' }
    })

    if (!merchantExists) {
      const merchantPassword = await hashPassword('merchant123')
      const merchant = await prisma.user.create({
        data: {
          email: 'merchant@petjoy.com',
          password: merchantPassword,
          nickname: 'Merchant',
          role: 'MERCHANT'
        }
      })
      console.log('\n✓ 商家账户创建成功!')
      console.log('邮箱: merchant@petjoy.com')
      console.log('密码: merchant123')
      console.log('角色:', merchant.role)
    }

    await prisma.$disconnect()
  } catch (error) {
    console.error('创建管理员失败:', error)
    process.exit(1)
  }
}

createAdmin()
