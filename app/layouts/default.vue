<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
          <div class="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
            <NuxtLink to="/" class="hover:from-amber-700 hover:to-amber-800 transition-all flex items-center gap-2">
                <img 
                    src="/logo.svg" 
                    alt="Coffee Hub Logo" 
                    class="w-8 h-8"
                />
              Coffee Hub
            </NuxtLink>
          </div>
          <nav>
            <ul class="flex space-x-8 items-center">
              <li>
                <NuxtLink 
                  to="/" 
                  class="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-amber-50"
                  aria-label="Browse products"
                >
                  Products
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/cart" 
                  class="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-amber-50 flex items-center gap-2"
                  aria-label="View shopping cart"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5A1 1 0 006.9 19H19"></path>
                  </svg>
                  <span>Cart</span>
                  <span 
                    v-if="cartCount > 0" 
                    class="bg-amber-500 text-white rounded-full px-2 py-1 text-xs font-bold leading-none min-w-[1.25rem] text-center"
                    :aria-label="`${cartCount} items in cart`"
                  >
                    {{ cartCount }}
                  </span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/admin" 
                  class="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-amber-50"
                  aria-label="Admin panel"
                >
                  Admin
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
    <main>
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { cartCount } = useCart()
</script>