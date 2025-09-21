<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="text-center mb-12">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Premium Coffee Collection</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">Discover our carefully curated selection of artisanal coffee blends, ready for pickup at your convenience.</p>
      </div>
      
      <ProductSearch v-model="searchTerm" />
      
      <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 my-12">
        <ProductCard 
          v-for="product in filteredProducts" 
          :key="product.id" 
          :product="product"
        />
      </div>
      
      <div v-else-if="searchTerm" class="text-center py-16">
        <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <h3 class="text-2xl font-semibold text-gray-700 mb-2">No products found</h3>
        <p class="text-gray-500">Try searching with different keywords</p>
      </div>
      
      <div v-else-if="loading" class="text-center py-16">
        <div class="animate-spin w-12 h-12 border-4 border-amber-200 border-t-amber-500 rounded-full mx-auto mb-4"></div>
        <h3 class="text-xl font-medium text-gray-700">Loading products...</h3>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
  inStock: boolean
}

const products = ref<Product[]>([])
const searchTerm = ref('')
const loading = ref(true)

const filteredProducts = computed(() => {
  if (!searchTerm.value) return products.value
  
  const term = searchTerm.value.toLowerCase()
  return products.value.filter(product => 
    product.name.toLowerCase().includes(term) ||
    product.description.toLowerCase().includes(term)
  )
})

const fetchProducts = async () => {
  try {
    const { data } = await $fetch<{ data: Product[] }>('/api/products')
    products.value = data
  } catch (error) {
    console.error('Failed to fetch products:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchProducts()
})

useSeoMeta({
  title: 'Coffee Shop - Order Pickup',
  description: 'Browse our premium coffee collection and schedule pickup'
})
</script>