import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const status = query.status as string

    const validStatuses = ['PENDING', 'CONFIRMED', 'READY', 'PICKED_UP', 'CANCELED']
    const where = (status && validStatuses.includes(status)) ? { status } : {}

    const orders = await prisma.order.findMany({
      where,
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
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return {
      success: true,
      data: orders
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch admin orders'
    })
  }
})