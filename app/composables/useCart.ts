interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export const useCart = () => {
  const cartItems = useState<CartItem[]>('cart.items', () => [])

  const addToCart = (product: { id: number; name: string; price: number; image: string }) => {
    const existingItem = cartItems.value.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cartItems.value.push({
        ...product,
        quantity: 1
      })
    }
  }

  const removeFromCart = (productId: number) => {
    const index = cartItems.value.findIndex(item => item.id === productId)
    if (index > -1) {
      cartItems.value.splice(index, 1)
    }
  }

  const updateQuantity = (productId: number, quantity: number) => {
    const item = cartItems.value.find(item => item.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = quantity
      }
    }
  }

  const clearCart = () => {
    cartItems.value = []
  }

  const cartTotal = computed(() => {
    return cartItems.value.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0)
  })

  const cartCount = computed(() => {
    return cartItems.value.reduce((count, item) => count + item.quantity, 0)
  })

  const calculateVAT = (pickupPoint: string) => {
    const VAT_RATE = 0.17
    if (pickupPoint === 'Eilat') {
      return 0
    }
    return cartTotal.value * VAT_RATE
  }

  const calculateTotal = (pickupPoint: string) => {
    const subtotal = cartTotal.value
    const vat = calculateVAT(pickupPoint)
    return subtotal + vat
  }

  return {
    cartItems: readonly(cartItems),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
    calculateVAT,
    calculateTotal
  }
}