# 电商平台

一个完整的在线购物平台。

## 技术栈

- **前端**: Vue 3 + Vite + Pinia + Tailwind CSS
- **后端**: Node.js + Express + Prisma
- **数据库**: MySQL

## 本地开发环境配置

### 前置要求

1. Node.js >= 18 (当前 v20.20.0 ✓)
2. MySQL >= 8.0

### 安装 MySQL

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install -y mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql

# 安全配置（可选但推荐）
sudo mysql_secure_installation
```

**创建数据库:**
```bash
sudo mysql -u root -p
```

```sql
CREATE DATABASE ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'ecom_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON ecommerce.* TO 'ecom_user'@'localhost';
FLUSH PRIVILEGES;
```

### 启动项目

**后端:**
```bash
cd server
cp .env.example .env
# 编辑 .env 修改数据库连接信息
npm install
npm run db:push    # 同步数据库结构
npm run dev
```

**前端:**
```bash
cd client
npm install
npm run dev
```

## 项目结构

```
├── client/           # 前端项目
├── server/           # 后端项目
│   ├── src/
│   │   ├── routes/       # 路由
│   │   ├── controllers/  # 控制器
│   │   ├── middlewares/  # 中间件
│   │   ├── utils/        # 工具函数
│   │   └── config/       # 配置
│   └── prisma/           # 数据库 schema
└── docs/                 # 文档
```

## API

启动后端后访问: http://localhost:3000
