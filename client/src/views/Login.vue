<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-6">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-20 h-20 bg-gradient-to-br from-accent to-pet-orange rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-xl">
          <svg class="w-11 h-11 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4.5 9.5C3.12 9.5 2 8.38 2 7S3.12 4.5 4.5 4.5 7 5.62 7 7 5.88 9.5 4.5 9.5zM19.5 9.5C18.12 9.5 17 8.38 17 7s1.12-2.5 2.5-2.5S22 5.62 22 7s-1.12 2.5-2.5 2.5z"/>
          </svg>
        </div>
        <h1 class="text-3xl font-heading font-bold text-primary-dark">
          {{ isRegister ? t('auth.registerTitle') : t('auth.loginTitle') }}
        </h1>
        <p class="text-gray-500 mt-2">
          {{ isRegister ? t('auth.registerSubtitle') : t('auth.loginSubtitle') }}
        </p>
      </div>

      <!-- Form Card -->
      <div class="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
        <form @submit.prevent="handleSubmit">
          <div class="space-y-5">
            <!-- 昵称 (仅注册) -->
            <div v-if="isRegister">
              <label class="block text-sm font-semibold text-gray-700 mb-2">{{ t('auth.nickname') }}</label>
              <div class="relative">
                <div class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-surface rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  v-model="form.nickname"
                  type="text"
                  class="w-full pl-16 pr-4 py-4 bg-surface border-0 rounded-2xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-gray-700"
                  :placeholder="t('auth.nickname')"
                  :required="isRegister"
                />
              </div>
            </div>

            <!-- 邮箱 -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">{{ t('auth.email') }}</label>
              <div class="relative">
                <div class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-surface rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  v-model="form.account"
                  type="email"
                  class="w-full pl-16 pr-4 py-4 bg-surface border-0 rounded-2xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-gray-700"
                  placeholder="email@example.com"
                  required
                />
              </div>
            </div>

            <!-- 密码 -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">{{ t('auth.password') }}</label>
              <div class="relative">
                <div class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-surface rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  class="w-full pl-16 pr-14 py-4 bg-surface border-0 rounded-2xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-gray-700"
                  :placeholder="t('auth.password')"
                  required
                />
                <button type="button" @click="showPassword = !showPassword" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
                  <svg v-if="!showPassword" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- 确认密码 (仅注册) -->
            <div v-if="isRegister">
              <label class="block text-sm font-semibold text-gray-700 mb-2">{{ t('auth.confirmPassword') }}</label>
              <div class="relative">
                <div class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-surface rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <input
                  v-model="form.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  class="w-full pl-16 pr-14 py-4 bg-surface border-0 rounded-2xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-gray-700"
                  :placeholder="t('auth.confirmPassword')"
                  :required="isRegister"
                />
                <button type="button" @click="showConfirmPassword = !showConfirmPassword" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
                  <svg v-if="!showConfirmPassword" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- 记住我 & 忘记密码 (仅登录) -->
            <div v-if="!isRegister" class="flex items-center justify-between">
              <label class="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" v-model="form.remember" class="w-5 h-5 rounded-lg text-accent focus:ring-accent border-gray-300">
                <span class="text-sm text-gray-600 group-hover:text-primary transition-colors">{{ t('auth.rememberMe') }}</span>
              </label>
              <a href="#" class="text-sm text-primary hover:text-primary-dark transition-colors font-medium">{{ t('auth.forgotPassword') }}</a>
            </div>

            <!-- 用户协议 (仅注册) -->
            <div v-if="isRegister" class="flex items-start gap-2">
              <input type="checkbox" v-model="form.agree" class="w-5 h-5 mt-0.5 rounded-lg text-accent focus:ring-accent border-gray-300">
              <span class="text-sm text-gray-600">
                {{ t('auth.agreeTerms') }}
                <a href="#" class="text-primary hover:text-primary-dark">{{ t('auth.terms') }}</a>
                {{ t('auth.and') }}
                <a href="#" class="text-primary hover:text-primary-dark">{{ t('auth.privacy') }}</a>
              </span>
            </div>
          </div>

          <!-- Error Message -->
          <div v-if="error" class="mt-5 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ error }}
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-gradient-to-r from-accent to-pet-orange text-primary-dark py-4 rounded-2xl font-bold text-lg mt-6 hover:shadow-lg hover:shadow-accent/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            <span v-if="loading" class="w-6 h-6 border-3 border-primary-dark border-t-transparent rounded-full animate-spin"></span>
            <span>{{ loading ? (isRegister ? t('auth.registering') : t('auth.loggingIn')) : (isRegister ? t('common.register') : t('common.login')) }}</span>
          </button>
        </form>

        <!-- 快速登录 (仅登录) -->
        <template v-if="!isRegister">
          <div class="relative my-8">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-4 bg-white text-gray-400">{{ t('auth.quickLogin') }}</span>
            </div>
          </div>

          <button
            @click="useTestAccount"
            class="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all flex items-center justify-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
            {{ t('auth.useTestAccount') }}
          </button>
        </template>

        <p class="text-center text-sm text-gray-500 mt-8">
          {{ isRegister ? t('auth.hasAccount') : t('auth.noAccount') }}
          <a href="#" @click.prevent="toggleMode" class="text-primary hover:text-primary-dark font-semibold transition-colors">
            {{ isRegister ? t('auth.loginNow') : t('auth.registerNow') }}
          </a>
        </p>
      </div>

      <!-- 装饰 -->
      <div class="flex justify-center gap-4 mt-8">
        <div class="w-12 h-12 bg-pet-orange/20 rounded-2xl"></div>
        <div class="w-12 h-12 bg-accent/30 rounded-2xl"></div>
        <div class="w-12 h-12 bg-pet-pink/20 rounded-2xl"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '../stores/user'
import { authApi } from '../api/modules'
import { showToast } from '../utils/toast'

const { t } = useI18n()
const router = useRouter()
const userStore = useUserStore()

const isRegister = ref(false)

const form = reactive({
  nickname: '',
  account: '',
  password: '',
  confirmPassword: '',
  remember: false,
  agree: false
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)
const error = ref('')

const toggleMode = () => {
  isRegister.value = !isRegister.value
  error.value = ''
  form.nickname = ''
  form.confirmPassword = ''
  form.agree = false
}

const handleSubmit = async () => {
  error.value = ''

  if (!form.account || !form.password) {
    error.value = t('auth.fillRequired')
    return
  }

  if (isRegister.value) {
    // 注册验证
    if (!form.nickname) {
      error.value = t('auth.enterNickname')
      return
    }
    if (form.password !== form.confirmPassword) {
      error.value = t('auth.passwordMismatch')
      return
    }
    if (!form.agree) {
      error.value = t('auth.mustAgree')
      return
    }

    loading.value = true
    try {
      await authApi.register({
        email: form.account,
        password: form.password,
        nickname: form.nickname
      })
      showToast(t('auth.registerSuccess'), 'success')
      isRegister.value = false
      form.password = ''
      form.confirmPassword = ''
    } catch (err) {
      error.value = err.error || t('auth.registerFailed')
      showToast(err.error || t('auth.registerFailed'), 'error')
    } finally {
      loading.value = false
    }
  } else {
    // 登录
    loading.value = true
    try {
      await userStore.login(form.account, form.password)
      showToast(t('auth.loginSuccess'), 'success')
      router.push('/')
    } catch (err) {
      error.value = err.error || t('auth.loginFailed')
      showToast(err.error || t('auth.loginFailed'), 'error')
    } finally {
      loading.value = false
    }
  }
}

const useTestAccount = () => {
  form.account = 'test@petjoy.com'
  form.password = '123456'
  showToast(t('auth.testAccountFilled'), 'info')
}
</script>
