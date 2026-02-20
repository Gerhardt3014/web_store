<template>
  <div class="max-w-5xl mx-auto px-6 py-8">
    <h1 class="text-3xl font-heading font-bold text-primary-dark mb-8">{{ t('orderPage.title') }}</h1>

    <!-- 未登录 -->
    <div v-if="!isLoggedIn" class="bg-white rounded-2xl p-12 text-center shadow-sm">
      <p class="text-gray-500 mb-4">{{ t('product.pleaseLogin') }}</p>
      <router-link to="/login" class="btn-primary inline-block">{{ t('common.login') }}</router-link>
    </div>

    <!-- Loading -->
    <div v-else-if="loading" class="text-center py-20">
      <div class="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
    </div>

    <!-- Empty -->
    <div v-else-if="orders.length === 0" class="bg-white rounded-2xl p-12 text-center shadow-sm">
      <div class="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
        <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <p class="text-gray-500 mb-4">{{ t('orderPage.empty') }}</p>
      <router-link to="/products" class="btn-primary inline-block">{{ t('orderPage.goShopping') }}</router-link>
    </div>

    <!-- Orders List -->
    <div v-else class="space-y-4">
      <div v-for="order in orders" :key="order.id" class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <!-- Order Header -->
        <div class="flex items-center justify-between px-6 py-4 bg-surface/50">
          <div class="flex items-center gap-4">
            <span class="text-sm text-gray-500">{{ t('orderPage.orderNo') }}: {{ order.orderNo }}</span>
            <span class="text-sm text-gray-500">{{ formatDate(order.createdAt) }}</span>
          </div>
          <span :class="[
            'px-3 py-1 rounded-full text-sm font-medium',
            getStatusClass(order.status)
          ]">
            {{ t(`orderPage.status.${order.status}`) }}
          </span>
        </div>

        <!-- Order Items -->
        <div class="p-6">
          <div v-for="item in order.items" :key="item.id" class="flex items-center gap-4 py-3">
            <img :src="item.productImage" class="w-16 h-16 rounded-xl object-cover">
            <div class="flex-1">
              <h3 class="font-medium text-primary-dark">{{ item.productName }}</h3>
            </div>
            <div class="text-gray-500">x{{ item.quantity }}</div>
            <div class="text-accent font-bold">¥{{ item.price }}</div>
          </div>
        </div>

        <!-- Logistics Tracking (for shipped orders) -->
        <div v-if="order.status === 'SHIPPED' || order.status === 'RECEIVED'" class="px-6 py-4 bg-blue-50/50 border-t border-gray-100">
          <div class="flex items-center gap-2 mb-3">
            <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
            <span class="font-semibold text-blue-700">{{ t('orderPage.logistics') }}</span>
          </div>

          <!-- Tracking Info -->
          <div v-if="order.trackingCompany || order.trackingNumber" class="text-sm text-gray-600 mb-3">
            <span v-if="order.trackingCompany">{{ t('orderPage.trackingCompany') }}: {{ order.trackingCompany }}</span>
            <span v-if="order.trackingNumber" class="ml-4">{{ t('orderPage.trackingNumber') }}: <span class="font-mono font-semibold">{{ order.trackingNumber }}</span></span>
          </div>

          <!-- Tracking Timeline -->
          <div class="relative pl-6">
            <div class="absolute left-2 top-2 bottom-2 w-0.5 bg-blue-200"></div>

            <!-- Received -->
            <div v-if="order.status === 'RECEIVED'" class="relative mb-4">
              <div class="absolute -left-4 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              <div class="ml-4">
                <p class="font-semibold text-green-600">{{ t('orderPage.timeline.received') }}</p>
                <p class="text-sm text-gray-500">{{ formatDate(order.receivedAt) }}</p>
              </div>
            </div>

            <!-- Shipped -->
            <div class="relative mb-4">
              <div :class="['absolute -left-4 w-4 h-4 rounded-full border-2 border-white', order.status === 'RECEIVED' ? 'bg-green-500' : 'bg-blue-500']"></div>
              <div class="ml-4">
                <p :class="['font-semibold', order.status === 'RECEIVED' ? 'text-green-600' : 'text-blue-600']">{{ t('orderPage.timeline.shipped') }}</p>
                <p class="text-sm text-gray-500">{{ formatDate(order.shippedAt) }}</p>
                <p class="text-sm text-gray-500 mt-1">{{ t('orderPage.timeline.shippedDesc') }}</p>
              </div>
            </div>

            <!-- Paid -->
            <div class="relative mb-4">
              <div class="absolute -left-4 w-4 h-4 bg-gray-300 rounded-full border-2 border-white"></div>
              <div class="ml-4">
                <p class="font-semibold text-gray-600">{{ t('orderPage.timeline.paid') }}</p>
                <p class="text-sm text-gray-500">{{ formatDate(order.paidAt) }}</p>
              </div>
            </div>

            <!-- Order Created -->
            <div class="relative">
              <div class="absolute -left-4 w-4 h-4 bg-gray-300 rounded-full border-2 border-white"></div>
              <div class="ml-4">
                <p class="font-semibold text-gray-600">{{ t('orderPage.timeline.created') }}</p>
                <p class="text-sm text-gray-500">{{ formatDate(order.createdAt) }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Footer -->
        <div class="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <div class="text-sm text-gray-500">
            {{ t('orderPage.receiver') }}: {{ order.receiverName }} {{ order.receiverPhone }}
          </div>
          <div class="flex items-center gap-4">
            <span class="text-gray-500">{{ t('orderPage.itemCount', { count: order.items.length }) }}</span>
            <span class="text-lg font-bold text-accent">¥{{ order.payAmount }}</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-surface/30">
          <button
            v-if="order.status === 'PENDING'"
            @click="cancelOrder(order.id)"
            class="px-4 py-2 border border-gray-300 rounded-xl text-gray-600 hover:border-red-500 hover:text-red-500 transition-colors text-sm"
          >
            {{ t('orderPage.cancel') }}
          </button>
          <button
            v-if="order.status === 'PENDING'"
            @click="payOrder(order)"
            class="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors text-sm"
          >
            {{ t('orderPage.pay') }}
          </button>
          <button
            v-if="order.status === 'SHIPPED'"
            @click="confirmReceipt(order.id)"
            class="px-4 py-2 bg-pet-green text-white rounded-xl hover:opacity-90 transition-colors text-sm"
          >
            {{ t('orderPage.confirm') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Payment Modal -->
    <div v-if="showPayModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="showPayModal = false">
      <div class="bg-white rounded-3xl p-8 max-w-md w-full text-center">
        <h3 class="text-xl font-bold text-primary-dark mb-2">{{ t('checkout.payTitle') }}</h3>
        <p class="text-gray-500 mb-6">{{ t('checkout.paySubtitle') }}</p>

        <!-- QR Code -->
        <div class="w-48 h-48 bg-gray-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
          <div class="text-center">
            <svg class="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
            <p class="text-sm text-gray-500">¥{{ currentOrder?.payAmount }}</p>
          </div>
        </div>

        <p class="text-sm text-gray-500 mb-4">{{ t('checkout.confirming') }}</p>

        <button
          @click="confirmPayment"
          :disabled="paying"
          class="w-full btn-primary py-3 flex items-center justify-center gap-2"
        >
          <div v-if="paying" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>{{ paying ? t('checkout.confirming') : t('orderPage.confirmPay') }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { orderApi } from '../api/modules'

const { t } = useI18n()

const isLoggedIn = computed(() => !!localStorage.getItem('token'))
const orders = ref([])
const loading = ref(true)
const showPayModal = ref(false)
const currentOrder = ref(null)
const paying = ref(false)

const getStatusClass = (status) => {
  const classes = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    PAID: 'bg-blue-100 text-blue-700',
    SHIPPED: 'bg-purple-100 text-purple-700',
    RECEIVED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-gray-100 text-gray-500'
  }
  return classes[status] || 'bg-gray-100 text-gray-600'
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

const fetchOrders = async () => {
  if (!isLoggedIn.value) return

  try {
    orders.value = await orderApi.getOrders()
  } catch (error) {
    console.error('获取订单失败:', error)
  } finally {
    loading.value = false
  }
}

const payOrder = (order) => {
  currentOrder.value = order
  showPayModal.value = true
}

const confirmPayment = async () => {
  if (!currentOrder.value) return
  paying.value = true

  try {
    await orderApi.payOrder(currentOrder.value.id)
    showPayModal.value = false
    await fetchOrders()
  } catch (error) {
    alert(error.error || t('common.error'))
  } finally {
    paying.value = false
  }
}

const cancelOrder = async (orderId) => {
  if (!confirm(t('orderPage.cancelConfirm'))) return

  try {
    await orderApi.cancelOrder(orderId)
    await fetchOrders()
  } catch (error) {
    alert(error.error || t('common.error'))
  }
}

const confirmReceipt = async (orderId) => {
  if (!confirm(t('orderPage.confirmReceive'))) return

  try {
    await orderApi.confirmOrder(orderId)
    await fetchOrders()
  } catch (error) {
    alert(error.error || t('common.error'))
  }
}

onMounted(() => {
  fetchOrders()
})
</script>
