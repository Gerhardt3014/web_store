// Toast 弹窗工具
export const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container')
  if (!container) return

  const toast = document.createElement('div')

  const bgColor = {
    success: 'bg-pet-green',
    error: 'bg-pet-orange',
    info: 'bg-primary'
  }[type] || 'bg-pet-green'

  const icon = {
    success: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />',
    error: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />',
    info: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />'
  }[type]

  toast.className = `${bgColor} text-white px-5 py-4 rounded-2xl shadow-xl flex items-center gap-3 min-w-[280px] transform translate-x-full opacity-0 transition-all duration-300`
  toast.innerHTML = `
    <svg class="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">${icon}</svg>
    <span class="font-medium">${message}</span>
  `

  container.appendChild(toast)

  // 动画进入
  requestAnimationFrame(() => {
    toast.classList.remove('translate-x-full', 'opacity-0')
  })

  // 自动消失
  setTimeout(() => {
    toast.classList.add('translate-x-full', 'opacity-0')
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}

export default showToast
