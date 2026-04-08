import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.gamificationState.deleteMany({})
  await prisma.messageLog.deleteMany({})
  await prisma.cart.deleteMany({})
  await prisma.user.deleteMany({})
  await prisma.product.deleteMany({})

  const user = await prisma.user.create({
    data: {
      name: 'Alex Hunter',
      phone: '+1234567890',
      email: 'alex.hunter@example.com',
      preferences: {
        favoriteCategories: ['Electronics', 'Accessories']
      },
      gamification: {
        create: {
          points: 150,
          activeQuest: 'Complete your first purchase'
        }
      }
    },
  })

  const productsData = [
    // Electronics
    { name: 'Quantum Noise-Canceling Headphones', description: 'Block out the world with pure sound and 40 hour battery life.', price: 249.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e' },
    { name: 'Proxima Smartwatch 5', description: 'Advanced fitness tracking with 48h battery life.', price: 299.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a' },
    { name: 'UltraWide 4K Curved Monitor', description: 'Immersive 34-inch display.', price: 699.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc' },
    { name: 'Mechanical Keyboard Pro v2', description: 'Tactile mechanical switches.', price: 139.50, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212' },
    { name: 'High-Fidelity Studio Mic', description: 'Crystal clear audio for podcasters and streamers.', price: 119.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc' },
    { name: 'Wireless Ergonomic Mouse', description: 'Reduces wrist strain over long sessions.', price: 79.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91b4ca3bf' },
    { name: '10,000mAh Power Bank', description: 'Fast charging dual-USB battery pack.', price: 39.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5' },
    { name: 'Smart Home Hub Display', description: 'Control your smart devices with your voice.', price: 129.50, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126' },

    // Apparel & Fashion
    { name: 'Neon Cyber Sneakers', description: 'High-tech glowing sneakers for the retro lover.', price: 129.99, category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff' },
    { name: 'Classic Denim Jacket', description: 'Timeless vintage wash denim.', price: 89.99, category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0' },
    { name: 'Thermal Winter Parka', description: 'Stay warm in sub-zero temperatures.', price: 195.00, category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5' },
    { name: 'Comfort Fit Joggers', description: 'Premium cotton blend for everyday wear.', price: 45.00, category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7' },
    { name: 'Graphite Running Shoes', description: 'Lightweight foam for marathon distance.', price: 110.00, category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5' },
    { name: 'Polarized Aviator Sunglasses', description: 'UV400 protection with classic framing.', price: 55.00, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083' },
    { name: 'Nomad Leather Backpack', description: 'Waterproof premium leather backpack.', price: 180.00, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62' },
    { name: 'Minimalist Leather Watch', description: 'Elegant analog timepiece.', price: 95.00, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d' },

    // Home & Furniture
    { name: 'ErgoChair Professional', description: 'Designed for extreme comfort and back support.', price: 450.00, category: 'Furniture', imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267' },
    { name: 'Minimalist Desk Lamp', description: 'Warm-to-cool LED adjustments.', price: 65.00, category: 'Furniture', imageUrl: 'https://images.unsplash.com/photo-1517705600612-d9db2f518e22' },
    { name: 'Mid-Century Coffee Table', description: 'Solid oak with a sleek profile.', price: 210.00, category: 'Furniture', imageUrl: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc' },
    { name: 'Ceramic Pour-Over Coffee Set', description: 'Handcrafted ceramic dripping kit.', price: 45.99, category: 'Home & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1495474472200-c8e1ba4ebfdd' },
    { name: 'Cast Iron Skillet (12-inch)', description: 'Pre-seasoned and ready for searing.', price: 35.00, category: 'Home & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1585934524497-6a1ea03fae68' },
    { name: 'Smart Aroma Diffuser', description: 'Essential oils with WiFi scheduling.', price: 59.99, category: 'Home & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1608528577891-eb6bf2b5eab6' },
    { name: 'Plush Throw Blanket', description: 'Super soft faux fur for cozy nights.', price: 49.00, category: 'Home & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1580828369019-22204c357ee8' },
    { name: 'Bonsai Tree Setup', description: 'Bring zen to your indoor office.', price: 85.00, category: 'Home & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1599598425947-33001c3e0c03' },

    // Books & Media
    { name: 'The Art of Computer Programming', description: 'Classic computer science literature.', price: 145.00, category: 'Books', imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f' },
    { name: 'Modern Web Design Principles', description: 'A textbook on UX and UI engineering.', price: 42.99, category: 'Books', imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794' },
    { name: 'Sci-Fi Anthology Collection', description: 'The best short stories from award-winning authors.', price: 28.50, category: 'Books', imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353' },
    { name: 'Vinyl Record Player', description: 'Vintage aesthetics with modern Bluetooth connectivity.', price: 159.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17' },
    { name: 'Classic Jazz Vinyl Album', description: 'Remastered audio of 1950s classics.', price: 25.00, category: 'Books', imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819' },
    { name: 'Acoustic Guitar Starter Kit', description: 'Includes tuner, picks, and gig bag.', price: 199.99, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1510915361894-faa8b2bcf1b1' }
  ]

  const createdProducts = []
  for (const p of productsData) {
     const prod = await prisma.product.create({ data: p })
     createdProducts.push(prod)
  }

  await prisma.cart.create({
    data: {
      customerId: user.id,
      status: 'ACTIVE',
      items: [
        { productId: createdProducts[0].id, quantity: 1 }
      ]
    }
  })

  console.log('Database populated with 30 products successfully.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
