// Sample data for database seeding
// Use this to populate initial data for development/testing

export const sampleProducts = [
  {
    name: 'Wild Forest Honey',
    description: 'Pure Himalayan raw honey sourced from wild bee colonies',
    price: 599,
    discount: 5,
    category: 'Raw Honey',
    stock: 50,
    rating: 4.8,
    images: [{ url: 'honey-wild.jpg' }],
    specifications: {
      weight: '500g',
      origin: 'Himachal Pradesh',
      harvestDate: new Date('2024-05-15'),
      purity: '100%',
      certification: ['Organic', 'FDA Approved']
    },
    tags: ['raw', 'organic', 'himalayan'],
    seoTitle: 'Wild Forest Honey - Pure Himalayan Raw Honey',
    seoDescription: 'Authentic wild forest honey from Himalayan forests. 100% pure and organic.'
  },
  {
    name: 'Acacia Honey',
    description: 'Light and delicate honey with floral notes from Acacia flowers',
    price: 799,
    discount: 0,
    category: 'Raw Honey',
    stock: 35,
    rating: 4.9,
    images: [{ url: 'honey-acacia.jpg' }],
    specifications: {
      weight: '500g',
      origin: 'Uttarakhand',
      harvestDate: new Date('2024-04-10'),
      purity: '100%',
      certification: ['Organic', 'ISO Certified']
    },
    tags: ['acacia', 'light', 'organic'],
    isFeatured: true
  },
  {
    name: 'Tulsi Honey',
    description: 'Premium honey infused with tulsi leaves for immunity',
    price: 649,
    discount: 10,
    category: 'Flavored Honey',
    stock: 45,
    rating: 4.7,
    images: [{ url: 'honey-tulsi.jpg' }],
    specifications: {
      weight: '500g',
      origin: 'Himachal Pradesh',
      harvestDate: new Date('2024-03-20'),
      purity: '100%',
      certification: ['Organic', 'Ayurvedic']
    },
    tags: ['tulsi', 'immunity', 'ayurvedic'],
    isFeatured: true
  },
  {
    name: 'Multiflora Honey',
    description: 'Rich blend of honey from multiple flower sources',
    price: 549,
    discount: 15,
    category: 'Raw Honey',
    stock: 60,
    rating: 4.6,
    images: [{ url: 'honey-multiflora.jpg' }],
    specifications: {
      weight: '500g',
      origin: 'Uttarakhand',
      harvestDate: new Date('2024-05-01'),
      purity: '100%',
      certification: ['Organic']
    },
    tags: ['multiflora', 'versatile', 'organic']
  },
  {
    name: 'Comb Honey',
    description: 'Honey still in the honeycomb - pure and unprocessed',
    price: 1299,
    discount: 5,
    category: 'Comb Honey',
    stock: 20,
    rating: 4.9,
    images: [{ url: 'honey-comb.jpg' }],
    specifications: {
      weight: '250g',
      origin: 'Himachal Pradesh',
      harvestDate: new Date('2024-06-01'),
      purity: '100%',
      certification: ['Organic', 'Premium']
    },
    tags: ['comb', 'premium', 'unprocessed'],
    isFeatured: true
  }
]

export const sampleCoupons = [
  {
    code: 'HONEY20',
    discountType: 'percentage',
    discountValue: 20,
    maxUses: 100,
    minOrderAmount: 500,
    validFrom: new Date(),
    validTill: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    isActive: true
  },
  {
    code: 'WELCOME100',
    discountType: 'fixed',
    discountValue: 100,
    maxUses: 50,
    minOrderAmount: 500,
    maxDiscountAmount: 500,
    validFrom: new Date(),
    validTill: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    isActive: true
  },
  {
    code: 'ORGANIC15',
    discountType: 'percentage',
    discountValue: 15,
    maxUses: null,
    minOrderAmount: 1000,
    applicableCategories: ['Raw Honey', 'Organic Certified'],
    validFrom: new Date(),
    validTill: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    isActive: true
  }
]

export const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@honey.com',
    phone: '+91 9876543210',
    password: 'hashedpassword', // Will be hashed in actual implementation
    role: 'admin',
    isEmailVerified: true
  },
  {
    name: 'Test User',
    email: 'user@honey.com',
    phone: '+91 9876543211',
    password: 'hashedpassword',
    role: 'user',
    isEmailVerified: true,
    addresses: [{
      street: '123 Main Street',
      city: 'Delhi',
      state: 'Delhi',
      zipCode: '110001',
      country: 'India',
      isDefault: true
    }]
  }
]

// Database seeding function example
// Use this in server/utils/seed.js

export const seedDatabase = async (db) => {
  try {
    // Clear existing data
    await db.collection('products').deleteMany({})
    await db.collection('coupons').deleteMany({})
    await db.collection('users').deleteMany({})

    // Insert sample data
    await db.collection('products').insertMany(sampleProducts)
    await db.collection('coupons').insertMany(sampleCoupons)
    // Users would be hashed before insertion

    console.log('✅ Database seeded successfully')
  } catch (error) {
    console.error('❌ Error seeding database:', error)
  }
}

// Run seed: 
// node -e "import('./seed.js').then(m => m.seedDatabase())"
