<template>
  <div class="bg-white p-6 mb-4 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
    <div class="flex flex-col md:flex-row gap-4">
      <div class="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
        <img 
          v-if="!imageError"
          :src="item.image" 
          :alt="`${item.name} coffee package`"
          class="w-full h-full object-cover"
          @error="handleImageError"
          loading="lazy"
        />
        <div 
          v-else 
          class="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-100 to-amber-50"
        >
          <svg class="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
          </svg>
        </div>
      </div>
      
      <div class="flex-1 min-w-0">
        <h4 class="text-lg font-semibold text-gray-900 mb-1">{{ item.name }}</h4>
        <p class="text-gray-500 text-sm">${{ item.price.toFixed(2) }} each</p>
      </div>
      
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2">
          <button 
            @click="decreaseQuantity"
            class="w-8 h-8 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors shadow-sm"
            :aria-label="'Decrease quantity of ' + item.name"
          >
            <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
            </svg>
          </button>
          <span class="w-8 text-center font-medium" :aria-label="`Quantity: ${item.quantity}`">{{ item.quantity }}</span>
          <button 
            @click="increaseQuantity"
            class="w-8 h-8 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors shadow-sm"
            :aria-label="'Increase quantity of ' + item.name"
          >
            <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </button>
        </div>
        
        <div class="font-semibold text-lg text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</div>
        
        <button 
          @click="removeItem"
          class="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
          :aria-label="'Remove ' + item.name + ' from cart'"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

const props = defineProps<{
  item: CartItem
}>()

const { updateQuantity, removeFromCart } = useCart()
const imageError = ref(false)

const increaseQuantity = () => {
  updateQuantity(props.item.id, props.item.quantity + 1)
}

const decreaseQuantity = () => {
  updateQuantity(props.item.id, props.item.quantity - 1)
}

const removeItem = () => {
  removeFromCart(props.item.id)
}

const handleImageError = () => {
  imageError.value = true
}
</script>