<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
      <h1 class="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6 sm:mb-8">Checkout</h1>
      
      <div v-if="cartItems.length > 0">
        <form @submit.prevent="submitOrder" class="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200">
          <div class="space-y-6">
            <div>
              <label for="customerName" class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input
                id="customerName"
                v-model="form.customerName"
                type="text"
                class="w-full px-4 py-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                required
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label for="customerPhone" class="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <input
                id="customerPhone"
                v-model="form.customerPhone"
                type="tel"
                class="w-full px-4 py-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                required
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label for="pickupPoint" class="block text-sm font-semibold text-gray-700 mb-2">Pickup Location</label>
              <div class="relative">
                <select
                  id="pickupPoint"
                  v-model="form.pickupPoint"
                  class="w-full px-4 py-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all appearance-none bg-white cursor-pointer"
                  required
                >
                  <option value="">Choose pickup location</option>
                  <option value="Tel Aviv - Center">Tel Aviv - Center</option>
                  <option value="Tel Aviv - North">Tel Aviv - North</option>
                  <option value="Jerusalem">Jerusalem</option>
                  <option value="Haifa">Haifa</option>
                  <option value="Beer Sheva">Beer Sheva</option>
                  <option value="Eilat">Eilat</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label for="pickupDate" class="block text-sm font-semibold text-gray-700 mb-2">Pickup Date</label>
              <input
                id="pickupDate"
                v-model="form.pickupDate"
                type="date"
                class="w-full px-4 py-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                :min="minDate"
                :max="maxDate"
                required
              />
              <p class="text-xs text-gray-500 mt-1">You can only choose pickup dates up to 3 days in advance</p>
            </div>

            <div>
              <label for="pickupTime" class="block text-sm font-semibold text-gray-700 mb-2">Pickup Time</label>
              <div class="relative">
                <select
                  id="pickupTime"
                  v-model="form.pickupTime"
                  class="w-full px-4 py-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all appearance-none bg-white cursor-pointer"
                  required
                >
                  <option value="">Choose time</option>
                  <option v-for="time in availableTimes" :key="time" :value="time" class="py-2">
                    {{ time }}
                  </option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label for="notes" class="block text-sm font-semibold text-gray-700 mb-2">Special Instructions (Optional)</label>
              <textarea
                id="notes"
                v-model="form.notes"
                class="w-full px-4 py-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all resize-none"
                rows="3"
                placeholder="Any special requests or notes..."
              />
            </div>
          </div>

          <div class="bg-amber-50 border border-amber-200 p-4 sm:p-6 rounded-xl mt-6 sm:mt-8">
            <h3 class="text-lg sm:text-xl font-semibold mb-4 text-gray-900">Order Summary</h3>
            <div class="space-y-2">
              <div class="flex justify-between text-gray-700 text-sm sm:text-base">
                <span>Subtotal:</span>
                <span>${{ cartTotal.toFixed(2) }}</span>
              </div>
              <div v-if="form.pickupPoint !== 'Eilat'" class="flex justify-between text-gray-700 text-sm sm:text-base">
                <span>Tax (17%):</span>
                <span>${{ calculateVAT(form.pickupPoint).toFixed(2) }}</span>
              </div>
              <div v-if="form.pickupPoint === 'Eilat'" class="flex justify-between text-green-600 text-sm sm:text-base">
                <span>Eilat - Tax Free Zone:</span>
                <span>$0.00</span>
              </div>
              <div class="flex justify-between text-lg sm:text-xl font-bold border-t border-amber-300 pt-2 text-gray-900">
                <span>Total:</span>
                <span>${{ calculateTotal(form.pickupPoint).toFixed(2) }}</span>
              </div>
              <p v-if="form.pickupPoint === 'Eilat'" class="text-xs sm:text-sm text-green-600 mt-2 font-medium">
                Eilat pickup - Tax-free zone, no VAT applied
              </p>
            </div>
          </div>

          <button 
            type="submit" 
            class="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 sm:py-5 px-6 rounded-xl transition-all duration-300 mt-6 sm:mt-8 text-base sm:text-lg"
            :disabled="submitting"
          >
            {{ submitting ? 'Processing Order...' : 'Place Order' }}
          </button>
        </form>
      </div>
      
      <div v-else class="text-center py-20">
        <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5A1 1 0 006.9 19H19"></path>
          </svg>
        </div>
        <h3 class="text-3xl font-semibold text-gray-700 mb-4">Cart is empty</h3>
        <p class="text-gray-500 mb-8">You need items in your cart to checkout</p>
        <NuxtLink to="/" class="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl transition-colors">
          Browse Products
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { cartItems, cartTotal, calculateVAT, calculateTotal, clearCart } = useCart()
const { createOrder } = useOrders()

const form = reactive({
  customerName: '',
  customerPhone: '',
  pickupPoint: '',
  pickupDate: '',
  pickupTime: '',
  notes: ''
})

const submitting = ref(false)

const availableTimes = [
  '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
]

const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

const maxDate = computed(() => {
  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 3)
  return maxDate.toISOString().split('T')[0]
})

// Shabbat
const isShabbat = (dateString: string) => {
  const date = new Date(dateString)
  return date.getDay() === 6
}

const validatePickupDate = () => {
  if (!form.pickupDate) return
  
  const selectedDate = new Date(form.pickupDate)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  const maxAllowedDate = new Date(today)
  maxAllowedDate.setDate(today.getDate() + 3)
  
  if (selectedDate < tomorrow || selectedDate > maxAllowedDate) {
    form.pickupDate = ''
    alert('Please select a pickup date between tomorrow and 3 days from today.')
    return
  }
  
  if (isShabbat(form.pickupDate)) {
    form.pickupDate = ''
    alert('Pickup is not available on Shabbat (Saturday). Please choose another day.')
  }
}

watch(() => form.pickupDate, validatePickupDate)

const submitOrder = async () => {
  submitting.value = true
  
  try {
    const orderItems = cartItems.value.map(item => ({
      productId: item.id,
      quantity: item.quantity,
      unitPrice: item.price
    }))

    await createOrder({
      customerName: form.customerName,
      customerPhone: form.customerPhone,
      pickupPoint: form.pickupPoint,
      pickupDate: form.pickupDate,
      pickupTime: form.pickupTime,
      notes: form.notes,
      orderItems
    })

    clearCart()
    await navigateTo('/?success=true')
  } catch (error) {
    console.error('Order submission failed:', error)
    alert('Failed to submit order. Please try again.')
  } finally {
    submitting.value = false
  }
}

useSeoMeta({
  title: 'Checkout - Coffee Shop',
  description: 'Complete your coffee order'
})
</script>

<style scoped>
@media (max-width: 768px) {
  select {
    font-size: 16px;
    background-image: none;
  }
  
  select option {
    padding: 12px 8px;
    font-size: 16px;
  }
}

input:focus,
select:focus,
textarea:focus {
  transform: scale(1.02);
  transition: transform 0.1s ease;
}

@media (hover: none) and (pointer: coarse) {
  input,
  select,
  textarea,
  button {
    min-height: 48px;
  }
}
</style>