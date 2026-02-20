import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '../api/modules'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('user') || 'null'))

  const isLoggedIn = computed(() => !!token.value)
  const nickname = computed(() => userInfo.value?.nickname || '用户')
  const avatar = computed(() => userInfo.value?.avatar)
  const role = computed(() => userInfo.value?.role || 'CUSTOMER')
  const isAdmin = computed(() => role.value === 'ADMIN' || role.value === 'MERCHANT')

  const login = async (account, password) => {
    const res = await authApi.login(account, password)
    token.value = res.token
    userInfo.value = res.user
    localStorage.setItem('token', res.token)
    localStorage.setItem('user', JSON.stringify(res.user))
    localStorage.setItem('userRole', res.user?.role || 'CUSTOMER')
    return res
  }

  const logout = () => {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('userRole')
  }

  const fetchProfile = async () => {
    if (!token.value) return
    try {
      const user = await authApi.getProfile()
      userInfo.value = user
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('userRole', user?.role || 'CUSTOMER')
    } catch (error) {
      logout()
    }
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    nickname,
    avatar,
    role,
    isAdmin,
    login,
    logout,
    fetchProfile
  }
})
