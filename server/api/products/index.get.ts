import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        inStock: true
      },
      orderBy: {
        name: 'asc'
      }
    })

    return {
      success: true,
      data: products
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch products'
    })
  }
})