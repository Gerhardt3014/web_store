<template>
  <div class="min-h-screen bg-surface">
    <div class="max-w-7xl mx-auto px-6 py-8">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-heading font-bold text-primary-dark">{{ t('admin.products.title') }}</h1>
        <button @click="openAddModal" class="btn-primary flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          {{ t('admin.products.addProduct') }}
        </button>
      </div>

      <!-- 搜索筛选 -->
      <div class="bg-white rounded-2xl p-4 shadow-sm mb-6">
        <div class="flex flex-wrap gap-4">
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="t('common.search')"
            class="flex-1 min-w-[200px] px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none"
          >
          <select v-model="statusFilter" class="px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
            <option value="">{{ t('common.all') }}</option>
            <option value="1">{{ t('admin.products.onSale') }}</option>
            <option value="0">{{ t('admin.products.offSale') }}</option>
          </select>
          <button @click="fetchProducts" class="btn-primary py-2 px-6">
            {{ t('common.search') }}
          </button>
        </div>
      </div>

      <!-- 商品列表 -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div v-if="loading" class="py-12 text-center">
          <div class="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>

        <div v-else-if="products.length === 0" class="py-12 text-center text-gray-500">
          {{ t('common.loading') }}
        </div>

        <table v-else class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.products.mainImage') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.products.productName') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.products.price') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.products.stock') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.products.sales') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('admin.products.status') }}</th>
              <th class="text-left py-4 px-6 text-sm text-gray-500">{{ t('common.action') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.id" class="border-t border-gray-100 hover:bg-gray-50">
              <td class="py-4 px-6">
                <img :src="product.mainImage" :alt="product.name" class="w-12 h-12 rounded-lg object-cover">
              </td>
              <td class="py-4 px-6">
                <div>
                  <p class="font-medium text-primary-dark">{{ product.name }}</p>
                  <p class="text-sm text-gray-500 truncate max-w-[200px]">{{ product.desc }}</p>
                </div>
              </td>
              <td class="py-4 px-6">
                <span class="text-accent font-bold">¥{{ product.price }}</span>
                <span v-if="product.originalPrice" class="text-sm text-gray-400 line-through ml-2">¥{{ product.originalPrice }}</span>
              </td>
              <td class="py-4 px-6">
                <span :class="product.stock < 10 ? 'text-red-500' : 'text-gray-600'">{{ product.stock }}</span>
              </td>
              <td class="py-4 px-6 text-gray-600">{{ product.sales }}</td>
              <td class="py-4 px-6">
                <span :class="product.status === 1 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'" class="text-xs px-2 py-1 rounded-full">
                  {{ product.status === 1 ? t('admin.products.onSale') : t('admin.products.offSale') }}
                </span>
              </td>
              <td class="py-4 px-6">
                <div class="flex gap-2">
                  <button @click="openEditModal(product)" class="text-primary hover:text-primary-dark">
                    {{ t('common.edit') }}
                  </button>
                  <button @click="toggleStatus(product)" :class="product.status === 1 ? 'text-red-500 hover:text-red-600' : 'text-green-500 hover:text-green-600'">
                    {{ product.status === 1 ? t('admin.products.offSale') : t('admin.products.onSale') }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 添加/编辑弹窗 -->
    <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h2 class="text-2xl font-heading font-bold text-primary-dark mb-6">
          {{ isEditing ? t('admin.products.editProduct') : t('admin.products.addProduct') }}
        </h2>

        <form @submit.prevent="saveProduct" class="space-y-4">
          <div>
            <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.productName') }} *</label>
            <input v-model="form.name" type="text" required class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.price') }} *</label>
              <input v-model.number="form.price" type="number" step="0.01" required class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.originalPrice') }}</label>
              <input v-model.number="form.originalPrice" type="number" step="0.01" class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.stock') }} *</label>
              <input v-model.number="form.stock" type="number" required class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.category') }}</label>
              <select v-model="form.categoryId" class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none">
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.mainImage') }} *</label>
            <input v-model="form.mainImage" type="url" required class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none" placeholder="https://...">
          </div>

          <div>
            <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.description') }}</label>
            <textarea v-model="form.desc" rows="3" class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none"></textarea>
          </div>

          <div>
            <label class="block text-sm text-gray-600 mb-1">{{ t('admin.products.content') }}</label>
            <textarea v-model="form.content" rows="4" class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:outline-none"></textarea>
          </div>

          <div class="flex gap-4 pt-4">
            <button type="submit" :disabled="saving" class="btn-primary flex-1 py-3">
              <span v-if="saving" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block mr-2"></span>
              {{ t('common.save') }}
            </button>
            <button type="button" @click="closeModal" class="flex-1 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50">
              {{ t('common.cancel') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { adminApi, productApi } from '../../api/modules'

const { t } = useI18n()

const products = ref([])
const categories = ref([])
const loading = ref(true)
const saving = ref(false)
const showModal = ref(false)
const isEditing = ref(false)
const searchQuery = ref('')
const statusFilter = ref('')

const form = reactive({
  id: null,
  name: '',
  desc: '',
  content: '',
  price: 0,
  originalPrice: null,
  stock: 0,
  categoryId: 1,
  mainImage: ''
})

const fetchProducts = async () => {
  loading.value = true
  try {
    const data = await adminApi.getProducts({
      search: searchQuery.value,
      status: statusFilter.value
    })
    products.value = data.products || []
  } catch (error) {
    console.error('获取商品列表失败:', error)
  } finally {
    loading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const data = await productApi.getCategories()
    categories.value = data
  } catch (error) {
    console.error('获取分类失败:', error)
  }
}

const openAddModal = () => {
  isEditing.value = false
  Object.assign(form, {
    id: null,
    name: '',
    desc: '',
    content: '',
    price: 0,
    originalPrice: null,
    stock: 0,
    categoryId: categories.value[0]?.id || 1,
    mainImage: ''
  })
  showModal.value = true
}

const openEditModal = (product) => {
  isEditing.value = true
  Object.assign(form, {
    id: product.id,
    name: product.name,
    desc: product.desc || '',
    content: product.content || '',
    price: parseFloat(product.price),
    originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : null,
    stock: product.stock,
    categoryId: product.categoryId,
    mainImage: product.mainImage
  })
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const saveProduct = async () => {
  saving.value = true
  try {
    if (isEditing.value) {
      await adminApi.updateProduct(form.id, form)
    } else {
      await adminApi.createProduct(form)
    }
    closeModal()
    fetchProducts()
  } catch (error) {
    alert(error.error || '保存失败')
  } finally {
    saving.value = false
  }
}

const toggleStatus = async (product) => {
  try {
    await adminApi.updateProduct(product.id, {
      status: product.status === 1 ? 0 : 1
    })
    fetchProducts()
  } catch (error) {
    alert(error.error || '操作失败')
  }
}

onMounted(() => {
  fetchProducts()
  fetchCategories()
})
</script>
