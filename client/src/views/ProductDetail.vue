<template>
  <div class="max-w-7xl mx-auto px-6 py-8">
    <!-- Loading -->
    <div v-if="loading" class="text-center py-20">
      <div class="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p class="text-gray-500">{{ t('common.loading') }}</p>
    </div>

    <!-- Product Not Found -->
    <div v-else-if="!product" class="text-center py-20">
      <div class="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
        <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-gray-500 mb-4">{{ t('product.notFound') }}</p>
      <router-link to="/products" class="btn-primary">{{ t('product.backToList') }}</router-link>
    </div>

    <!-- Product Detail -->
    <div v-else>
      <!-- Breadcrumb -->
      <nav class="mb-6 text-sm">
        <ol class="flex items-center gap-2 text-gray-500">
          <li><router-link to="/" class="hover:text-primary">{{ t('common.home') }}</router-link></li>
          <li>/</li>
          <li><router-link to="/products" class="hover:text-primary">{{ t('common.products') }}</router-link></li>
          <li>/</li>
          <li class="text-primary font-medium">{{ product.name }}</li>
        </ol>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Left: Media Section -->
        <div class="space-y-4">
          <!-- Video Player -->
          <div v-if="product.video" class="bg-black rounded-2xl overflow-hidden aspect-video">
            <video
              ref="videoPlayer"
              :src="product.video"
              :poster="currentImage"
              controls
              class="w-full h-full object-contain"
              @play="isVideoPlaying = true"
              @pause="isVideoPlaying = false"
            ></video>
          </div>

          <!-- Main Image -->
          <div v-else class="bg-white rounded-2xl overflow-hidden aspect-square">
            <img :src="currentImage" :alt="product.name" class="w-full h-full object-cover">
          </div>

          <!-- Thumbnail Gallery -->
          <div class="flex gap-3 overflow-x-auto pb-2">
            <!-- Video Thumbnail -->
            <button
              v-if="product.video"
              @click="showVideo"
              class="relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all"
              :class="isVideoPlaying ? 'border-primary' : 'border-gray-200 hover:border-primary'"
            >
              <img :src="product.mainImage" class="w-full h-full object-cover">
              <div class="absolute inset-0 bg-black/30 flex items-center justify-center">
                <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </button>

            <!-- Image Thumbnails -->
            <button
              v-for="(img, index) in allImages"
              :key="index"
              @click="selectImage(index)"
              class="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all"
              :class="currentImageIndex === index && !isVideoPlaying ? 'border-primary' : 'border-gray-200 hover:border-primary'"
            >
              <img :src="img" class="w-full h-full object-cover">
            </button>
          </div>
        </div>

        <!-- Right: Product Info -->
        <div class="space-y-6">
          <!-- Category Tag -->
          <span class="inline-block px-3 py-1 bg-pet-orange/10 text-pet-orange text-sm font-medium rounded-full">
            {{ product.category?.name }}
          </span>

          <!-- Product Name -->
          <h1 class="text-3xl font-heading font-bold text-primary-dark">{{ product.name }}</h1>

          <!-- Description -->
          <p class="text-gray-600 leading-relaxed">{{ product.desc }}</p>

          <!-- Price Section -->
          <div class="bg-surface rounded-2xl p-6">
            <div class="flex items-baseline gap-3">
              <span class="text-4xl font-bold text-accent">¥{{ product.price }}</span>
              <span v-if="product.originalPrice" class="text-xl text-gray-400 line-through">¥{{ product.originalPrice }}</span>
              <span v-if="discount > 0" class="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-bold">
                -{{ discount }}%
              </span>
            </div>

            <div class="flex items-center gap-6 mt-4 text-sm text-gray-500">
              <span>{{ t('product.stock') }}: {{ product.stock }}</span>
              <span>{{ t('product.sales') }}: {{ product.sales }}</span>
            </div>
          </div>

          <!-- Quantity Selector -->
          <div class="flex items-center gap-4">
            <span class="text-gray-600 font-medium">{{ t('common.quantity') }}:</span>
            <div class="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
              <button
                @click="quantity = Math.max(1, quantity - 1)"
                class="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-surface transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                </svg>
              </button>
              <input
                type="number"
                v-model.number="quantity"
                min="1"
                :max="product.stock"
                class="w-16 h-12 text-center border-x-2 border-gray-200 font-semibold focus:outline-none"
              >
              <button
                @click="quantity = Math.min(product.stock, quantity + 1)"
                class="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-surface transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-4">
            <button
              @click="addToCart"
              class="flex-1 py-4 border-2 border-primary text-primary rounded-2xl font-bold text-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {{ t('product.addToCart') }}
            </button>
            <button
              @click="buyNow"
              class="flex-1 py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {{ t('product.buyNow') }}
            </button>
          </div>

          <!-- Features -->
          <div class="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
            <div class="text-center">
              <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p class="text-sm text-gray-600">{{ t('product.quality') }}</p>
            </div>
            <div class="text-center">
              <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p class="text-sm text-gray-600">{{ t('product.fastShipping') }}</p>
            </div>
            <div class="text-center">
              <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p class="text-sm text-gray-600">{{ t('product.warranty') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Product Content / Details -->
      <div class="mt-12">
        <div class="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div class="border-b border-gray-100">
            <nav class="flex">
              <button
                @click="activeTab = 'description'"
                class="px-8 py-4 font-semibold transition-colors relative"
                :class="activeTab === 'description' ? 'text-primary' : 'text-gray-500 hover:text-primary'"
              >
                {{ t('product.description') }}
                <span v-if="activeTab === 'description'" class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></span>
              </button>
              <button
                @click="activeTab = 'specs'"
                class="px-8 py-4 font-semibold transition-colors relative"
                :class="activeTab === 'specs' ? 'text-primary' : 'text-gray-500 hover:text-primary'"
              >
                {{ t('product.specifications') }}
                <span v-if="activeTab === 'specs'" class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></span>
              </button>
            </nav>
          </div>

          <div class="p-8">
            <!-- Description Tab -->
            <div v-if="activeTab === 'description'" class="prose prose-lg max-w-none">
              <div v-if="product.content" v-html="product.content"></div>
              <div v-else class="text-gray-500 text-center py-8">
                {{ t('product.noDescription') }}
              </div>
            </div>

            <!-- Specs Tab -->
            <div v-if="activeTab === 'specs'" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="flex justify-between py-3 border-b border-gray-100">
                  <span class="text-gray-500">{{ t('product.specName') }}</span>
                  <span class="font-medium">{{ product.name }}</span>
                </div>
                <div class="flex justify-between py-3 border-b border-gray-100">
                  <span class="text-gray-500">{{ t('product.specCategory') }}</span>
                  <span class="font-medium">{{ product.category?.name }}</span>
                </div>
                <div class="flex justify-between py-3 border-b border-gray-100">
                  <span class="text-gray-500">{{ t('product.specPrice') }}</span>
                  <span class="font-medium">¥{{ product.price }}</span>
                </div>
                <div class="flex justify-between py-3 border-b border-gray-100">
                  <span class="text-gray-500">{{ t('product.specStock') }}</span>
                  <span class="font-medium">{{ product.stock }} {{ t('product.units') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <div class="mt-12" v-if="relatedProducts.length > 0">
        <h2 class="text-2xl font-heading font-bold text-primary-dark mb-6">{{ t('product.relatedProducts') }}</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="p in relatedProducts" :key="p.id" class="card group cursor-pointer" @click="goToProduct(p.id)">
            <div class="relative overflow-hidden">
              <img :src="p.mainImage" :alt="p.name" class="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300">
            </div>
            <div class="p-3">
              <h3 class="font-medium text-primary-dark line-clamp-1 group-hover:text-primary transition-colors">{{ p.name }}</h3>
              <p class="text-lg font-bold text-accent mt-1">¥{{ p.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add to Cart Success Modal -->
    <div v-if="showAddModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" @click.self="showAddModal = false">
      <div class="bg-white rounded-3xl p-8 max-w-sm w-full text-center animate-bounce-in">
        <div class="w-20 h-20 bg-gradient-to-br from-pet-green to-green-400 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-primary-dark mb-2">{{ t('product.addSuccess') }}</h3>
        <p class="text-gray-500 mb-6">{{ product.name }} x{{ quantity }} {{ t('product.addedToCart') }}</p>
        <div class="flex gap-3">
          <button @click="showAddModal = false" class="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:border-primary hover:text-primary transition-colors">
            {{ t('product.continueShopping') }}
          </button>
          <router-link to="/cart" class="flex-1 btn-primary py-3 flex items-center justify-center">
            {{ t('product.goToCart') }}
          </router-link>
        </div>
      </div>
    </div>

    <!-- Login Modal -->
    <div v-if="showLoginModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" @click.self="showLoginModal = false">
      <div class="bg-white rounded-3xl p-8 max-w-sm w-full text-center">
        <div class="w-20 h-20 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-primary-dark mb-2">{{ t('product.pleaseLogin') }}</h3>
        <p class="text-gray-500 mb-6">{{ t('product.loginHint') }}</p>
        <div class="flex gap-3">
          <button @click="showLoginModal = false" class="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:border-primary hover:text-primary transition-colors">
            {{ t('common.cancel') }}
          </button>
          <router-link to="/login" class="flex-1 btn-primary py-3 flex items-center justify-center">
            {{ t('common.login') }}
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { productApi, cartApi } from '../api/modules'
import { useUserStore } from '../stores/user'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const product = ref(null)
const loading = ref(true)
const quantity = ref(1)
const currentImageIndex = ref(0)
const isVideoPlaying = ref(false)
const activeTab = ref('description')
const relatedProducts = ref([])
const videoPlayer = ref(null)

// Modals
const showAddModal = ref(false)
const showLoginModal = ref(false)

// Computed
const allImages = computed(() => {
  const images = [product.value?.mainImage]
  if (product.value?.images) {
    try {
      const extraImages = JSON.parse(product.value.images)
      images.push(...extraImages.filter(img => img !== product.value?.mainImage))
    } catch (e) {}
  }
  return images.filter(Boolean)
})

const currentImage = computed(() => {
  return allImages.value[currentImageIndex.value] || product.value?.mainImage
})

const discount = computed(() => {
  if (!product.value?.originalPrice) return 0
  return Math.round((1 - product.value.price / product.value.originalPrice) * 100)
})

// Methods
const fetchProduct = async () => {
  loading.value = true
  try {
    const id = route.params.id
    product.value = await productApi.getProduct(id)
    currentImageIndex.value = 0
    isVideoPlaying.value = false

    // Fetch related products
    if (product.value) {
      const res = await productApi.getProducts({
        category: product.value.categoryId,
        pageSize: 4
      })
      relatedProducts.value = res.products.filter(p => p.id !== product.value.id).slice(0, 4)
    }
  } catch (error) {
    console.error('获取商品详情失败:', error)
    product.value = null
  } finally {
    loading.value = false
  }
}

const selectImage = (index) => {
  isVideoPlaying.value = false
  currentImageIndex.value = index
  if (videoPlayer.value) {
    videoPlayer.value.pause()
  }
}

const showVideo = () => {
  isVideoPlaying.value = true
  if (videoPlayer.value) {
    videoPlayer.value.play()
  }
}

const addToCart = async () => {
  if (!userStore.isLoggedIn) {
    showLoginModal.value = true
    return
  }

  try {
    await cartApi.addToCart(product.value.id, quantity.value)
    showAddModal.value = true
  } catch (error) {
    alert(error.error || t('common.error'))
  }
}

const buyNow = async () => {
  if (!userStore.isLoggedIn) {
    showLoginModal.value = true
    return
  }

  try {
    await cartApi.addToCart(product.value.id, quantity.value)
    router.push('/checkout')
  } catch (error) {
    alert(error.error || t('common.error'))
  }
}

const goToProduct = (id) => {
  router.push(`/products/${id}`)
}

// Watch route changes
watch(() => route.params.id, () => {
  if (route.params.id) {
    fetchProduct()
    quantity.value = 1
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
})

// Watch language changes
watch(locale, () => {
  fetchProduct()
})

onMounted(() => {
  fetchProduct()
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

.prose :deep(img) {
  max-width: 100%;
  border-radius: 1rem;
  margin: 1rem auto;
}

.prose :deep(h2) {
  color: var(--color-primary-dark);
  margin-top: 2rem;
}

.prose :deep(p) {
  color: #4b5563;
  line-height: 1.8;
}
</style>
