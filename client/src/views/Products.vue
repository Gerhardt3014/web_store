<template>
  <div class="max-w-7xl mx-auto px-6 py-8">
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-heading font-bold text-primary-dark mb-2">全部商品</h1>
      <p class="text-gray-500">为毛孩子挑选最好的</p>
    </div>

    <div class="flex gap-8">
      <!-- Filters Sidebar -->
      <aside class="hidden md:block w-56 flex-shrink-0">
        <div class="bg-white rounded-2xl p-5 sticky top-24 shadow-sm">
          <h3 class="font-semibold text-primary-dark mb-4">商品分类</h3>
          <ul class="space-y-1">
            <li v-for="cat in categories" :key="cat.id">
              <a
                href="#"
                @click.prevent="selectedCategory = cat.id"
                :class="[
                  'flex items-center justify-between py-2 px-3 rounded-lg -mx-3 transition-colors',
                  selectedCategory === cat.id ? 'bg-surface text-primary font-medium' : 'text-gray-600 hover:text-primary hover:bg-surface/50'
                ]"
              >
                <span>{{ cat.name }}</span>
                <span class="text-sm text-gray-400">{{ cat._count?.products || 0 }}</span>
              </a>
            </li>
          </ul>

          <hr class="my-5">

          <h3 class="font-semibold text-primary-dark mb-4">价格区间</h3>
          <div class="space-y-2">
            <label class="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-primary">
              <input type="radio" v-model="priceRange" value="" class="w-4 h-4 text-accent focus:ring-accent">
              <span>全部</span>
            </label>
            <label class="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-primary">
              <input type="radio" v-model="priceRange" value="0-50" class="w-4 h-4 text-accent focus:ring-accent">
              <span>¥50以下</span>
            </label>
            <label class="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-primary">
              <input type="radio" v-model="priceRange" value="50-100" class="w-4 h-4 text-accent focus:ring-accent">
              <span>¥50 - ¥100</span>
            </label>
            <label class="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-primary">
              <input type="radio" v-model="priceRange" value="100-200" class="w-4 h-4 text-accent focus:ring-accent">
              <span>¥100 - ¥200</span>
            </label>
            <label class="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-primary">
              <input type="radio" v-model="priceRange" value="200+" class="w-4 h-4 text-accent focus:ring-accent">
              <span>¥200以上</span>
            </label>
          </div>
        </div>
      </aside>

      <!-- Products Grid -->
      <div class="flex-1">
        <!-- Sort Options -->
        <div class="flex items-center justify-between mb-6 bg-white rounded-xl p-4 shadow-sm">
          <div class="flex items-center gap-4">
            <span class="text-gray-500 text-sm">排序：</span>
            <select v-model="sortBy" class="border-0 text-primary font-medium focus:ring-0 cursor-pointer text-sm bg-transparent">
              <option value="default">综合排序</option>
              <option value="price-asc">价格从低到高</option>
              <option value="price-desc">价格从高到低</option>
              <option value="sales">销量优先</option>
            </select>
          </div>
          <span class="text-gray-500 text-sm">共 {{ pagination.total }} 件商品</span>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center py-20">
          <div class="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p class="text-gray-500">加载中...</p>
        </div>

        <!-- Products -->
        <div v-else class="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <router-link v-for="product in products" :key="product.id" :to="`/products/${product.id}`" class="card group relative block">
            <!-- 折扣标签 -->
            <div v-if="product.originalPrice && getDiscount(product) > 0"
                 class="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg">
              -{{ getDiscount(product) }}%
            </div>

            <div class="relative overflow-hidden">
              <img :src="product.mainImage" :alt="product.name" class="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300">
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                <button
                  @click.prevent="addToCart(product)"
                  class="bg-white text-primary-dark px-6 py-3 rounded-xl font-semibold shadow-xl hover:bg-accent hover:shadow-2xl transition-all transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  加入购物车
                </button>
              </div>
            </div>

            <div class="p-4">
              <p class="text-xs text-pet-orange font-medium mb-1">{{ product.category?.name }}</p>
              <h3 class="font-semibold text-primary-dark mb-1 group-hover:text-primary transition-colors line-clamp-2">{{ product.name }}</h3>
              <p class="text-xs text-gray-500 mb-3 line-clamp-1">{{ product.desc }}</p>

              <div class="flex items-end justify-between">
                <div>
                  <span class="text-xl font-bold text-accent">¥{{ product.price }}</span>
                  <span v-if="product.originalPrice" class="text-sm text-gray-400 line-through ml-2">¥{{ product.originalPrice }}</span>
                </div>
                <div class="text-xs text-gray-400 bg-surface px-2 py-1 rounded-lg">
                  已售 {{ product.sales }}
                </div>
              </div>
            </div>
          </router-link>
        </div>

        <!-- Empty -->
        <div v-if="!loading && products.length === 0" class="text-center py-20">
          <div class="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p class="text-gray-500">暂无商品</p>
        </div>

        <!-- Pagination -->
        <div v-if="pagination.totalPages > 1" class="flex justify-center mt-10">
          <nav class="flex items-center gap-2">
            <button
              @click="changePage(pagination.page - 1)"
              :disabled="pagination.page <= 1"
              class="w-10 h-10 rounded-xl border border-gray-200 hover:border-primary hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              v-for="p in displayPages"
              :key="p"
              @click="changePage(p)"
              :class="[
                'w-10 h-10 rounded-xl font-medium transition-colors',
                p === pagination.page ? 'bg-primary text-white' : 'border border-gray-200 hover:border-primary hover:text-primary'
              ]"
            >
              {{ p }}
            </button>
            <button
              @click="changePage(pagination.page + 1)"
              :disabled="pagination.page >= pagination.totalPages"
              class="w-10 h-10 rounded-xl border border-gray-200 hover:border-primary hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </div>

    <!-- 添加成功弹窗 -->
    <div v-if="showAddModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" @click.self="showAddModal = false">
      <div class="bg-white rounded-3xl p-8 max-w-sm w-full text-center transform animate-bounce-in">
        <div class="w-20 h-20 bg-gradient-to-br from-pet-green to-green-400 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h3 class="text-xl font-bold text-primary-dark mb-2">添加成功</h3>
        <p class="text-gray-500 mb-6">{{ addedProduct?.name }} 已加入购物车</p>

        <div class="flex gap-3">
          <button @click="showAddModal = false" class="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:border-primary hover:text-primary transition-colors">
            继续购物
          </button>
          <router-link to="/cart" class="flex-1 btn-primary py-3 flex items-center justify-center">
            去结算
          </router-link>
        </div>
      </div>
    </div>

    <!-- 登录提示弹窗 -->
    <div v-if="showLoginModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" @click.self="showLoginModal = false">
      <div class="bg-white rounded-3xl p-8 max-w-sm w-full text-center">
        <div class="w-20 h-20 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>

        <h3 class="text-xl font-bold text-primary-dark mb-2">请先登录</h3>
        <p class="text-gray-500 mb-6">登录后才能加入购物车哦</p>

        <div class="flex gap-3">
          <button @click="showLoginModal = false" class="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:border-primary hover:text-primary transition-colors">
            稍后再说
          </button>
          <router-link to="/login" class="flex-1 btn-primary py-3 flex items-center justify-center">
            去登录
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { productApi, cartApi } from '../api/modules'
import { useUserStore } from '../stores/user'

const { locale, t } = useI18n()
const userStore = useUserStore()
const products = ref([])
const categories = ref([])
const loading = ref(true)
const selectedCategory = ref('')
const priceRange = ref('')
const sortBy = ref('default')
const pagination = ref({ page: 1, pageSize: 12, total: 0, totalPages: 0 })

// 弹窗状态
const showAddModal = ref(false)
const showLoginModal = ref(false)
const addedProduct = ref(null)

const displayPages = computed(() => {
  const pages = []
  const total = pagination.value.totalPages
  const current = pagination.value.page
  for (let i = Math.max(1, current - 2); i <= Math.min(total, current + 2); i++) {
    pages.push(i)
  }
  return pages
})

const getDiscount = (product) => {
  if (!product.originalPrice) return 0
  return Math.round((1 - product.price / product.originalPrice) * 100)
}

const fetchCategories = async () => {
  try {
    categories.value = await productApi.getCategories()
  } catch (error) {
    console.error('获取分类失败:', error)
  }
}

const fetchProducts = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.value.page,
      pageSize: pagination.value.pageSize
    }
    if (selectedCategory.value) {
      params.category = selectedCategory.value
    }

    const res = await productApi.getProducts(params)
    products.value = res.products
    pagination.value = res.pagination
  } catch (error) {
    console.error('获取商品失败:', error)
  } finally {
    loading.value = false
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= pagination.value.totalPages) {
    pagination.value.page = page
    fetchProducts()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const addToCart = async (product) => {
  if (!userStore.isLoggedIn) {
    showLoginModal.value = true
    return
  }

  try {
    await cartApi.addToCart(product.id, 1)
    addedProduct.value = product
    showAddModal.value = true
  } catch (error) {
    alert(error.error || t('common.error'))
  }
}

watch(selectedCategory, () => {
  pagination.value.page = 1
  fetchProducts()
})

// Watch language changes
watch(locale, () => {
  fetchCategories()
  fetchProducts()
})

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<style scoped>
.animate-bounce-in {
  animation: bounceIn 0.5s ease-out;
}
@keyframes bounceIn {
  0% { transform: scale(0.5); opacity: 0; }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); opacity: 1; }
}
</style>
