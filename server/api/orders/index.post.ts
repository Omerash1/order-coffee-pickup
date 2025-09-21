import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    const {
      customerName,
      customerPhone,
      pickupPoint,
      pickupDate,
      pickupTime,
      notes,
      orderItems
    } = body

    const isNightPickup = pickupTime >= '18:00'
    const isEilat = pickupPoint === 'Eilat'
    const VAT_RATE = 0.17

    let subtotal = 0
    for (const item of orderItems) {
      subtotal += item.unitPrice * item.quantity
    }

    let vatAmount = 0
    let totalAmount = subtotal

    // Simple VAT logic: 17% everywhere except Eilat (0%)
    if (isEilat) {
      vatAmount = 0
      totalAmount = subtotal
    } else {
      vatAmount = subtotal * VAT_RATE
      totalAmount = subtotal + vatAmount
    }

    const order = await prisma.order.create({
      data: {
        customerName,
        customerPhone,
        pickupPoint,
        pickupDate: new Date(pickupDate),
        pickupTime,
        totalAmount: Math.round(totalAmount * 100) / 100,
        vatAmount: Math.round(vatAmount * 100) / 100,
        isNightPickup,
        notes,
        status: 'PENDING',
        orderItems: {
          create: orderItems.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice
          }))
        }
      },
      include: {
        orderItems: {
          include: {
            product: {
              select: {
                name: true,
                image: true
              }
            }
          }
        }
      }
    })

    return {
      success: true,
      data: order
    }
  } catch (error) {
    console.error('Order creation error:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create order'
    })
  }
})