const sampleData = {
  products: [
    {
      name: 'Wild Forest Honey',
      description: 'Raw wild forest honey with rich aroma and natural enzymes. Harvested sustainably from high-altitude wild flora.',
      price: 599,
      discount: 10,
      category: 'Raw Honey',
      subcategory: 'Forest',
      images: [{ url: 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=800&q=80' }],
      stock: 48,
      rating: 4.8,
      specifications: {
        weight: '500g',
        origin: 'Himalayas',
        harvestDate: new Date('2025-04-15'),
        bestBefore: new Date('2026-04-15'),
        purity: '100% pure',
        certification: ['Organic Certified', 'Lab Tested']
      },
      tags: ['raw', 'forest', 'premium'],
      sku: 'HNY-WILD-500',
      isFeatured: true,
      isNew: true,
    },
    {
      name: 'Acacia Honey',
      description: 'Light and smooth acacia honey with floral tones, ideal for tea, desserts and daily wellness.',
      price: 799,
      discount: 15,
      category: 'Honey Specialty',
      subcategory: 'Acacia',
      images: [{ url: 'https://images.unsplash.com/photo-1524594154900-6d6c0e68724a?auto=format&fit=crop&w=800&q=80' }],
      stock: 32,
      rating: 4.9,
      specifications: {
        weight: '500g',
        origin: 'European Acacia',
        harvestDate: new Date('2025-03-10'),
        bestBefore: new Date('2026-03-10'),
        purity: '100% pure',
        certification: ['Organic Certified']
      },
      tags: ['acacia', 'light', 'smooth'],
      sku: 'HNY-ACAC-500',
      isFeatured: true,
      isNew: true,
    },
    {
      name: 'Tulsi Honey',
      description: 'Tulsi-infused honey for immune support and natural wellness with a herbal finish.',
      price: 649,
      discount: 12,
      category: 'Flavored Honey',
      subcategory: 'Tulsi',
      images: [{ url: 'https://images.unsplash.com/photo-1484981184820-2e84ea0f4b5e?auto=format&fit=crop&w=800&q=80' }],
      stock: 40,
      rating: 4.7,
      specifications: {
        weight: '500g',
        origin: 'Indian Tulsi',
        harvestDate: new Date('2025-02-25'),
        bestBefore: new Date('2026-02-25'),
        purity: '100% pure',
        certification: ['Organic Certified', 'Ayurvedic']
      },
      tags: ['tulsi', 'herbal', 'wellness'],
      sku: 'HNY-TULS-500',
      isFeatured: false,
      isNew: false,
    },
    {
      name: 'Multiflora Honey',
      description: 'Rich multiflora honey with balanced sweetness and a complex floral profile.',
      price: 549,
      discount: 8,
      category: 'Raw Honey',
      subcategory: 'Multiflora',
      images: [{ url: 'https://images.unsplash.com/photo-1500306917901-7e6d3c6923f3?auto=format&fit=crop&w=800&q=80' }],
      stock: 56,
      rating: 4.6,
      specifications: {
        weight: '500g',
        origin: 'Wildflowers',
        harvestDate: new Date('2025-01-20'),
        bestBefore: new Date('2026-01-20'),
        purity: '100% pure',
        certification: ['Organic Certified']
      },
      tags: ['multiflora', 'wildflower', 'balanced'],
      sku: 'HNY-MULT-500',
      isFeatured: false,
      isNew: false,
    }
  ]
}

export default sampleData
