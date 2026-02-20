<template>
  <div class="min-h-screen bg-surface flex">
    <!-- 侧边栏 -->
    <aside class="w-64 bg-primary text-white flex flex-col">
      <div class="p-6">
        <router-link to="/" class="flex items-center gap-3">
          <div class="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.5 9.5C3.12 9.5 2 8.38 2 7S3.12 4.5 4.5 4.5 7 5.62 7 7 5.88 9.5 4.5 9.5zM19.5 9.5C18.12 9.5 17 8.38 17 7s1.12-2.5 2.5-2.5S22 5.62 22 7s-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>
          <span class="text-xl font-heading font-bold">PetJoy</span>
        </router-link>
      </div>

      <nav class="flex-1 px-4 py-2">
        <router-link to="/admin" class="flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-colors" :class="$route.path === '/admin' ? 'bg-white/20' : 'hover:bg-white/10'">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          {{ t('admin.dashboard') }}
        </router-link>

        <router-link to="/admin/products" class="flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-colors" :class="$route.path === '/admin/products' ? 'bg-white/20' : 'hover:bg-white/10'">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          {{ t('admin.productManagement') }}
        </router-link>

        <router-link to="/admin/orders" class="flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-colors" :class="$route.path === '/admin/orders' ? 'bg-white/20' : 'hover:bg-white/10'">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          {{ t('admin.orderManagement') }}
        </router-link>

        <router-link to="/admin/users" v-if="userRole === 'ADMIN'" class="flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-colors" :class="$route.path === '/admin/users' ? 'bg-white/20' : 'hover:bg-white/10'">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          {{ t('admin.userManagement') }}
        </router-link>
      </nav>

      <!-- 返回前台 -->
      <div class="p-4 border-t border-white/20">
        <router-link to="/" class="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-white/70 hover:text-white">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
          {{ t('common.back') }}
        </router-link>
      </div>
    </aside>

    <!-- 主内容 -->
    <div class="flex-1 flex flex-col">
      <!-- 顶部栏 -->
      <header class="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <h2 class="text-xl font-semibold text-primary-dark">{{ pageTitle }}</h2>

        <div class="flex items-center gap-4">
          <!-- 语言切换 -->
          <div class="relative">
            <button @click="showLangMenu = !showLangMenu" class="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:border-primary transition-colors">
              <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              {{ currentLangName }}
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div v-if="showLangMenu" class="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
              <button v-for="lang in languages" :key="lang.code" @click="switchLanguage(lang.code)" class="block w-full px-4 py-2 text-left hover:bg-surface transition-colors" :class="locale === lang.code ? 'text-primary bg-surface' : 'text-gray-600'">
                {{ lang.name }}
              </button>
            </div>
          </div>

          <!-- 用户信息 -->
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold">
              {{ nickname?.charAt(0)?.toUpperCase() || 'A' }}
            </div>
            <div>
              <p class="font-medium text-primary-dark">{{ nickname }}</p>
              <p class="text-xs text-gray-500">{{ roleText }}</p>
            </div>
          </div>
        </div>
      </header>

      <!-- 页面内容 -->
      <main class="flex-1 overflow-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '../../stores/user'

const { t, locale } = useI18n()
const route = useRoute()
const userStore = useUserStore()

const showLangMenu = ref(false)

const languages = [
  { code: 'zh', name: '中文' },
  { code: 'en', name: 'English' },
  { code: 'ja', name: '日本語' }
]

const currentLangName = computed(() => {
  const lang = languages.find(l => l.code === locale.value)
  return lang?.name || '中文'
})

const nickname = computed(() => userStore.nickname || 'Admin')
const userRole = computed(() => userStore.role || 'MERCHANT')

const roleText = computed(() => {
  const roles = {
    ADMIN: t('admin.users.roles.ADMIN'),
    MERCHANT: t('admin.users.roles.MERCHANT'),
    CUSTOMER: t('admin.users.roles.CUSTOMER')
  }
  return roles[userRole.value] || userRole.value
})

const pageTitle = computed(() => {
  const titles = {
    '/admin': t('admin.dashboard'),
    '/admin/products': t('admin.productManagement'),
    '/admin/orders': t('admin.orderManagement'),
    '/admin/users': t('admin.userManagement')
  }
  return titles[route.path] || t('admin.dashboard')
})

const switchLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
  showLangMenu.value = false
}

// 点击外部关闭语言菜单
const handleClickOutside = (e) => {
  showLangMenu.value = false
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
