<script setup>
import { onMounted, ref, computed } from 'vue'
import { useUserStore } from './stores/user'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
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

const switchLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
  showLangMenu.value = false
}

onMounted(() => {
  if (userStore.token) {
    userStore.fetchProfile()
  }
})
</script>

<template>
  <div class="min-h-screen bg-surface">
    <!-- 导航栏 -->
    <nav class="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <router-link to="/" class="flex items-center gap-3">
          <div class="w-11 h-11 bg-gradient-to-br from-accent to-pet-orange rounded-2xl flex items-center justify-center shadow-lg">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.5 9.5C3.12 9.5 2 8.38 2 7S3.12 4.5 4.5 4.5 7 5.62 7 7 5.88 9.5 4.5 9.5zM19.5 9.5C18.12 9.5 17 8.38 17 7s1.12-2.5 2.5-2.5S22 5.62 22 7s-1.12 2.5-2.5 2.5zM6 14c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm14 0c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zM12 18c2.21 0 4 1.79 4 4H8c0-2.21 1.79-4 4-4zM8.5 11c-1.38 0-2.5-1.12-2.5-2.5S7.12 6 8.5 6 11 7.12 11 8.5 9.88 11 8.5 11zm7 0c-1.38 0-2.5-1.12-2.5-2.5S14.12 6 15.5 6 18 7.12 18 8.5 16.88 11 15.5 11z"/>
            </svg>
          </div>
          <div>
            <span class="text-xl font-heading font-bold text-primary">PetJoy</span>
            <span class="hidden sm:block text-xs text-primary-light">{{ t('nav.slogan') }}</span>
          </div>
        </router-link>

        <div class="hidden md:flex items-center gap-6">
          <router-link to="/" class="text-gray-600 hover:text-primary transition-colors font-medium">
            {{ t('common.home') }}
          </router-link>
          <router-link to="/products" class="text-gray-600 hover:text-primary transition-colors font-medium">
            {{ t('common.products') }}
          </router-link>
          <router-link to="/orders" class="text-gray-600 hover:text-primary transition-colors font-medium">
            {{ t('common.orders') }}
          </router-link>

          <!-- 语言切换 -->
          <div class="relative">
            <button @click="showLangMenu = !showLangMenu" class="flex items-center gap-1 text-gray-600 hover:text-primary transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span class="text-sm">{{ currentLangName }}</span>
            </button>
            <div v-if="showLangMenu" class="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
              <button v-for="lang in languages" :key="lang.code" @click="switchLanguage(lang.code)" class="block w-full px-4 py-2 text-left hover:bg-surface transition-colors text-sm" :class="locale === lang.code ? 'text-primary bg-surface' : 'text-gray-600'">
                {{ lang.name }}
              </button>
            </div>
          </div>

          <router-link to="/cart" class="relative text-gray-600 hover:text-primary transition-colors p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span class="absolute -top-1 -right-1 bg-pet-orange text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">3</span>
          </router-link>

          <!-- 已登录显示用户信息 -->
          <div v-if="userStore.isLoggedIn" class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold">
              {{ userStore.nickname.charAt(0).toUpperCase() }}
            </div>
            <div class="relative group">
              <button class="flex items-center gap-1 text-primary font-medium">
                {{ userStore.nickname }}
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div class="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <router-link to="/profile" class="block px-4 py-3 text-gray-600 hover:bg-surface hover:text-primary transition-colors rounded-t-xl">
                  {{ t('common.profile') }}
                </router-link>
                <router-link to="/orders" class="block px-4 py-3 text-gray-600 hover:bg-surface hover:text-primary transition-colors">
                  {{ t('common.orders') }}
                </router-link>
                <!-- 管理后台入口 -->
                <router-link v-if="userStore.isAdmin" to="/admin" class="block px-4 py-3 text-gray-600 hover:bg-surface hover:text-primary transition-colors">
                  {{ t('admin.dashboard') }}
                </router-link>
                <button @click="userStore.logout" class="w-full text-left px-4 py-3 text-gray-600 hover:bg-surface hover:text-pet-orange transition-colors rounded-b-xl">
                  {{ t('common.logout') }}
                </button>
              </div>
            </div>
          </div>

          <!-- 未登录显示登录按钮 -->
          <router-link v-else to="/login" class="btn-primary">
            {{ t('common.login') }}
          </router-link>
        </div>

        <!-- 移动端菜单 -->
        <button class="md:hidden p-2 text-gray-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- 主内容 -->
    <main>
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="bg-primary text-white py-12 mt-16">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-11 h-11 bg-accent rounded-2xl flex items-center justify-center">
                <svg class="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.5 9.5C3.12 9.5 2 8.38 2 7S3.12 4.5 4.5 4.5 7 5.62 7 7 5.88 9.5 4.5 9.5z"/>
                </svg>
              </div>
              <span class="text-xl font-heading font-bold">PetJoy</span>
            </div>
            <p class="text-white/70 text-sm">{{ t('nav.slogan') }}</p>
          </div>
          <div>
            <h4 class="font-semibold mb-4 text-accent">{{ t('nav.categories') }}</h4>
            <ul class="space-y-2 text-sm text-white/70">
              <li><a href="#" class="hover:text-accent transition-colors">{{ t('home.categories.dogFood') }}</a></li>
              <li><a href="#" class="hover:text-accent transition-colors">{{ t('home.categories.catFood') }}</a></li>
              <li><a href="#" class="hover:text-accent transition-colors">{{ t('home.categories.toys') }}</a></li>
              <li><a href="#" class="hover:text-accent transition-colors">{{ t('home.categories.cleaning') }}</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-4 text-accent">{{ t('nav.customerService') }}</h4>
            <ul class="space-y-2 text-sm text-white/70">
              <li><a href="#" class="hover:text-accent transition-colors">{{ t('nav.returnPolicy') }}</a></li>
              <li><a href="#" class="hover:text-accent transition-colors">{{ t('nav.shipping') }}</a></li>
              <li><a href="#" class="hover:text-accent transition-colors">{{ t('nav.contactUs') }}</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-4 text-accent">{{ t('nav.followUs') }}</h4>
            <div class="flex gap-3">
              <a href="#" class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div class="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/50">
          &copy; 2024 PetJoy. All rights reserved.
        </div>
      </div>
    </footer>

    <!-- 全局 Toast 弹窗 -->
    <div id="toast-container" class="fixed top-24 right-6 z-[100] space-y-3"></div>
  </div>
</template>

<style>
/* Toast 动画 */
.toast-enter {
  animation: slideIn 0.3s ease-out;
}
.toast-leave {
  animation: slideOut 0.3s ease-in;
}
@keyframes slideIn {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes slideOut {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(100%); opacity: 0; }
}
</style>
