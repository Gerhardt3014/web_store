<template>
  <div class="max-w-4xl mx-auto px-6 py-8">
    <h1 class="text-3xl font-heading font-bold text-primary-dark mb-8">个人中心</h1>

    <!-- 用户信息 -->
    <div class="bg-white rounded-2xl p-6 shadow-sm mb-8">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white text-2xl font-bold">
          {{ userStore.nickname.charAt(0).toUpperCase() }}
        </div>
        <div>
          <h2 class="text-xl font-bold text-primary-dark">{{ userStore.nickname }}</h2>
          <p class="text-gray-500">{{ userStore.userInfo?.email }}</p>
        </div>
      </div>
    </div>

    <!-- 收货地址 -->
    <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 class="font-semibold text-primary-dark">收货地址</h2>
        <button @click="showAddModal = true" class="btn-primary py-2 px-4 text-sm">
          + 添加地址
        </button>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="p-12 text-center">
        <div class="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>

      <!-- Empty -->
      <div v-else-if="addresses.length === 0" class="p-12 text-center">
        <div class="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
        </div>
        <p class="text-gray-500">暂无收货地址</p>
      </div>

      <!-- Address List -->
      <div v-else class="divide-y divide-gray-100">
        <div v-for="addr in addresses" :key="addr.id" class="p-6 hover:bg-surface/50 transition-colors">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <span class="font-semibold text-primary-dark">{{ addr.name }}</span>
                <span class="text-gray-600">{{ addr.phone }}</span>
                <span v-if="addr.isDefault" class="bg-accent text-primary-dark text-xs px-2 py-0.5 rounded-full font-medium">
                  默认
                </span>
              </div>
              <p class="text-gray-500 text-sm">
                {{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}
              </p>
            </div>
            <div class="flex items-center gap-3 ml-4">
              <button
                v-if="!addr.isDefault"
                @click="setDefaultAddress(addr.id)"
                class="text-sm text-gray-500 hover:text-primary transition-colors"
              >
                设为默认
              </button>
              <button
                @click="editAddress(addr)"
                class="text-sm text-gray-500 hover:text-primary transition-colors"
              >
                编辑
              </button>
              <button
                @click="deleteAddress(addr.id)"
                class="text-sm text-gray-500 hover:text-pet-orange transition-colors"
              >
                删除
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 添加/编辑地址弹窗 -->
    <div v-if="showAddModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-3xl p-8 max-w-md w-full">
        <h3 class="text-xl font-bold text-primary-dark mb-6">
          {{ editingAddress ? '编辑地址' : '添加地址' }}
        </h3>

        <form @submit.prevent="saveAddress">
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm text-gray-600 mb-1">收货人 *</label>
                <input
                  v-model="form.name"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="姓名"
                  required
                >
              </div>
              <div>
                <label class="block text-sm text-gray-600 mb-1">手机号 *</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="手机号"
                  required
                >
              </div>
            </div>

            <div class="grid grid-cols-3 gap-4">
              <div>
                <label class="block text-sm text-gray-600 mb-1">省份</label>
                <input
                  v-model="form.province"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="如: 广东省"
                >
              </div>
              <div>
                <label class="block text-sm text-gray-600 mb-1">城市</label>
                <input
                  v-model="form.city"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="如: 深圳市"
                >
              </div>
              <div>
                <label class="block text-sm text-gray-600 mb-1">区/县</label>
                <input
                  v-model="form.district"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="如: 南山区"
                >
              </div>
            </div>

            <div>
              <label class="block text-sm text-gray-600 mb-1">详细地址 *</label>
              <textarea
                v-model="form.detail"
                rows="2"
                class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-none"
                placeholder="街道、楼栋、门牌号等"
                required
              ></textarea>
            </div>

            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="form.isDefault" class="w-4 h-4 rounded text-accent focus:ring-accent">
              <span class="text-sm text-gray-600">设为默认地址</span>
            </label>
          </div>

          <div class="flex gap-3 mt-6">
            <button
              type="button"
              @click="closeModal"
              class="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:border-primary hover:text-primary transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="flex-1 btn-primary py-3 flex items-center justify-center"
            >
              <span v-if="saving" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span v-else>保存</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import { addressApi } from '../api/modules'

const userStore = useUserStore()
const addresses = ref([])
const loading = ref(true)
const saving = ref(false)
const showAddModal = ref(false)
const editingAddress = ref(null)

const form = reactive({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: '',
  isDefault: false
})

const fetchAddresses = async () => {
  loading.value = true
  try {
    addresses.value = await addressApi.getAddresses()
  } catch (error) {
    console.error('获取地址失败:', error)
  } finally {
    loading.value = false
  }
}

const editAddress = (addr) => {
  editingAddress.value = addr
  form.name = addr.name
  form.phone = addr.phone
  form.province = addr.province
  form.city = addr.city
  form.district = addr.district
  form.detail = addr.detail
  form.isDefault = addr.isDefault
  showAddModal.value = true
}

const closeModal = () => {
  showAddModal.value = false
  editingAddress.value = null
  form.name = ''
  form.phone = ''
  form.province = ''
  form.city = ''
  form.district = ''
  form.detail = ''
  form.isDefault = false
}

const saveAddress = async () => {
  saving.value = true
  try {
    if (editingAddress.value) {
      await addressApi.updateAddress(editingAddress.value.id, form)
    } else {
      await addressApi.addAddress(form)
    }
    await fetchAddresses()
    closeModal()
  } catch (error) {
    alert(error.error || '保存失败')
  } finally {
    saving.value = false
  }
}

const deleteAddress = async (id) => {
  if (!confirm('确定删除这个地址吗？')) return

  try {
    await addressApi.deleteAddress(id)
    addresses.value = addresses.value.filter(a => a.id !== id)
  } catch (error) {
    alert(error.error || '删除失败')
  }
}

const setDefaultAddress = async (id) => {
  try {
    await addressApi.setDefault(id)
    addresses.value.forEach(a => {
      a.isDefault = a.id === id
    })
  } catch (error) {
    alert(error.error || '设置失败')
  }
}

onMounted(() => {
  fetchAddresses()
})
</script>
