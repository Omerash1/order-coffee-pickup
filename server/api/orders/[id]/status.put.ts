import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const orderId = parseInt(getRouterParam(event, 'id') as string)
    const { status } = await readBody(event)

    const validStatuses = ['PENDING', 'CONFIRMED', 'READY', 'PICKED_UP', 'CANCELED']
    
    if (!validStatuses.includes(status)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid status'
      })
    }

    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status: status as string },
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
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to update order status'
    })
  }
})