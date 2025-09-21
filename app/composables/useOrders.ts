interface Order {
  id: number
  status: 'PENDING' | 'CONFIRMED' | 'READY' | 'PICKED_UP' | 'CANCELED'
  customerName: string
  customerPhone: string
  pickupPoint: string
  pickupDate: string
  pickupTime: string
  totalAmount: number
  vatAmount: number
  isNightPickup: boolean
  notes?: string
  createdAt: string
  orderItems: Array<{
    id: number
    quantity: number
    unitPrice: number
    product: {
      name: string
      image: string
    }
  }>
}

interface CreateOrderData {
  customerName: string
  customerPhone: string
  pickupPoint: string
  pickupDate: string
  pickupTime: string
  notes?: string
  orderItems: Array<{
    productId: number
    quantity: number
    unitPrice: number
  }>
}

export const useOrders = () => {
  const orders = useState<Order[]>('orders.list', () => [])

  const createOrder = async (orderData: CreateOrderData): Promise<Order> => {
    const { data } = await $fetch<{ data: Order }>('/api/orders', {
      method: 'POST',
      body: orderData
    })
    
    orders.value.unshift(data)
    return data
  }

  const fetchOrders = async () => {
    try {
      const { data } = await $fetch<{ data: Order[] }>('/api/orders')
      orders.value = data
    } catch (error) {
      console.error('Failed to fetch orders:', error)
    }
  }

  const fetchAdminOrders = async () => {
    try {
      const { data } = await $fetch<{ data: Order[] }>('/api/admin/orders')
      orders.value = data
    } catch (error) {
      console.error('Failed to fetch admin orders:', error)
    }
  }

  const updateOrderStatus = async (orderId: number, status: Order['status']) => {
    try {
      const { data } = await $fetch<{ data: Order }>(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        body: { status }
      })

      const index = orders.value.findIndex(order => order.id === orderId)
      if (index > -1) {
        orders.value[index] = data
      }

      return data
    } catch (error) {
      console.error('Failed to update order status:', error)
      throw error
    }
  }

  const getOrdersByStatus = (status?: Order['status']) => {
    if (!status) return orders.value
    return orders.value.filter(order => order.status === status)
  }

  const formatOrderDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('he-IL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  const getStatusDisplay = (status: string) => {
    const statusMap = {
      PENDING: 'Pending',
      CONFIRMED: 'Confirmed',
      READY: 'Ready',
      PICKED_UP: 'Picked Up',
      CANCELED: 'Canceled'
    }
    return statusMap[status as keyof typeof statusMap] || status
  }

  return {
    orders: readonly(orders),
    createOrder,
    fetchOrders,
    fetchAdminOrders,
    updateOrderStatus,
    getOrdersByStatus,
    formatOrderDate,
    getStatusDisplay
  }
}