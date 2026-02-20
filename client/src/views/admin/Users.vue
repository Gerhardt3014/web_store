<template>
  <div class="min-h-screen bg-surface">
    <div class="max-w-7xl mx-auto px-6 py-8">
      <h1 class="text-3xl font-heading font-bold text-primary-dark mb-8">{{ t('admin.users.title') }}</h1>

      <!-- 搜索 -->
      <div class="bg-white rounded-2xl p-4 shadow-sm mb-6">
        <div class="flex flex-wrap gap-4">
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="t('common.search')"
            class="flex-1 min-w-[200px] px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none"
          >
          <select v-model="roleFilter" class="px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
            <option value="">{{ t('common.all') }} {{ t('admin.users.role') }}</option>
            <option value="CUSTOMER">{{ t('admin.users.roles.CUSTOMER') }}</option>
            <option value="MERCHANT">{{ t('admin.users.roles.MERCHANT') }}</option>
            <option value="ADMIN">{{ t('admin.users.roles.ADMIN') }}</option>
          </select>
          <button @click="fetchUsers" class="btn-primary py-2 px-6">
            {{ t('common.search') }}
          </button>
        </div>
      </div>

      <!-- 用户列表 -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div v-if="loading" class="py-12 text-center">
          <div class="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>

        <div v-else-if="users.length === 0" class="py-12 text-center text-gray-500">
          暂无用户
        </div>

        <table v-else class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.users.userId') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.users.nickname') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.users.email') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.users.role') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('common.action') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" class="border-t border-gray-100 hover:bg-gray-50">
              <td class="py-4 px-6 text-gray-500">{{ user.id }}</td>
              <td class="py-4 px-6">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold">
                    {{ (user.nickname || user.email)?.charAt(0)?.toUpperCase() }}
                  </div>
                  <span class="font-medium">{{ user.nickname || '-' }}</span>
                </div>
              </td>
              <td class="py-4 px-6 text-gray-600">{{ user.email }}</td>
              <td class="py-4 px-6">
                <span :class="getRoleClass(user.role)" class="text-xs px-2 py-1 rounded-full">
                  {{ t(`admin.users.roles.${user.role}`) }}
                </span>
              </td>
              <td class="py-4 px-6">
                <button @click="openRoleModal(user)" class="text-primary hover:text-primary-dark">
                  {{ t('admin.users.changeRole') }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 修改角色弹窗 -->
    <div v-if="showRoleModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-3xl p-8 max-w-md w-full">
        <h2 class="text-2xl font-heading font-bold text-primary-dark mb-6">{{ t('admin.users.changeRole') }}</h2>

        <div class="space-y-4 mb-6">
          <p class="text-gray-600">
            {{ t('admin.users.nickname') }}: <span class="font-medium text-primary-dark">{{ selectedUser?.nickname }}</span>
          </p>
          <p class="text-gray-600">
            {{ t('admin.users.email') }}: <span class="font-medium text-primary-dark">{{ selectedUser?.email }}</span>
          </p>

          <div>
            <label class="block text-sm text-gray-600 mb-2">{{ t('admin.users.role') }}</label>
            <select v-model="selectedRole" class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
              <option value="CUSTOMER">{{ t('admin.users.roles.CUSTOMER') }}</option>
              <option value="MERCHANT">{{ t('admin.users.roles.MERCHANT') }}</option>
              <option value="ADMIN">{{ t('admin.users.roles.ADMIN') }}</option>
            </select>
          </div>
        </div>

        <div class="flex gap-4">
          <button @click="updateRole" :disabled="updating" class="btn-primary flex-1 py-3">
            <span v-if="updating" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block mr-2"></span>
            {{ t('common.save') }}
          </button>
          <button @click="showRoleModal = false" class="flex-1 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50">
            {{ t('common.cancel') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { adminApi } from '../../api/modules'

const { t } = useI18n()

const users = ref([])
const loading = ref(true)
const searchQuery = ref('')
const roleFilter = ref('')
const showRoleModal = ref(false)
const selectedUser = ref(null)
const selectedRole = ref('CUSTOMER')
const updating = ref(false)

const getRoleClass = (role) => {
  const classes = {
    CUSTOMER: 'bg-gray-100 text-gray-700',
    MERCHANT: 'bg-blue-100 text-blue-700',
    ADMIN: 'bg-purple-100 text-purple-700'
  }
  return classes[role] || 'bg-gray-100 text-gray-700'
}

const fetchUsers = async () => {
  loading.value = true
  try {
    const data = await adminApi.getUsers({
      search: searchQuery.value,
      role: roleFilter.value
    })
    users.value = data.users || []
  } catch (error) {
    console.error('获取用户列表失败:', error)
  } finally {
    loading.value = false
  }
}

const openRoleModal = (user) => {
  selectedUser.value = user
  selectedRole.value = user.role
  showRoleModal.value = true
}

const updateRole = async () => {
  updating.value = true
  try {
    await adminApi.updateUserRole(selectedUser.value.id, selectedRole.value)
    selectedUser.value.role = selectedRole.value
    showRoleModal.value = false
  } catch (error) {
    alert(error.error || '更新失败')
  } finally {
    updating.value = false
  }
}

onMounted(() => {
  fetchUsers()
})
</script>
