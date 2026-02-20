<template>
  <div class="max-w-5xl mx-auto px-6 py-8">
    <h1 class="text-3xl font-heading font-bold text-primary-dark mb-8">确认订单</h1>

    <!-- 未登录 -->
    <div v-if="!isLoggedIn" class="bg-white rounded-2xl p-12 text-center shadow-sm">
      <p class="text-gray-500 mb-4">请先登录</p>
      <router-link to="/login" class="btn-primary inline-block">去登录</router-link>
    </div>

    <div v-else class="grid md:grid-cols-3 gap-8">
      <!-- 左侧表单 -->
      <div class="md:col-span-2 space-y-6">
        <!-- 收货地址 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-semibold text-primary-dark flex items-center gap-2">
              <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              收货地址
            </h2>
            <router-link to="/profile" class="text-sm text-primary hover:text-primary-dark">
              管理地址
            </router-link>
          </div>

          <!-- Loading -->
          <div v-if="loadingAddresses" class="py-8 text-center">
            <div class="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>

          <!-- No Address -->
          <div v-else-if="addresses.length === 0" class="py-8 text-center">
            <p class="text-gray-500 mb-4">暂无收货地址</p>
            <router-link to="/profile" class="btn-primary py-2 px-4 text-sm">
              添加地址
            </router-link>
          </div>

          <!-- Address List -->
          <div v-else class="space-y-3">
            <div
              v-for="addr in addresses"
              :key="addr.id"
              @click="selectedAddressId = addr.id"
              :class="[
                'border-2 rounded-xl p-4 cursor-pointer transition-all',
                selectedAddressId === addr.id
                  ? 'border-accent bg-accent/5'
                  : 'border-gray-200 hover:border-primary'
              ]"
            >
              <div class="flex items-center gap-3 mb-1">
                <span class="font-medium text-primary-dark">{{ addr.name }}</span>
                <span class="text-gray-600">{{ addr.phone }}</span>
                <span v-if="addr.isDefault" class="bg-accent text-primary-dark text-xs px-2 py-0.5 rounded-full font-medium">
                  默认
                </span>
              </div>
              <p class="text-sm text-gray-500">
                {{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}
              </p>
            </div>
          </div>

          <!-- 新地址表单 -->
          <div v-if="showNewAddressForm" class="mt-4 pt-4 border-t border-gray-100">
            <p class="text-sm text-gray-600 mb-3">添加新地址</p>
            <div class="grid md:grid-cols-2 gap-3">
              <input v-model="newAddress.name" type="text" placeholder="姓名 *" class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none">
              <input v-model="newAddress.phone" type="tel" placeholder="手机号 *" class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none">
              <input v-model="newAddress.province" type="text" placeholder="省份" class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none">
              <input v-model="newAddress.city" type="text" placeholder="城市" class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none">
              <input v-model="newAddress.district" type="text" placeholder="区/县" class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none">
              <input v-model="newAddress.detail" type="text" placeholder="详细地址 *" class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none">
            </div>
            <div class="flex gap-2 mt-3">
              <button @click="saveNewAddress" class="btn-primary py-2 px-4 text-sm">保存并使用</button>
              <button @click="showNewAddressForm = false" class="py-2 px-4 text-sm text-gray-500 hover:text-primary">取消</button>
            </div>
          </div>

          <button
            v-else-if="addresses.length > 0"
            @click="showNewAddressForm = true"
            class="mt-4 text-sm text-primary hover:text-primary-dark flex items-center gap-1"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            使用新地址
          </button>
        </div>

        <!-- 商品清单 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm">
          <h2 class="font-semibold text-primary-dark mb-4">商品清单</h2>
          <div v-for="item in selectedItems" :key="item.id" class="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
            <img :src="item.product?.mainImage" class="w-16 h-16 rounded-xl object-cover">
            <div class="flex-1">
              <h3 class="font-medium text-primary-dark">{{ item.product?.name }}</h3>
              <p class="text-sm text-gray-500">{{ item.product?.desc }}</p>
            </div>
            <div class="text-right">
              <p class="text-accent font-bold">¥{{ item.product?.price }}</p>
              <p class="text-sm text-gray-500">x{{ item.quantity }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧汇总 -->
      <div>
        <div class="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
          <h2 class="font-semibold text-primary-dark mb-4">订单汇总</h2>

          <div class="space-y-3 text-sm">
            <div class="flex justify-between text-gray-600">
              <span>商品数量</span>
              <span>{{ totalCount }} 件</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>商品总额</span>
              <span>¥{{ totalPrice.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>运费</span>
              <span class="text-pet-green">免运费</span>
            </div>
          </div>

          <hr class="my-4">

          <div class="flex justify-between items-baseline mb-6">
            <span class="text-gray-600">应付总额</span>
            <span class="text-2xl font-bold text-accent">¥{{ totalPrice.toFixed(2) }}</span>
          </div>

          <button
            @click="submitOrder"
            :disabled="submitting"
            class="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2"
          >
            <span v-if="submitting" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ submitting ? '提交中...' : '提交订单' }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 支付弹窗 -->
    <div v-if="showPayment" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-3xl p-8 max-w-md w-full text-center">
        <h2 class="text-2xl font-heading font-bold text-primary-dark mb-2">扫码支付</h2>
        <p class="text-gray-500 mb-6">请使用微信或支付宝扫描下方二维码</p>

        <div class="bg-surface rounded-2xl p-6 mb-6">
          <img src="/收款码.jpg" alt="收款码" class="w-64 h-64 mx-auto object-contain">
        </div>

        <div class="text-2xl font-bold text-accent mb-4">
          ¥{{ totalPrice.toFixed(2) }}
        </div>

        <div class="flex items-center justify-center gap-2 text-gray-500 mb-6">
          <div v-if="countdown > 0" class="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span>{{ countdown > 0 ? `支付确认中... ${countdown}秒` : '支付成功！' }}</span>
        </div>

        <div v-if="countdown === 0" class="space-y-3">
          <div class="flex items-center justify-center gap-2 text-pet-green">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            <span class="font-semibold">支付成功</span>
          </div>
          <button @click="goToOrders" class="btn-primary w-full">
            查看订单
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { cartApi, orderApi, addressApi } from '../api/modules'

const router = useRouter()

const isLoggedIn = computed(() => !!localStorage.getItem('token'))
const cartItems = ref([])
const selectedItems = ref([])
const submitting = ref(false)
const showPayment = ref(false)
const countdown = ref(5)
const orderId = ref(null)

// 地址相关
const addresses = ref([])
const loadingAddresses = ref(true)
const selectedAddressId = ref(null)
const showNewAddressForm = ref(false)
const newAddress = reactive({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: ''
})

const totalPrice = computed(() => {
  return selectedItems.value.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)
})

const totalCount = computed(() => {
  return selectedItems.value.reduce((sum, item) => sum + item.quantity, 0)
})

const fetchCart = async () => {
  try {
    const items = await cartApi.getCart()
    cartItems.value = items
    selectedItems.value = items.filter(item => item.selected)
  } catch (error) {
    console.error('获取购物车失败:', error)
  }
}

const fetchAddresses = async () => {
  loadingAddresses.value = true
  try {
    const list = await addressApi.getAddresses()
    addresses.value = list
    // 默认选中默认地址
    const defaultAddr = list.find(a => a.isDefault)
    if (defaultAddr) {
      selectedAddressId.value = defaultAddr.id
    } else if (list.length > 0) {
      selectedAddressId.value = list[0].id
    }
  } catch (error) {
    console.error('获取地址失败:', error)
  } finally {
    loadingAddresses.value = false
  }
}

const saveNewAddress = async () => {
  if (!newAddress.name || !newAddress.phone || !newAddress.detail) {
    alert('请填写完整信息')
    return
  }

  try {
    const addr = await addressApi.addAddress({ ...newAddress, isDefault: false })
    addresses.value.push(addr)
    selectedAddressId.value = addr.id
    showNewAddressForm.value = false
    // 清空表单
    newAddress.name = ''
    newAddress.phone = ''
    newAddress.province = ''
    newAddress.city = ''
    newAddress.district = ''
    newAddress.detail = ''
  } catch (error) {
    alert(error.error || '添加失败')
  }
}

const submitOrder = async () => {
  const selectedAddr = addresses.value.find(a => a.id === selectedAddressId.value)

  if (!selectedAddr && !showNewAddressForm.value) {
    alert('请选择收货地址')
    return
  }

  // 如果正在填写新地址，先验证
  if (showNewAddressForm.value) {
    if (!newAddress.name || !newAddress.phone || !newAddress.detail) {
      alert('请填写完整的新地址信息')
      return
    }
  }

  if (selectedItems.value.length === 0) {
    alert('请选择商品')
    return
  }

  submitting.value = true

  try {
    const items = selectedItems.value.map(item => ({
      productId: item.productId,
      quantity: item.quantity
    }))

    // 使用选中的地址或新地址
    const address = selectedAddr || newAddress

    const res = await orderApi.createOrder({
      items,
      address: {
        name: address.name,
        phone: address.phone,
        province: address.province,
        city: address.city,
        district: address.district,
        detail: address.detail
      }
    })

    orderId.value = res.order.id
    showPayment.value = true

    // 开始倒计时
    startCountdown()
  } catch (error) {
    alert(error.error || '提交订单失败')
  } finally {
    submitting.value = false
  }
}

const startCountdown = () => {
  countdown.value = 5
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
      confirmPayment()
    }
  }, 1000)
}

const confirmPayment = async () => {
  try {
    await orderApi.payOrder(orderId.value)
  } catch (error) {
    console.error('确认支付失败:', error)
  }
}

const goToOrders = () => {
  router.push('/orders')
}

onMounted(() => {
  if (isLoggedIn.value) {
    fetchCart()
    fetchAddresses()
  }
})
</script>
