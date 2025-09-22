import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  const products = [
    {
      name: 'House Blend',
      price: 19.99,
      image: '/images/house-blend.jpg',
      description: 'Balanced medium roast with nutty undertones',
    },
    {
      name: 'Colombian Reserve',
      price: 20.50,
      image: '/images/colombian.jpg',
      description: 'Single-origin with bright acidity and caramel notes',
    },
    {
      name: 'Dark Roast',
      price: 19.75,
      image: '/images/dark-roast.jpg',
      description: 'Bold and smoky with low acidity',
    },
    {
      name: 'Ethiopian Sidamo',
      price: 28.00,
      image: '/images/ethiopian.jpg',
      description: 'Wine-like body with floral aroma',
    },
    {
      name: 'Decaf Blend',
      price: 15.25,
      image: '/images/decaf.jpg',
      description: 'Swiss water processed, full-bodied flavor',
    },
    {
      name: 'Cold Brew',
      price: 10.99,
      image: '/images/cold-brew.jpg',
      description: 'Smooth concentrate, perfect for iced coffee',
    },
  ]

  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()

  for (const product of products) {
    await prisma.product.create({
      data: product,
    })
  }

  console.log(`Created ${products.length} products`)
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })