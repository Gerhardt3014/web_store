<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-surface via-white to-surface-dark">
      <div class="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span class="inline-block bg-pet-orange/10 text-pet-orange px-4 py-2 rounded-full text-sm font-semibold mb-4">
              新用户专享 · 首单立减20元
            </span>
            <h1 class="text-4xl md:text-5xl font-heading font-bold text-primary-dark leading-tight mb-4">
              给毛孩子<br>
              <span class="text-primary">最好的宠爱</span>
            </h1>
            <p class="text-lg text-gray-600 mb-6 leading-relaxed">
              精选全球优质宠物用品，让你的爱宠享受健康快乐的生活。正品保障，极速配送。
            </p>
            <div class="flex flex-wrap gap-3">
              <router-link to="/products" class="btn-primary inline-flex items-center gap-2">
                <span>立即选购</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </router-link>
              <button class="px-6 py-3 rounded-xl font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                了解更多
              </button>
            </div>
          </div>
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-to-r from-accent/20 to-pet-orange/20 rounded-3xl blur-3xl"></div>
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=500&fit=crop"
              alt="快乐的小狗"
              class="relative rounded-3xl shadow-2xl w-full object-cover"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-12 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="text-center p-5 rounded-2xl hover:bg-surface transition-colors cursor-pointer">
            <div class="w-14 h-14 bg-pet-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-pet-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="font-semibold text-primary-dark mb-1">闪电配送</h3>
            <p class="text-sm text-gray-500">24小时内发货</p>
          </div>
          <div class="text-center p-5 rounded-2xl hover:bg-surface transition-colors cursor-pointer">
            <div class="w-14 h-14 bg-pet-green/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-pet-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 class="font-semibold text-primary-dark mb-1">正品保障</h3>
            <p class="text-sm text-gray-500">100%正品承诺</p>
          </div>
          <div class="text-center p-5 rounded-2xl hover:bg-surface transition-colors cursor-pointer">
            <div class="w-14 h-14 bg-pet-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-pet-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 class="font-semibold text-primary-dark mb-1">7天无忧退</h3>
            <p class="text-sm text-gray-500">不满意就退</p>
          </div>
          <div class="text-center p-5 rounded-2xl hover:bg-surface transition-colors cursor-pointer">
            <div class="w-14 h-14 bg-pet-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-pet-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 class="font-semibold text-primary-dark mb-1">专业客服</h3>
            <p class="text-sm text-gray-500">7x24小时</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-2xl md:text-3xl font-heading font-bold text-primary-dark mb-2">热门分类</h2>
            <p class="text-gray-500">为你的毛孩子挑选最好的</p>
          </div>
          <router-link to="/products" class="text-primary hover:text-primary-dark transition-colors font-medium flex items-center gap-1">
            查看全部
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="category in categories" :key="category.name"
               class="group card overflow-hidden">
            <div class="relative h-40 overflow-hidden">
              <img :src="category.image" :alt="category.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div class="absolute bottom-3 left-3 text-white">
                <h3 class="font-semibold text-lg">{{ category.name }}</h3>
                <p class="text-sm text-white/80">{{ category.count }}+ 款商品</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Hot Products -->
    <section class="py-12 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-2xl md:text-3xl font-heading font-bold text-primary-dark mb-2">热销爆款</h2>
            <p class="text-gray-500">千万铲屎官的选择</p>
          </div>
          <router-link to="/products" class="text-primary hover:text-primary-dark transition-colors font-medium flex items-center gap-1">
            查看全部
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <router-link v-for="product in products" :key="product.id" :to="`/products/${product.id}`" class="card group block">
            <div class="relative overflow-hidden">
              <img :src="product.image" :alt="product.name" class="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300">
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                <button
                  @click.prevent="addToCart(product)"
                  class="bg-white text-primary-dark px-4 py-2 rounded-xl font-semibold shadow-lg hover:bg-accent transition-colors"
                >
                  加入购物车
                </button>
              </div>
              <!-- 折扣标签 -->
              <div v-if="product.originalPrice" class="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg">
                -{{ Math.round((1 - product.price / product.originalPrice) * 100) }}%
              </div>
              <div v-if="product.isNew" class="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg">
                新品
              </div>
            </div>
            <div class="p-4">
              <p class="text-xs text-pet-orange mb-1">{{ product.category }}</p>
              <h3 class="font-semibold text-primary-dark mb-2 group-hover:text-primary transition-colors line-clamp-2">{{ product.name }}</h3>
              <p class="text-xs text-gray-500 mb-2 line-clamp-1">{{ product.desc }}</p>
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-lg font-bold text-accent">¥{{ product.price }}</span>
                  <span v-if="product.originalPrice" class="text-sm text-gray-400 line-through ml-2">¥{{ product.originalPrice }}</span>
                </div>
                <div class="flex items-center gap-1 text-accent">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                  <span class="text-sm text-gray-600">{{ product.rating }}</span>
                </div>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Banner -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="bg-gradient-to-r from-primary to-primary-light rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div class="absolute bottom-0 left-1/4 w-32 h-32 bg-accent/20 rounded-full translate-y-1/2"></div>
          <div class="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 class="text-2xl md:text-3xl font-heading font-bold mb-4">会员专属福利</h2>
              <p class="text-white/80 mb-6">注册成为会员，享受专属折扣、积分返现、生日礼遇等多重福利</p>
              <button class="bg-accent hover:bg-accent-dark text-primary-dark px-6 py-3 rounded-xl font-semibold transition-colors">
                立即加入
              </button>
            </div>
            <div class="flex justify-center">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=250&fit=crop" alt="快乐的狗狗" class="rounded-2xl shadow-xl">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Reviews -->
    <section class="py-12 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-8">
          <h2 class="text-2xl md:text-3xl font-heading font-bold text-primary-dark mb-2">铲屎官好评</h2>
          <p class="text-gray-500">来自真实用户的声音</p>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="review in reviews" :key="review.id" class="bg-surface rounded-2xl p-6">
            <div class="flex items-center gap-3 mb-4">
              <img :src="review.avatar" :alt="review.name" class="w-12 h-12 rounded-full object-cover">
              <div>
                <h4 class="font-semibold text-primary-dark">{{ review.name }}</h4>
                <p class="text-sm text-gray-500">{{ review.pet }}</p>
              </div>
            </div>
            <div class="flex gap-1 mb-3">
              <svg v-for="i in 5" :key="i" class="w-4 h-4 text-accent fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
              </svg>
            </div>
            <p class="text-gray-600 text-sm">{{ review.content }}</p>
          </div>
        </div>
      </div>
    </section>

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
          <button @click="goToCart" class="flex-1 btn-primary py-3 flex items-center justify-center">
            去结算
          </button>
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

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { cartApi } from '../api/modules'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const categories = reactive([
  { name: '狗粮主粮', count: 256, image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=300&fit=crop' },
  { name: '猫粮主粮', count: 328, image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop' },
  { name: '宠物玩具', count: 189, image: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=400&h=300&fit=crop' },
  { name: '清洁护理', count: 145, image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=300&fit=crop' },
])

// 商品数据 - id 对应数据库中的商品 id
const products = reactive([
  { id: 1, name: '皇家狗粮 成犬通用型 2kg', desc: '法国皇家专业犬粮，均衡营养配方', category: '狗粮', price: 128, originalPrice: 158, rating: 4.9, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop' },
  { id: 2, name: '渴望六种鱼猫粮 1.8kg', desc: '加拿大进口，高品质野生鱼肉配方', category: '猫粮', price: 299, originalPrice: null, rating: 4.8, image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop' },
  { id: 3, name: '冠能小型犬幼犬粮 2kg', desc: '雀巢冠能专业配方，促进幼犬发育', category: '狗粮', price: 168, originalPrice: 198, rating: 4.7, image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=400&fit=crop' },
  { id: 4, name: '伟嘉成猫猫粮 1.5kg', desc: '经典猫粮品牌，美味可口营养均衡', category: '猫粮', price: 58, originalPrice: null, rating: 4.6, isNew: true, image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=400&fit=crop' },
  { id: 5, name: '狗狗磨牙棒 牛皮卷', desc: '天然牛皮制作，洁齿健齿消磨时间', category: '零食', price: 38, originalPrice: 48, rating: 4.8, image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop' },
  { id: 6, name: '猫条零食 金枪鱼味', desc: '新鲜金枪鱼制作，猫咪最爱的零食', category: '零食', price: 25, originalPrice: null, rating: 4.7, isNew: true, image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&h=400&fit=crop' },
  { id: 7, name: '猫砂 豆腐砂 6L装', desc: '天然豆腐渣制作，快速结团可冲厕所', category: '清洁', price: 59, originalPrice: 79, rating: 4.9, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop' },
  { id: 8, name: '宠物钙片 营养补充剂 200片', desc: '高钙配方，强健骨骼牙齿增强体质', category: '保健', price: 68, originalPrice: 88, rating: 4.5, image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop' },
])

const reviews = reactive([
  { id: 1, name: '小明', pet: '金毛主人', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', content: '狗粮质量很好，我家金毛特别爱吃，吃了毛色都变亮了！物流也很快，下次还会回购。' },
  { id: 2, name: '小红', pet: '橘猫主人', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', content: '猫砂除臭效果真的很棒，再也不用担心家里的味道了，豆腐砂冲厕所也很方便！' },
  { id: 3, name: '小华', pet: '柯基主人', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', content: '自动喂食器太实用了，出差再也不用担心毛孩子饿肚子，app控制也很方便。' },
])

// 弹窗状态
const showAddModal = ref(false)
const showLoginModal = ref(false)
const addedProduct = ref(null)

// 加入购物车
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
    alert(error.error || '添加失败')
  }
}

const goToCart = () => {
  showAddModal.value = false
  router.push('/cart')
}
</script>
