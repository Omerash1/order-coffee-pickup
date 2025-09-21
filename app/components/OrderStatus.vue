<template>
  <div class="bg-white border border-gray-200 hover:border-amber-300 rounded-xl p-6 mb-4 transition-all duration-300 hover:shadow-md">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-3">
      <div>
        <h3 class="text-xl font-bold text-gray-900">Order #{{ order.id }}</h3>
        <p class="text-gray-600">{{ order.customerName }} • {{ formatOrderDate(order.createdAt) }}</p>
      </div>
      <div class="px-4 py-2 rounded-full text-sm font-semibold" :class="getStatusClass(order.status)">
        {{ getStatusDisplay(order.status) }}
      </div>
    </div>
    
    <div class="space-y-3 text-sm">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p class="text-gray-500">Pickup Location</p>
          <p class="font-medium">{{ order.pickupPoint }}</p>
        </div>
        <div>
          <p class="text-gray-500">Pickup Time</p>
          <p class="font-medium">{{ formatOrderDate(order.pickupDate) }} at {{ order.pickupTime }}</p>
        </div>
        <div>
          <p class="text-gray-500">Phone</p>
          <p class="font-medium">{{ order.customerPhone }}</p>
        </div>
        <div>
          <p class="text-gray-500">Total Amount</p>
          <p class="font-bold text-lg text-gray-900">${{ order.totalAmount.toFixed(2) }}</p>
        </div>
      </div>
      
      <div class="mt-4 pt-4 border-t border-gray-100">
        <p class="text-gray-500 mb-2">Items Ordered</p>
        <div class="space-y-2">
          <div v-for="item in order.orderItems" :key="item.id" class="flex justify-between items-center py-1">
            <span class="text-gray-700">{{ item.product.name }} × {{ item.quantity }}</span>
            <span class="font-medium">${{ (item.unitPrice * item.quantity).toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <div v-if="showActions" class="mt-6 flex flex-wrap gap-2">
        <button 
          v-if="order.status === 'PENDING'"
          @click="updateStatus('CONFIRMED')"
          class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Confirm Order
        </button>
        <button 
          v-if="order.status === 'CONFIRMED'"
          @click="updateStatus('READY')"
          class="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Mark Ready
        </button>
        <button 
          v-if="order.status === 'READY'"
          @click="updateStatus('PICKED_UP')"
          class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Mark Picked Up
        </button>
        <button 
          v-if="order.status !== 'CANCELED' && order.status !== 'PICKED_UP'"
          @click="updateStatus('CANCELED')"
          class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Cancel Order
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Order {
  id: number
  status: string
  customerName: string
  customerPhone: string
  pickupPoint: string
  pickupDate: string
  pickupTime: string
  totalAmount: number
  createdAt: string
  orderItems: Array<{
    id: number
    quantity: number
    unitPrice: number
    product: {
      name: string
    }
  }>
}

const props = defineProps<{
  order: Order
  showActions?: boolean
}>()

const { updateOrderStatus, formatOrderDate, getStatusDisplay } = useOrders()

const getStatusClass = (status: string) => {
  const classes = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-blue-100 text-blue-800',
    READY: 'bg-green-100 text-green-800',
    PICKED_UP: 'bg-gray-100 text-gray-800',
    CANCELED: 'bg-red-100 text-red-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const updateStatus = async (status: string) => {
  try {
    await updateOrderStatus(props.order.id, status as any)
  } catch (error) {
    console.error('Failed to update status:', error)
  }
}
</script>