import api from './index'

// 商品相关
export const productApi = {
  // 获取商品列表
  getProducts: (params) => api.get('/products', { params }),

  // 获取商品详情
  getProduct: (id) => api.get(`/products/${id}`),

  // 获取分类列表
  getCategories: () => api.get('/products/categories')
}

// 购物车相关
export const cartApi = {
  // 获取购物车
  getCart: () => api.get('/cart'),

  // 添加到购物车
  addToCart: (productId, quantity = 1) => api.post('/cart', { productId, quantity }),

  // 更新购物车
  updateCart: (id, quantity) => api.put(`/cart/${id}`, { quantity }),

  // 删除购物车项
  removeFromCart: (id) => api.delete(`/cart/${id}`)
}

// 用户认证相关
export const authApi = {
  // 登录
  login: (account, password) => api.post('/auth/login', { account, password }),

  // 注册
  register: (data) => api.post('/auth/register', data),

  // 获取用户信息
  getProfile: () => api.get('/auth/profile')
}

// 订单相关
export const orderApi = {
  // 创建订单
  createOrder: (data) => api.post('/orders', data),

  // 确认支付
  payOrder: (id) => api.post(`/orders/${id}/pay`),

  // 获取订单列表
  getOrders: () => api.get('/orders'),

  // 获取订单详情
  getOrder: (id) => api.get(`/orders/${id}`),

  // 取消订单
  cancelOrder: (id) => api.post(`/orders/${id}/cancel`),

  // 确认收货
  confirmOrder: (id) => api.post(`/orders/${id}/confirm`)
}

// 地址相关
export const addressApi = {
  // 获取地址列表
  getAddresses: () => api.get('/addresses'),

  // 添加地址
  addAddress: (data) => api.post('/addresses', data),

  // 更新地址
  updateAddress: (id, data) => api.put(`/addresses/${id}`, data),

  // 删除地址
  deleteAddress: (id) => api.delete(`/addresses/${id}`),

  // 设置默认地址
  setDefault: (id) => api.put(`/addresses/${id}/default`)
}

// 管理后台相关
export const adminApi = {
  // 获取统计数据
  getStats: () => api.get('/admin/stats'),

  // 商品管理
  getProducts: (params) => api.get('/admin/products', { params }),
  createProduct: (data) => api.post('/admin/products', data),
  updateProduct: (id, data) => api.put(`/admin/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/admin/products/${id}`),

  // 订单管理
  getOrders: (params) => api.get('/admin/orders', { params }),
  getOrder: (id) => api.get(`/admin/orders/${id}`),
  shipOrder: (id, data) => api.post(`/admin/orders/${id}/ship`, data),
  confirmOrder: (id) => api.post(`/admin/orders/${id}/confirm`),

  // 用户管理
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role })
}
