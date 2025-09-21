<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 class="text-4xl font-bold text-center text-gray-900 mb-8">Order Management</h1>
      
      <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
        <div class="flex flex-wrap gap-3 mb-8">
          <button 
            @click="selectedStatus = ''"
            class="px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            :class="selectedStatus === '' ? 'bg-amber-500 text-white shadow-md' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'"
          >
            All Orders
          </button>
          <button 
            v-for="status in orderStatuses" 
            :key="status.value"
            @click="selectedStatus = status.value"
            class="px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            :class="selectedStatus === status.value ? 'bg-amber-500 text-white shadow-md' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'"
          >
            {{ status.label }}
          </button>
        </div>

        <div v-if="filteredOrders.length > 0" class="space-y-4">
          <OrderStatus 
            v-for="order in filteredOrders" 
            :key="order.id" 
            :order="order"
            :show-actions="true"
          />
        </div>
        
        <div v-else-if="loading" class="text-center py-16">
          <div class="animate-spin w-12 h-12 border-4 border-amber-200 border-t-amber-500 rounded-full mx-auto mb-4"></div>
          <h3 class="text-xl font-medium text-gray-700">Loading orders...</h3>
        </div>
        
        <div v-else class="text-center py-16">
          <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-semibold text-gray-700 mb-2">No orders found</h3>
          <p class="text-gray-500">{{ selectedStatus ? 'No orders with this status' : 'No orders have been placed yet' }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { orders, fetchAdminOrders, getOrdersByStatus } = useOrders()

const selectedStatus = ref('')
const loading = ref(true)

const orderStatuses = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'CONFIRMED', label: 'Confirmed' },
  { value: 'READY', label: 'Ready' },
  { value: 'PICKED_UP', label: 'Picked Up' },
  { value: 'CANCELED', label: 'Canceled' }
]

const filteredOrders = computed(() => {
  return getOrdersByStatus(selectedStatus.value as any)
})

const loadOrders = async () => {
  try {
    await fetchAdminOrders()
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadOrders()
})

useSeoMeta({
  title: 'Admin - Order Management',
  description: 'Manage and track coffee orders'
})
</script>