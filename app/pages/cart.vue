<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 class="text-4xl font-bold text-center text-gray-900 mb-8">Shopping Cart</h1>
      
      <div v-if="cartItems.length > 0">
        <div class="mb-8">
          <CartItem 
            v-for="item in cartItems" 
            :key="item.id" 
            :item="item"
          />
        </div>
        
        <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <h3 class="text-2xl font-semibold mb-6 text-gray-900">Order Summary</h3>
          <div class="space-y-3">
            <div class="flex justify-between items-center text-lg">
              <span class="text-gray-600">Subtotal:</span>
              <span class="font-medium">${{ cartTotal.toFixed(2) }}</span>
            </div>
            <div class="border-t border-gray-200 pt-3">
              <div class="flex justify-between items-center text-xl font-bold">
                <span>Total:</span>
                <span class="text-gray-900">${{ cartTotal.toFixed(2) }}</span>
              </div>
            </div>
          </div>
          
          <div class="flex flex-col sm:flex-row gap-4 mt-8">
            <NuxtLink to="/checkout" class="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 text-center">
              Proceed to Checkout
            </NuxtLink>
            <button @click="clearCart" class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-4 px-6 rounded-xl transition-colors">
              Clear Cart
            </button>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-20">
        <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5A1 1 0 006.9 19H19"></path>
          </svg>
        </div>
        <h3 class="text-3xl font-semibold text-gray-700 mb-4">Your cart is empty</h3>
        <p class="text-gray-500 mb-8">Add some delicious coffee to your cart</p>
        <NuxtLink to="/" class="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl transition-colors">
          Browse Products
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { cartItems, cartTotal, clearCart } = useCart()

useSeoMeta({
  title: 'Shopping Cart - Coffee Shop',
  description: 'Review your selected coffee products'
})
</script>