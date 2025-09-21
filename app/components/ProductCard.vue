<template>
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <div class="relative h-64 bg-gradient-to-br from-amber-100 to-amber-50">
      <img 
        v-if="!imageError"
        :src="product.image" 
        :alt="`${product.name} coffee package`"
        class="w-full h-full object-cover"
        @error="handleImageError"
        loading="lazy"
      />
      <div 
        v-else 
        class="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-100 to-amber-50"
      >
        <div class="text-center">
          <div class="w-16 h-16 mx-auto mb-2 bg-amber-200 rounded-full flex items-center justify-center">
            <svg class="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
            </svg>
          </div>
          <p class="text-sm text-amber-600 font-medium">{{ product.name }}</p>
        </div>
      </div>
      <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold">
        ${{ product.price.toFixed(2) }}
      </div>
    </div>
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-2">{{ product.name }}</h3>
      <p class="text-gray-600 text-sm mb-4 h-10">{{ product.description }}</p>
      <button 
        @click="addToCart"
        class="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
        :disabled="!product.inStock"
        :aria-label="`Add ${product.name} to cart`"
      >
        {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
      </button>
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

const props = defineProps<{
  product: Product
}>()

const { addToCart: addProductToCart } = useCart()
const imageError = ref(false)

const addToCart = () => {
  addProductToCart({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.image
  })
}

const handleImageError = () => {
  imageError.value = true
}
</script>