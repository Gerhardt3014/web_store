<template>
  <div class="max-w-7xl mx-auto px-6 py-8">
    <h1 class="text-3xl font-heading font-bold text-primary-dark mb-8">购物车</h1>

    <!-- 未登录提示 -->
    <div v-if="!isLoggedIn" class="bg-white rounded-2xl p-12 text-center shadow-sm">
      <div class="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
        <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      <p class="text-gray-500 mb-4">登录后才能查看购物车</p>
      <router-link to="/login" class="btn-primary inline-block">去登录</router-link>
    </div>

    <div v-else class="flex gap-8">
      <!-- Cart Items -->
      <div class="flex-1">
        <!-- Loading -->
        <div v-if="loading" class="bg-white rounded-2xl p-12 text-center">
          <div class="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>

        <!-- Empty -->
        <div v-else-if="cartItems.length === 0" class="bg-white rounded-2xl p-12 text-center">
          <p class="text-gray-500 mb-4">购物车是空的</p>
          <router-link to="/products" class="btn-primary inline-block">去购物</router-link>
        </div>

        <!-- Items -->
        <div v-else class="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div class="flex items-center px-6 py-4 border-b border-gray-100 text-sm text-gray-500">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" class="rounded text-accent focus:ring-accent">
              <span>全选</span>
            </label>
            <span class="ml-12 flex-1">商品信息</span>
            <span class="w-24 text-center">单价</span>
            <span class="w-28 text-center">数量</span>
            <span class="w-24 text-center">小计</span>
            <span class="w-16 text-center">操作</span>
          </div>

          <div v-for="item in cartItems" :key="item.id" class="flex items-center px-6 py-5 border-b border-gray-50 hover:bg-surface/50 transition-colors">
            <input type="checkbox" v-model="item.selected" class="rounded text-accent focus:ring-accent">
            <div class="ml-6 w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
              <img :src="item.product?.mainImage" :alt="item.product?.name" class="w-full h-full object-cover">
            </div>
            <div class="ml-4 flex-1">
              <h3 class="font-semibold text-primary-dark line-clamp-2">{{ item.product?.name }}</h3>
              <p class="text-sm text-gray-500 mt-1">{{ item.product?.desc }}</p>
            </div>
            <div class="w-24 text-center text-gray-600">¥{{ item.product?.price }}</div>
            <div class="w-28 flex justify-center">
              <div class="flex items-center border border-gray-200 rounded-xl">
                <button
                  @click="updateQuantity(item, item.quantity - 1)"
                  :disabled="item.quantity <= 1"
                  class="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary transition-colors disabled:opacity-50"
                >-</button>
                <span class="w-10 text-center">{{ item.quantity }}</span>
                <button
                  @click="updateQuantity(item, item.quantity + 1)"
                  :disabled="item.quantity >= item.product?.stock"
                  class="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary transition-colors disabled:opacity-50"
                >+</button>
              </div>
            </div>
            <div class="w-24 text-center font-bold text-accent">¥{{ (item.product?.price * item.quantity).toFixed(2) }}</div>
            <button @click="removeItem(item.id)" class="w-16 text-center text-gray-400 hover:text-pet-orange transition-colors">删除</button>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <aside class="w-72 flex-shrink-0">
        <div class="bg-white rounded-2xl p-6 sticky top-24 shadow-sm">
          <h3 class="font-semibold text-primary-dark mb-4">订单摘要</h3>

          <div class="space-y-3 text-sm">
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

          <button @click="goToCheckout" class="w-full btn-primary py-4 text-lg" :disabled="selectedCount === 0">
            去结算 ({{ selectedCount }})
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { cartApi } from '../api/modules'

const router = useRouter()
const isLoggedIn = computed(() => !!localStorage.getItem('token'))
const cartItems = ref([])
const loading = ref(true)

const selectAll = computed({
  get: () => cartItems.value.length > 0 && cartItems.value.every(item => item.selected),
  set: () => {}
})

const totalPrice = computed(() => {
  return cartItems.value
    .filter(item => item.selected)
    .reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)
})

const selectedCount = computed(() => {
  return cartItems.value.filter(item => item.selected).reduce((sum, item) => sum + item.quantity, 0)
})

const toggleSelectAll = () => {
  const allSelected = cartItems.value.every(item => item.selected)
  cartItems.value.forEach(item => item.selected = !allSelected)
}

const fetchCart = async () => {
  if (!isLoggedIn.value) return

  loading.value = true
  try {
    const items = await cartApi.getCart()
    cartItems.value = items.map(item => ({ ...item, selected: true }))
  } catch (error) {
    console.error('获取购物车失败:', error)
  } finally {
    loading.value = false
  }
}

const updateQuantity = async (item, quantity) => {
  if (quantity < 1) return
  try {
    await cartApi.updateCart(item.id, quantity)
    item.quantity = quantity
  } catch (error) {
    alert(error.error || '更新失败')
  }
}

const removeItem = async (id) => {
  if (!confirm('确定删除吗？')) return
  try {
    await cartApi.removeFromCart(id)
    cartItems.value = cartItems.value.filter(item => item.id !== id)
  } catch (error) {
    alert(error.error || '删除失败')
  }
}

const goToCheckout = () => {
  if (selectedCount.value === 0) {
    alert('请选择商品')
    return
  }
  router.push('/checkout')
}

onMounted(() => {
  fetchCart()
})
</script>
