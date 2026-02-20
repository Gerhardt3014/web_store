<template>
  <div class="min-h-screen bg-surface">
    <div class="max-w-7xl mx-auto px-6 py-8">
      <h1 class="text-3xl font-heading font-bold text-primary-dark mb-8">{{ t('admin.dashboard') }}</h1>

      <!-- 统计卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500">{{ t('admin.stats.totalSales') }}</p>
              <p class="text-2xl font-bold text-primary-dark">¥{{ stats.totalSales.toFixed(2) }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-pet-blue/20 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-pet-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500">{{ t('admin.stats.totalOrders') }}</p>
              <p class="text-2xl font-bold text-primary-dark">{{ stats.totalOrders }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-pet-green/20 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-pet-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500">{{ t('admin.stats.totalUsers') }}</p>
              <p class="text-2xl font-bold text-primary-dark">{{ stats.totalUsers }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-pet-purple/20 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-pet-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500">{{ t('admin.stats.totalProducts') }}</p>
              <p class="text-2xl font-bold text-primary-dark">{{ stats.totalProducts }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 快捷操作 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- 待处理订单 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-primary-dark">{{ t('admin.stats.pendingOrders') }}</h3>
            <span class="bg-pet-orange text-white text-sm px-3 py-1 rounded-full">{{ stats.pendingOrders }}</span>
          </div>
          <router-link to="/admin/orders" class="text-primary hover:text-primary-dark text-sm flex items-center gap-1">
            {{ t('admin.orderManagement') }}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>

        <!-- 库存不足 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-primary-dark">{{ t('admin.stats.lowStock') }}</h3>
            <span class="bg-red-500 text-white text-sm px-3 py-1 rounded-full">{{ stats.lowStock }}</span>
          </div>
          <router-link to="/admin/products" class="text-primary hover:text-primary-dark text-sm flex items-center gap-1">
            {{ t('admin.productManagement') }}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>

        <!-- 今日统计 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-500">{{ t('admin.stats.todaySales') }}</span>
              <span class="font-bold text-primary-dark">¥{{ stats.todaySales.toFixed(2) }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-500">{{ t('admin.stats.todayOrders') }}</span>
              <span class="font-bold text-primary-dark">{{ stats.todayOrders }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 最近订单 -->
      <div class="bg-white rounded-2xl p-6 shadow-sm mt-6">
        <h3 class="font-semibold text-primary-dark mb-4">{{ t('admin.orders.title') }}</h3>
        <div v-if="recentOrders.length === 0" class="text-center py-8 text-gray-500">
          {{ t('orderPage.empty') }}
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-100">
                <th class="text-left py-3 px-4 text-sm text-gray-500">{{ t('admin.orders.orderNo') }}</th>
                <th class="text-left py-3 px-4 text-sm text-gray-500">{{ t('admin.orders.buyer') }}</th>
                <th class="text-left py-3 px-4 text-sm text-gray-500">{{ t('admin.orders.amount') }}</th>
                <th class="text-left py-3 px-4 text-sm text-gray-500">{{ t('admin.orders.status') }}</th>
                <th class="text-left py-3 px-4 text-sm text-gray-500">{{ t('admin.orders.createTime') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id" class="border-b border-gray-50">
                <td class="py-3 px-4 text-sm">{{ order.orderNo }}</td>
                <td class="py-3 px-4 text-sm">{{ order.receiverName }}</td>
                <td class="py-3 px-4 text-sm text-accent font-bold">¥{{ order.totalAmount }}</td>
                <td class="py-3 px-4">
                  <span :class="getStatusClass(order.status)" class="text-xs px-2 py-1 rounded-full">
                    {{ t(`orderPage.status.${order.status}`) }}
                  </span>
                </td>
                <td class="py-3 px-4 text-sm text-gray-500">{{ formatDate(order.createdAt) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { adminApi } from '../../api/modules'

const { t } = useI18n()

const stats = ref({
  totalSales: 0,
  totalOrders: 0,
  totalUsers: 0,
  totalProducts: 0,
  todaySales: 0,
  todayOrders: 0,
  pendingOrders: 0,
  lowStock: 0
})

const recentOrders = ref([])

const getStatusClass = (status) => {
  const classes = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    PAID: 'bg-blue-100 text-blue-700',
    SHIPPED: 'bg-purple-100 text-purple-700',
    RECEIVED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-gray-100 text-gray-700'
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

const formatDate = (date) => {
  return new Date(date).toLocaleString()
}

const fetchStats = async () => {
  try {
    const data = await adminApi.getStats()
    stats.value = data
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}

const fetchRecentOrders = async () => {
  try {
    const data = await adminApi.getOrders({ limit: 5 })
    recentOrders.value = data.orders || []
  } catch (error) {
    console.error('获取最近订单失败:', error)
  }
}

onMounted(() => {
  fetchStats()
  fetchRecentOrders()
})
</script>
