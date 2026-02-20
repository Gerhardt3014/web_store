<template>
  <div class="min-h-screen bg-surface">
    <div class="max-w-7xl mx-auto px-6 py-8">
      <h1 class="text-3xl font-heading font-bold text-primary-dark mb-8">{{ t('admin.orders.title') }}</h1>

      <!-- 筛选 -->
      <div class="bg-white rounded-2xl p-4 shadow-sm mb-6">
        <div class="flex flex-wrap gap-4">
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="t('admin.orders.orderNo')"
            class="flex-1 min-w-[200px] px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none"
          >
          <select v-model="statusFilter" class="px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
            <option value="">{{ t('common.all') }} {{ t('admin.orders.status') }}</option>
            <option value="PENDING">{{ t('orderPage.status.PENDING') }}</option>
            <option value="PAID">{{ t('orderPage.status.PAID') }}</option>
            <option value="SHIPPED">{{ t('orderPage.status.SHIPPED') }}</option>
            <option value="RECEIVED">{{ t('orderPage.status.RECEIVED') }}</option>
            <option value="CANCELLED">{{ t('orderPage.status.CANCELLED') }}</option>
          </select>
          <button @click="fetchOrders" class="btn-primary py-2 px-6">
            {{ t('common.search') }}
          </button>
        </div>
      </div>

      <!-- 订单列表 -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div v-if="loading" class="py-12 text-center">
          <div class="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>

        <div v-else-if="orders.length === 0" class="py-12 text-center text-gray-500">
          {{ t('orderPage.empty') }}
        </div>

        <table v-else class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.orders.orderNo') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.orders.buyer') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.orders.amount') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.orders.status') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.orders.createTime') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('common.action') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id" class="border-t border-gray-100 hover:bg-gray-50">
              <td class="py-4 px-6 text-sm font-mono">{{ order.orderNo }}</td>
              <td class="py-4 px-6">
                <div>
                  <p class="font-medium">{{ order.receiverName }}</p>
                  <p class="text-sm text-gray-500">{{ order.receiverPhone }}</p>
                </div>
              </td>
              <td class="py-4 px-6 text-accent font-bold">¥{{ order.totalAmount }}</td>
              <td class="py-4 px-6">
                <span :class="getStatusClass(order.status)" class="text-xs px-2 py-1 rounded-full">
                  {{ t(`orderPage.status.${order.status}`) }}
                </span>
              </td>
              <td class="py-4 px-6 text-sm text-gray-500">{{ formatDate(order.createdAt) }}</td>
              <td class="py-4 px-6">
                <div class="flex gap-2">
                  <button @click="viewOrder(order)" class="text-primary hover:text-primary-dark">
                    {{ t('common.edit') }}
                  </button>
                  <button v-if="order.status === 'PAID'" @click="openShipModal(order)" class="text-green-500 hover:text-green-600">
                    {{ t('admin.orders.ship') }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分页 -->
      <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-6">
        <button
          v-for="page in totalPages"
          :key="page"
          @click="currentPage = page; fetchOrders()"
          :class="[
            'px-4 py-2 rounded-xl transition-colors',
            currentPage === page ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
          ]"
        >
          {{ page }}
        </button>
      </div>
    </div>

    <!-- 订单详情弹窗 -->
    <div v-if="showDetail" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h2 class="text-2xl font-heading font-bold text-primary-dark mb-6">
          {{ t('admin.orders.orderNo') }}: {{ selectedOrder?.orderNo }}
        </h2>

        <div v-if="selectedOrder" class="space-y-6">
          <!-- 收货信息 -->
          <div class="bg-surface rounded-xl p-4">
            <h3 class="font-semibold text-primary-dark mb-2">{{ t('checkout.shippingAddress') }}</h3>
            <p>{{ selectedOrder.receiverName }} {{ selectedOrder.receiverPhone }}</p>
            <p class="text-sm text-gray-500">{{ selectedOrder.receiverAddress }}</p>
          </div>

          <!-- 物流信息 (已发货订单) -->
          <div v-if="selectedOrder.trackingCompany || selectedOrder.trackingNumber" class="bg-blue-50 rounded-xl p-4">
            <h3 class="font-semibold text-blue-700 mb-2">{{ t('orderPage.logistics') }}</h3>
            <p v-if="selectedOrder.trackingCompany">{{ t('orderPage.trackingCompany') }}: {{ selectedOrder.trackingCompany }}</p>
            <p v-if="selectedOrder.trackingNumber">{{ t('orderPage.trackingNumber') }}: {{ selectedOrder.trackingNumber }}</p>
          </div>

          <!-- 商品列表 -->
          <div>
            <h3 class="font-semibold text-primary-dark mb-3">{{ t('checkout.orderSummary') }}</h3>
            <div v-for="item in selectedOrder.items" :key="item.id" class="flex items-center gap-4 py-3 border-b border-gray-100">
              <img :src="item.productImage" class="w-12 h-12 rounded-lg object-cover">
              <div class="flex-1">
                <p class="font-medium">{{ item.productName }}</p>
                <p class="text-sm text-gray-500">x{{ item.quantity }}</p>
              </div>
              <p class="text-accent font-bold">¥{{ item.price }}</p>
            </div>
          </div>

          <!-- 金额 -->
          <div class="text-right">
            <p class="text-2xl font-bold text-accent">¥{{ selectedOrder.totalAmount }}</p>
          </div>

          <!-- 操作按钮 -->
          <div class="flex gap-4">
            <button v-if="selectedOrder.status === 'PAID'" @click="openShipModal(selectedOrder)" class="btn-primary flex-1 py-3">
              {{ t('admin.orders.ship') }}
            </button>
            <button v-if="selectedOrder.status === 'SHIPPED'" @click="confirmReceive(selectedOrder)" class="btn-primary flex-1 py-3">
              {{ t('admin.orders.confirm') }}
            </button>
            <button @click="showDetail = false" class="flex-1 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50">
              {{ t('common.cancel') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 发货弹窗 -->
    <div v-if="showShipModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-3xl p-8 max-w-md w-full">
        <h2 class="text-2xl font-heading font-bold text-primary-dark mb-6">
          {{ t('admin.orders.ship') }}
        </h2>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">{{ t('orderPage.trackingCompany') }}</label>
            <select v-model="shipForm.trackingCompany" class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
              <option value="">{{ t('common.select') }}</option>
              <option value="顺丰速运">顺丰速运</option>
              <option value="中通快递">中通快递</option>
              <option value="圆通速递">圆通速递</option>
              <option value="韵达快递">韵达快递</option>
              <option value="申通快递">申通快递</option>
              <option value="极兔速递">极兔速递</option>
              <option value="京东物流">京东物流</option>
              <option value="EMS">EMS</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">{{ t('orderPage.trackingNumber') }}</label>
            <input
              v-model="shipForm.trackingNumber"
              type="text"
              :placeholder="t('admin.orders.enterTrackingNumber')"
              class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:outline-none"
            >
          </div>
        </div>

        <div class="flex gap-4 mt-6">
          <button @click="showShipModal = false" class="flex-1 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50">
            {{ t('common.cancel') }}
          </button>
          <button @click="shipOrder" :disabled="shipping" class="flex-1 btn-primary py-3 flex items-center justify-center">
            <div v-if="shipping" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            {{ t('common.confirm') }}
          </button>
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

const orders = ref([])
const loading = ref(true)
const searchQuery = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const totalPages = ref(1)
const showDetail = ref(false)
const selectedOrder = ref(null)
const showShipModal = ref(false)
const shipping = ref(false)
const shipForm = ref({
  trackingCompany: '',
  trackingNumber: ''
})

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

const fetchOrders = async () => {
  loading.value = true
  try {
    const data = await adminApi.getOrders({
      page: currentPage.value,
      search: searchQuery.value,
      status: statusFilter.value
    })
    orders.value = data.orders || []
    totalPages.value = data.totalPages || 1
  } catch (error) {
    console.error('获取订单列表失败:', error)
  } finally {
    loading.value = false
  }
}

const viewOrder = (order) => {
  selectedOrder.value = order
  showDetail.value = true
}

const openShipModal = (order) => {
  selectedOrder.value = order
  shipForm.value = {
    trackingCompany: '',
    trackingNumber: ''
  }
  showDetail.value = false
  showShipModal.value = true
}

const shipOrder = async () => {
  shipping.value = true
  try {
    await adminApi.shipOrder(selectedOrder.value.id, shipForm.value)
    showShipModal.value = false
    fetchOrders()
  } catch (error) {
    alert(error.error || '发货失败')
  } finally {
    shipping.value = false
  }
}

const confirmReceive = async (order) => {
  if (!confirm('确认收货吗？')) return
  try {
    await adminApi.confirmOrder(order.id)
    showDetail.value = false
    fetchOrders()
  } catch (error) {
    alert(error.error || '确认失败')
  }
}

onMounted(() => {
  fetchOrders()
})
</script>
