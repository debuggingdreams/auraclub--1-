import { Outfit } from '../types';
import { ALL_PRODUCTS } from './products';

export const SAMPLE_OUTFITS: Outfit[] = [
  {
    id: 'outfit-001',
    title: 'The Riviera Salon',
    styleCategory: 'Quiet Luxury',
    gender: 'women',
    mood: 'Effortless Mediterranean Evening',
    coverImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop',
    editorialNote: 'A fluid silk drape anchored by structured 18K vermeil gold and soft crescent leather. Perfectly paired with white iris notes.',
    pieces: [
      { type: 'Top', product: ALL_PRODUCTS.find(p => p.id === 'ac-w-002') || ALL_PRODUCTS[1] },
      { type: 'Bottom', product: ALL_PRODUCTS.find(p => p.id === 'ac-w-002') || ALL_PRODUCTS[1] },
      { type: 'Sneakers', product: ALL_PRODUCTS.find(p => p.id === 'ac-snk-001') || ALL_PRODUCTS[5] },
      { type: 'Accessories', product: ALL_PRODUCTS.find(p => p.id === 'ac-acc-003') || ALL_PRODUCTS[9] },
      { type: 'Bag', product: ALL_PRODUCTS.find(p => p.id === 'ac-acc-002') || ALL_PRODUCTS[8] },
      { type: 'Jewelry', product: ALL_PRODUCTS.find(p => p.id === 'ac-acc-001') || ALL_PRODUCTS[7] },
      { type: 'Perfume', product: ALL_PRODUCTS.find(p => p.id === 'ac-prf-002') || ALL_PRODUCTS[6] }
    ],
    totalPrice: 2250,
    luxuryVersion: {
      title: 'Monaco Private Reserve',
      price: 4800,
      description: 'Upgraded to 24K bespoke gold hardware and Italian crocodile embossed frame bag.'
    },
    budgetVersion: {
      title: 'Effortless Resort Edition',
      price: 1450,
      description: 'Streamlined with organic linen-blend drapery and gold-plated silver hoops.'
    },
    seasonalVersion: {
      title: 'Autumn Velvet Silhouette',
      price: 2650,
      description: 'Swaps white iris for AURA 01 Smoked Vanilla with cashmere wrap coat layer.'
    }
  },
  {
    id: 'outfit-002',
    title: 'The Metropolitan Executive',
    styleCategory: 'Old Money',
    gender: 'men',
    mood: 'Architectural Command',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
    editorialNote: 'Sharp Italian melton virgin wool coat over pleated crepe trousers, grounded with handcrafted leather sneakers and smoked vanilla scent.',
    pieces: [
      { type: 'Top', product: ALL_PRODUCTS.find(p => p.id === 'ac-m-001') || ALL_PRODUCTS[3] },
      { type: 'Bottom', product: ALL_PRODUCTS.find(p => p.id === 'ac-m-003') || ALL_PRODUCTS[4] },
      { type: 'Sneakers', product: ALL_PRODUCTS.find(p => p.id === 'ac-snk-001') || ALL_PRODUCTS[5] },
      { type: 'Accessories', product: ALL_PRODUCTS.find(p => p.id === 'ac-acc-003') || ALL_PRODUCTS[9] },
      { type: 'Bag', product: ALL_PRODUCTS.find(p => p.id === 'ac-acc-002') || ALL_PRODUCTS[8] },
      { type: 'Jewelry', product: ALL_PRODUCTS.find(p => p.id === 'ac-acc-001') || ALL_PRODUCTS[7] },
      { type: 'Perfume', product: ALL_PRODUCTS.find(p => p.id === 'ac-prf-001') || ALL_PRODUCTS[5] }
    ],
    totalPrice: 2470,
    luxuryVersion: {
      title: 'Savile Row Atelier Order',
      price: 5200,
      description: 'Features double-faced vicuña wool overcoat and custom bespoke leather boots.'
    },
    budgetVersion: {
      title: 'Urban Tailored Casual',
      price: 1680,
      description: 'Features fine merino wool coat with minimal leather trainers.'
    },
    seasonalVersion: {
      title: 'Summer Linen Suit',
      price: 1950,
      description: 'Features raw Normandy flax blazer and white iris perfume.'
    }
  }
];
