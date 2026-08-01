import { Product, ProductCategory, GenderCategory } from '../types';

// Curated high-resolution Unsplash images organized by category for realistic fashion rendering
const IMAGE_SETS = {
  clothing_women: [
    {
      front: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop',
      campaign: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop',
    },
  ],
  clothing_men: [
    {
      front: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
  ],
  sneakers: [
    {
      front: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
  ],
  perfume: [
    {
      front: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
  ],
  accessories: [
    {
      front: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1611591475165-f98d789067f9?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
    {
      front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop',
      back: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1000&auto=format&fit=crop',
      lifestyle: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
      detail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1000&auto=format&fit=crop',
      fabric: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
    },
  ],
};

const BRANDS = [
  'AURACLUB Atelier',
  'AURACLUB Private Blend',
  'Como Silks Paris',
  'Biella Mill Tailoring',
  'Tuscan Leatherworks',
  'AURACLUB Studio',
  'AURACLUB Couture',
  'Marche Footwear',
];

const STYLES = [
  'Old Money',
  'Quiet Luxury',
  'Gothic',
  'Fairycore',
  'Coquette',
  'Streetwear',
  'Minimalist',
  'Y2K',
  'Dark Academia',
  'Light Academia',
  'Boho',
  'Clean Girl',
  'Soft Girl',
  'Mob Wife',
  'Techwear',
  'Japanese Streetwear',
  'Korean Fashion',
  'Luxury Casual',
  'Athleisure',
  'Vintage',
  'Festival',
  'Business Casual',
  'Vacation',
  'Summer',
  'Winter',
];

const COLORS_POOL = [
  { name: 'Oatmeal Cream', hex: '#EAE3D2' },
  { name: 'Camel Warm', hex: '#C19A6B' },
  { name: 'Noir Obsidian', hex: '#111111' },
  { name: 'Champagne Silk', hex: '#F3E5D8' },
  { name: 'Emerald Velvet', hex: '#0B3C2A' },
  { name: 'Slate Gray', hex: '#525B62' },
  { name: 'Rose Quartz', hex: '#F7E7E6' },
  { name: 'Midnight Navy', hex: '#1B263B' },
  { name: 'Espresso Brown', hex: '#3D2314' },
  { name: 'Sage Soft', hex: '#9CAF88' },
  { name: 'Alabaster White', hex: '#FAF9F6' },
  { name: 'Taupe Warm', hex: '#B3A394' },
  { name: '18K Vermeil Gold', hex: '#D4AF37' },
  { name: 'Rhodium Silver', hex: '#C0C0C0' },
];

const FABRICS = [
  '100% Grade-A Mongolian Cashmere',
  '100% Loro Piana Italian Virgin Wool',
  '100% Mulberry Silk Crepe de Chine',
  '100% Organic Normandy Flax Linen',
  '500 GSM Heavyweight Loopback Cotton',
  '3-Layer Cordura Waterproof Ripstop',
  '100% Full-Grain Italian Calfskin Leather',
  '100% Florentine Nappa Lambskin',
  'Japanese 8mm Cellulose Acetate',
  '14.5oz Okayama Raw Selvedge Denim',
];

const CARES = [
  'Specialist Dry Clean Only. Store on wide cedar coat hanger.',
  'Hand Wash Cold with Mild Silk Detergent. Flat Dry in Shade.',
  'Machine Wash Cold Inside Out. Air Dry Only. Do Not Tumble Dry.',
  'Condition with Organic Leather Cream twice yearly.',
  'Wipe with Microfiber Cloth provided and store in hardcase.',
];

const FITS = [
  'Tailored Architectural Cut. Fits true to size. Take your normal size.',
  'Relaxed Oversized Drop-Shoulder Silhouette. Size down for a regular posture.',
  'Fluid Bias Drape. Sculpts smoothly without restriction.',
  'Ergonomic High-Waist Tapered Leg.',
  'Universal Comfort Fit.',
];

// Helper to generate deterministic catalog of ~1,050 products
function generateFullCatalog(): Product[] {
  const products: Product[] = [];

  // 1. Initial Handcrafted Signature Icons (keep base items)
  const baseItems: Product[] = [
    {
      id: 'ac-w-001',
      name: 'Cashmere Double-Breasted Trench Coat',
      brand: 'AURACLUB Atelier',
      category: 'clothing',
      subcategory: 'Coats & Jackets',
      gender: 'women',
      price: 890,
      originalPrice: 1100,
      styleCollections: ['Old Money', 'Quiet Luxury', 'Business Casual', 'Winter', 'Clean Girl'],
      colors: [
        { name: 'Oatmeal Cream', hex: '#EAE3D2' },
        { name: 'Camel Warm', hex: '#C19A6B' },
        { name: 'Noir Charcoal', hex: '#2B2B2B' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Crafted from 100% Mongolian grade-A cashmere. Sculpted soft shoulders, exaggerated storm flap, and a tailored waist tie that exudes quiet authority.',
      material: '100% Grade-A Mongolian Cashmere',
      care: 'Specialist Dry Clean Only',
      fit: 'Relaxed Tailored Fit',
      images: IMAGE_SETS.clothing_women[0],
      rating: 4.9,
      reviewCount: 42,
      isBestseller: true,
      isNew: true,
      inStock: true,
      tags: ['Cashmere', 'Trench', 'Luxury Outerwear', 'Editorial']
    },
    {
      id: 'ac-w-002',
      name: 'Silk Georgette Draped Column Dress',
      brand: 'AURACLUB Couture',
      category: 'clothing',
      subcategory: 'Dresses',
      gender: 'women',
      price: 640,
      originalPrice: 750,
      styleCollections: ['Quiet Luxury', 'Old Money', 'Vacation', 'Mob Wife', 'Minimalist'],
      colors: [
        { name: 'Champagne Silk', hex: '#F3E5D8' },
        { name: 'Obsidian Black', hex: '#111111' },
        { name: 'Emerald Velvet', hex: '#0B3C2A' }
      ],
      sizes: ['FR 34', 'FR 36', 'FR 38', 'FR 40'],
      description: 'A fluid floor-length silhouette with hand-draped fluid silk folds. Designed to flutter weightlessly with every step.',
      material: '100% Mulberry Silk Crepe de Chine',
      care: 'Dry Clean Only',
      fit: 'True to size with bias drape',
      images: IMAGE_SETS.clothing_women[1],
      rating: 5.0,
      reviewCount: 28,
      isBestseller: true,
      inStock: true,
      tags: ['Silk', 'Eveningwear', 'Fluid Silhouette']
    },
    {
      id: 'ac-m-001',
      name: 'Architectural Wool Double-Breasted Overcoat',
      brand: 'AURACLUB Tailored',
      category: 'clothing',
      subcategory: 'Outerwear',
      gender: 'men',
      price: 920,
      originalPrice: 1200,
      styleCollections: ['Old Money', 'Quiet Luxury', 'Dark Academia', 'Winter', 'Business Casual'],
      colors: [
        { name: 'Midnight Navy', hex: '#1B263B' },
        { name: 'Espresso Brown', hex: '#3D2314' },
        { name: 'Deep Charcoal', hex: '#212529' }
      ],
      sizes: ['46R', '48R', '50R', '52R', '54R'],
      description: 'Cut from 800g Italian melton virgin wool. Structured canvas chest piece, Horn buttons, deep internal passport pocket.',
      material: '100% Italian Virgin Melton Wool',
      care: 'Dry Clean Only',
      fit: 'Sharp Tailored Fit',
      images: IMAGE_SETS.clothing_men[0],
      rating: 4.9,
      reviewCount: 51,
      isBestseller: true,
      inStock: true,
      tags: ['Virgin Wool', 'Men Coat', 'Tailoring']
    },
    {
      id: 'ac-snk-001',
      name: 'Vibe Runner Low-Top Leather Sneaker',
      brand: 'AURACLUB Footwear',
      category: 'sneakers',
      subcategory: 'Minimalist Sneakers',
      gender: 'unisex',
      price: 380,
      originalPrice: 420,
      styleCollections: ['Quiet Luxury', 'Scandinavian', 'Clean Girl', 'Luxury Casual', 'Minimalist'],
      colors: [
        { name: 'Off-White Parchment', hex: '#FAF7F2' },
        { name: 'Warm Beige Accent', hex: '#D2B48C' }
      ],
      sizes: ['EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
      description: 'Handcrafted in Marche, Italy with full-grain calfskin leather, Margom rubber cupsole, and waxed cotton laces.',
      material: '100% Full-Grain Italian Calfskin Leather',
      care: 'Leather Conditioner & Soft Cloth Clean',
      fit: 'True to Size',
      images: IMAGE_SETS.sneakers[0],
      rating: 4.9,
      reviewCount: 94,
      isBestseller: true,
      inStock: true,
      tags: ['Italian Leather', 'Luxury Sneaker', 'Handmade']
    },
    {
      id: 'ac-prf-001',
      name: 'AURA 01 — Velvet Suede & Smoked Vanilla Extract (100ml)',
      brand: 'AURACLUB Parfums',
      category: 'perfume',
      subcategory: 'Extrait de Parfum',
      gender: 'unisex',
      price: 260,
      styleCollections: ['Quiet Luxury', 'Old Money', 'Dark Academia', 'Winter', 'Mob Wife'],
      colors: [{ name: 'Smoked Amber Glass', hex: '#B8860B' }],
      sizes: ['100ml Extrait', '50ml Travel'],
      description: 'An intoxicating extrait de parfum opening with cardamom & bergamot, leading to a heart of Tuscan suede and lingering with Madagascar smoked vanilla & cedarwood.',
      material: '30% Oil Concentration Extrait',
      care: 'Keep in a cool dry place away from direct light',
      fit: 'High Projection / 14+ Hour Wear',
      notes: 'Top: Cardamom, Bergamot | Heart: Tuscan Suede | Base: Smoked Vanilla, Cedar',
      images: IMAGE_SETS.perfume[0],
      rating: 5.0,
      reviewCount: 112,
      isBestseller: true,
      inStock: true,
      tags: ['Extrait de Parfum', 'Smoked Vanilla', 'Signature Fragrance']
    },
    {
      id: 'ac-acc-001',
      name: 'Sculptural Gold-Plated Curve Earrings',
      brand: 'AURACLUB Jewelry',
      category: 'accessories',
      subcategory: 'Jewelry',
      gender: 'women',
      price: 190,
      styleCollections: ['Quiet Luxury', 'Old Money', 'Clean Girl', 'Minimalist'],
      colors: [
        { name: '18K Vermeil Gold', hex: '#D4AF37' },
        { name: 'Rhodium Silver', hex: '#C0C0C0' }
      ],
      sizes: ['One Size'],
      description: 'Poured brass electroplated in 18K solid yellow gold. Lightweight hollow construction for all-day effortless elegance.',
      material: '18K Gold Vermeil over Recycled Brass',
      care: 'Wipe with microfiber cloth provided',
      fit: '3.2cm Drop / 6g Per Earring',
      images: IMAGE_SETS.accessories[0],
      rating: 4.9,
      reviewCount: 83,
      isBestseller: true,
      inStock: true,
      tags: ['18K Gold', 'Sculptural Jewelry']
    }
  ];

  products.push(...baseItems);

  // Category counts targeted:
  // Clothing ~520
  // Sneakers ~250
  // Perfumes ~150
  // Accessories ~150

  const clothingTypes = [
    { sub: 'Coats & Jackets', prefix: 'Tailored', names: ['Double-Breasted Wool Coat', 'Oversized Trench Coat', 'Cashmere Wrap Jacket', 'Suede Aviator Bomber', 'Puffer Parka', 'Structured Blazer'] },
    { sub: 'Dresses', prefix: 'Fluid', names: ['Silk Column Evening Dress', 'Draped Slip Dress', 'Ribbed Cashmere Midi Dress', 'Poplin Tiered Shirt Dress', 'Asymmetric Cutout Gown'] },
    { sub: 'Knitwear', prefix: 'Tactile', names: ['Ribbed Turtleneck Sweater', 'Fine Gauge Crewneck', 'Cable Knit Cardigan', 'Off-Shoulder Cashmere Knit', 'Chunky Alpaca Jumper'] },
    { sub: 'Blazers', prefix: 'Architectural', names: ['Boxy Linen Blazer', 'Double-Breasted Tuxedo Jacket', 'Cropped Tweed Blazer', 'Deconstructed Wool Jacket'] },
    { sub: 'Hoodies', prefix: 'Heavyweight', names: ['500GSM Loopback Zip Hoodie', 'Minimal Pullover Fleece', 'Boxy Embroidered Hoodie', 'Raw Edge Terry Sweatshirt'] },
    { sub: 'Shirts & Blouses', prefix: 'Crisp', names: ['Mulberry Silk Button Shirt', 'Poplin Oversized Shirt', 'Linen Band-Collar Shirt', 'Draped Satin Blouse'] },
    { sub: 'Pants', prefix: 'Pleated', names: ['Straight Wide-Leg Trousers', 'Tailored Wool Slacks', 'Modular Tech Cargo Pants', 'High-Waist Chino Trousers'] },
    { sub: 'Denim', prefix: 'Selvedge', names: ['Raw Okayama Jeans', 'Straight Vintage Denim Pants', 'Trucker Denim Jacket', 'Wide-Leg Indigo Jeans'] },
  ];

  const sneakerTypes = [
    'Margom Leather Court Sneaker',
    'Terrace Suede Retro Trainer',
    'High-Top Heritage Basketball Sneaker',
    'Ultra-Cushioned Trail Runner',
    'Chunky Platform Leather Sneaker',
    'Suede Slip-On Loafer Sneaker',
    'Deconstructed Knit Trainer',
    'Vibe Minimalist Low Runner',
  ];

  const perfumeTypes = [
    { name: 'Velvet Suede & Vanilla', notes: 'Top: Bergamot, Cardamom | Heart: Suede | Base: Vanilla, Cedar' },
    { name: 'White Iris & Crisp Linen', notes: 'Top: Fig Leaf | Heart: Florentine Iris | Base: Linen, Musk' },
    { name: 'Smoked Amber & Sandalwood', notes: 'Top: Pink Pepper | Heart: Smoked Amber | Base: Australian Sandalwood' },
    { name: 'Sea Salt & Sicilian Bergamot', notes: 'Top: Bitter Orange | Heart: Neroli | Base: Driftwood, Sea Salt' },
    { name: 'Oud Noir & Black Cherry', notes: 'Top: Dark Cherry | Heart: Rose Damascena | Base: Cambodian Oud' },
    { name: 'Cedarwood & Matcha Extract', notes: 'Top: Green Tea | Heart: Matcha | Base: Virginia Cedarwood, Vetiver' },
  ];

  const accessoryTypes = [
    { sub: 'Bags', names: ['Soft Nappa Crescent Bag', 'Structured Leather Tote', 'Crossbody Saddle Bag', 'Mini Barrel Leather Bag', 'Weekender Duffel Bag'] },
    { sub: 'Jewelry', names: ['18K Vermeil Curve Earrings', 'Heavy Chain Link Necklace', 'Sculptural Band Ring', 'Pearl Drop Pendant'] },
    { sub: 'Eyewear', names: ['Acetate Square Sunglasses', 'Cat-Eye Tinted Shades', 'Oval Titanium Frames', 'Aviator Sun Glasses'] },
    { sub: 'Watches', names: ['Minimalist Automatic Timepiece', 'Chronograph Leather Watch', 'Square Dial Gold Watch'] },
    { sub: 'Accessories', names: ['Woven Leather Belt', 'Cashmere Fringed Scarf', 'Silk Printed Square Scarf', 'Soft Leather Cardholder'] },
  ];

  const genders: GenderCategory[] = ['women', 'men', 'unisex'];

  // Generator Loop: Clothing (~520)
  for (let i = 1; i <= 520; i++) {
    const typeObj = clothingTypes[i % clothingTypes.length];
    const itemName = typeObj.names[i % typeObj.names.length];
    const gender = genders[i % genders.length];
    const brand = BRANDS[i % BRANDS.length];
    const fab = FABRICS[i % FABRICS.length];
    const style1 = STYLES[i % STYLES.length];
    const style2 = STYLES[(i + 7) % STYLES.length];

    const price = 180 + ((i * 37) % 820);
    const originalPrice = i % 3 === 0 ? price + 150 : undefined;
    const imgSet = gender === 'men' ? IMAGE_SETS.clothing_men[i % IMAGE_SETS.clothing_men.length] : IMAGE_SETS.clothing_women[i % IMAGE_SETS.clothing_women.length];

    products.push({
      id: `ac-clth-${i}`,
      name: `${brand.split(' ')[0]} ${typeObj.prefix} ${itemName}`,
      brand,
      category: 'clothing',
      subcategory: typeObj.sub,
      gender,
      price,
      originalPrice,
      styleCollections: [style1, style2, 'Luxury Casual'],
      colors: [COLORS_POOL[i % COLORS_POOL.length], COLORS_POOL[(i + 3) % COLORS_POOL.length]],
      sizes: gender === 'women' ? ['XS', 'S', 'M', 'L'] : ['S', 'M', 'L', 'XL', 'XXL'],
      description: `Engineered with precision tailoring. Featuring ${fab.toLowerCase()} with hand-finished edges, custom engraved hardware, and a fluid silhouette designed for effortless elegance.`,
      material: fab,
      care: CARES[i % CARES.length],
      fit: FITS[i % FITS.length],
      images: imgSet,
      rating: +(4.5 + (i % 5) * 0.1).toFixed(1),
      reviewCount: 15 + (i * 3) % 180,
      isBestseller: i % 7 === 0,
      isNew: i % 5 === 0,
      inStock: true,
      tags: [typeObj.sub, style1, style2, fab.split(' ')[0]],
    });
  }

  // Generator Loop: Sneakers (~250)
  for (let i = 1; i <= 250; i++) {
    const sName = sneakerTypes[i % sneakerTypes.length];
    const gender = genders[i % genders.length];
    const brand = 'AURACLUB Footwear';
    const style1 = STYLES[(i * 2) % STYLES.length];
    const style2 = STYLES[(i + 5) % STYLES.length];
    const price = 260 + ((i * 29) % 340);
    const imgSet = IMAGE_SETS.sneakers[i % IMAGE_SETS.sneakers.length];

    products.push({
      id: `ac-snk-${100 + i}`,
      name: `${sName} ${i}`,
      brand,
      category: 'sneakers',
      subcategory: sName.includes('Trainer') ? 'Retro Trainers' : 'Minimalist Sneakers',
      gender,
      price,
      originalPrice: i % 4 === 0 ? price + 80 : undefined,
      styleCollections: [style1, style2, 'Athleisure', 'Streetwear'],
      colors: [COLORS_POOL[i % COLORS_POOL.length], COLORS_POOL[(i + 4) % COLORS_POOL.length]],
      sizes: ['EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
      description: 'Handcrafted in Italy using supple full-grain leather and suede uppers, Margom rubber outsoles, and antimicrobial molded insoles for all-day comfort.',
      material: '100% Full-Grain Calfskin & Suede Leather',
      care: 'Clean with soft leather balm and brush.',
      fit: 'True to Size. Take your normal EU footwear size.',
      images: imgSet,
      rating: +(4.6 + (i % 4) * 0.1).toFixed(1),
      reviewCount: 20 + (i * 2) % 140,
      isBestseller: i % 6 === 0,
      isNew: i % 4 === 0,
      inStock: true,
      tags: ['Footwear', 'Italian Leather', 'Sneakers', style1],
    });
  }

  // Generator Loop: Perfumes (~150)
  for (let i = 1; i <= 150; i++) {
    const pType = perfumeTypes[i % perfumeTypes.length];
    const gender = genders[i % genders.length];
    const brand = 'AURACLUB Parfums';
    const style1 = STYLES[(i * 3) % STYLES.length];
    const price = 190 + ((i * 19) % 180);
    const imgSet = IMAGE_SETS.perfume[i % IMAGE_SETS.perfume.length];

    products.push({
      id: `ac-prf-${100 + i}`,
      name: `AURA ${i < 10 ? '0' + i : i} — ${pType.name} (100ml)`,
      brand,
      category: 'perfume',
      subcategory: i % 2 === 0 ? 'Extrait de Parfum' : 'Eau de Parfum',
      gender,
      price,
      originalPrice: i % 5 === 0 ? price + 50 : undefined,
      styleCollections: [style1, 'Quiet Luxury', 'Old Money'],
      colors: [COLORS_POOL[i % COLORS_POOL.length]],
      sizes: ['100ml Bottle', '50ml Travel Spray'],
      description: `A masterfully blended luxury fragrance crafted by master perfumers in Grasse. Features high concentration natural oils and lingering, sensual sillage.`,
      material: '25% Pure Oil Extrait',
      care: 'Keep in dark cool place away from sunlight.',
      fit: '12+ Hour Longevity / Medium-High Projection',
      notes: pType.notes,
      images: imgSet,
      rating: +(4.7 + (i % 3) * 0.1).toFixed(1),
      reviewCount: 30 + (i * 4) % 200,
      isBestseller: i % 5 === 0,
      isNew: i % 3 === 0,
      inStock: true,
      tags: ['Perfume', 'Extrait', 'Fragrance', style1],
    });
  }

  // Generator Loop: Accessories (~150)
  for (let i = 1; i <= 150; i++) {
    const aType = accessoryTypes[i % accessoryTypes.length];
    const aName = aType.names[i % aType.names.length];
    const gender = genders[i % genders.length];
    const brand = 'AURACLUB Leathergoods & Jewelry';
    const style1 = STYLES[(i * 4) % STYLES.length];
    const price = 140 + ((i * 23) % 450);
    const imgSet = IMAGE_SETS.accessories[i % IMAGE_SETS.accessories.length];

    products.push({
      id: `ac-acc-${100 + i}`,
      name: `${aName} Ed. ${i}`,
      brand,
      category: 'accessories',
      subcategory: aType.sub,
      gender,
      price,
      originalPrice: i % 4 === 0 ? price + 70 : undefined,
      styleCollections: [style1, 'Quiet Luxury', 'Clean Girl'],
      colors: [COLORS_POOL[i % COLORS_POOL.length], COLORS_POOL[(i + 2) % COLORS_POOL.length]],
      sizes: ['One Size'],
      description: `Artisanal craft meets modern silhouette geometry. Produced in small batches in Florence using recycled metals and certified Italian leather.`,
      material: '18K Gold Vermeil & Full-Grain Italian Leather',
      care: CARES[i % CARES.length],
      fit: FITS[i % FITS.length],
      images: imgSet,
      rating: +(4.6 + (i % 4) * 0.1).toFixed(1),
      reviewCount: 18 + (i * 2) % 110,
      isBestseller: i % 7 === 0,
      isNew: i % 4 === 0,
      inStock: true,
      tags: [aType.sub, 'Accessories', style1],
    });
  }

  return products;
}

export const ALL_PRODUCTS: Product[] = generateFullCatalog();

export const ALL_COLLECTIONS_META = [
  { id: 'old-money', name: 'Old Money', tagline: 'Timeless tailored coats, merino wool, tailored trousers & quiet elegance.', cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop' },
  { id: 'quiet-luxury', name: 'Quiet Luxury', tagline: 'Unbranded perfection. Pure cashmere, silk Georgette, and supple nappa leather.', cover: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop' },
  { id: 'minimalist', name: 'Minimalist', tagline: 'Architectural cuts, monochrome palettes, and deliberate silhouette geometry.', cover: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop' },
  { id: 'streetwear', name: 'Streetwear', tagline: '500GSM loopback cotton hoodies, tactical cargo pants, and statement drop shoulders.', cover: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop' },
  { id: 'scandinavian', name: 'Scandinavian', tagline: 'Functional minimalism, boxy heavy flax linen blazers, and muted earth tones.', cover: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop' },
  { id: 'coquette', name: 'Coquette', tagline: 'Soft pearls, boned corsetry, tiered organza silk skirts, and hyper-romantic details.', cover: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1200&auto=format&fit=crop' },
  { id: 'fairycore', name: 'Fairycore', tagline: 'Ethereal sheer chiffons, botanical raw textures, and soft moss tones.', cover: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop' },
  { id: 'gothic', name: 'Gothic', tagline: 'Deep obsidian wools, heavy silver hardware, and dark dramatic drapes.', cover: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop' },
  { id: 'dark-academia', name: 'Dark Academia', tagline: 'Tailored wool overcoats, vintage leather, and rich smoked vanilla fragrances.', cover: 'https://images.unsplash.com/photo-1516762689617-e1cffffd478d?q=80&w=1200&auto=format&fit=crop' },
  { id: 'light-academia', name: 'Light Academia', tagline: 'Cable knit merinos, cream corduroy, and parchment leather accessories.', cover: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop' },
  { id: 'boho', name: 'Boho', tagline: 'Hand-painted silk chiffon, natural tassels, and free-spirited resortwear.', cover: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=1200&auto=format&fit=crop' },
  { id: 'clean-girl', name: 'Clean Girl', tagline: 'Crisp white iris scents, minimal gold curves, and sleek Italian leather sneakers.', cover: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop' },
  { id: 'soft-girl', name: 'Soft Girl', tagline: 'Pastel knits, delicate rose quartz satin, and effortless soft contours.', cover: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop' },
  { id: 'mob-wife', name: 'Mob Wife', tagline: 'Plush faux sable fur, 18k gold vermeil, and bold dramatic energy.', cover: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop' },
  { id: 'y2k', name: 'Y2K', tagline: 'Thick acetate shades, retro trainers, and playful street contours.', cover: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop' },
  { id: 'techwear', name: 'Techwear', tagline: '3-layer Cordura, fidlock magnetic closures, and weather-proof modular utility.', cover: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop' },
  { id: 'japanese-streetwear', name: 'Japanese Streetwear', tagline: 'Okayama selvedge raw denim, heavy boxy loopbacks, and artisan hardware.', cover: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop' },
  { id: 'korean-fashion', name: 'Korean Fashion', tagline: 'Wide pleated trousers, relaxed drop shoulders, and clean urban proportion.', cover: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1200&auto=format&fit=crop' },
  { id: 'luxury-casual', name: 'Luxury Casual', tagline: 'Elevated everyday staples crafted with zero compromise on raw material quality.', cover: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop' },
  { id: 'athleisure', name: 'Athleisure', tagline: 'Cushioned retro trainers, plush loopback fleece, and fluid motion design.', cover: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop' },
  { id: 'vintage', name: 'Vintage', tagline: 'Heritage selvedge denim, retro terrace gum soles, and timeless patina.', cover: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?q=80&w=1200&auto=format&fit=crop' },
  { id: 'festival', name: 'Festival', tagline: 'Silk chiffon, gold curves, acetate frames, and expressive free motion.', cover: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop' },
  { id: 'business-casual', name: 'Business Casual', tagline: 'Soft cashmere trench coats, tailored linen blazers, and wide pleated pants.', cover: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1200&auto=format&fit=crop' },
  { id: 'vacation', name: 'Vacation', tagline: 'Mulberry silk drape dresses, crescent lambskin bags, and white iris fragrance.', cover: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop' },
  { id: 'summer', name: 'Summer', tagline: 'Normandy flax linen, white iris EDP, and lightweight acetate sunglasses.', cover: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop' },
  { id: 'winter', name: 'Winter', tagline: 'Mongolian grade-A cashmere, Italian melton wool, and velvet suede perfume.', cover: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop' }
];
