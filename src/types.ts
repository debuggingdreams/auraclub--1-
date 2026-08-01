export type ProductCategory = 'clothing' | 'sneakers' | 'perfume' | 'accessories';
export type GenderCategory = 'men' | 'women' | 'unisex';

export interface ProductImages {
  front: string;
  back: string;
  side?: string;
  lifestyle: string;
  detail: string;
  fabric: string;
  campaign?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory: string;
  gender: GenderCategory;
  price: number;
  originalPrice?: number;
  styleCollections: string[]; // e.g. ['Old Money', 'Quiet Luxury']
  colors: { name: string; hex: string }[];
  sizes: string[];
  description: string;
  material: string;
  care: string;
  fit: string;
  images: ProductImages;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
  inStock: boolean;
  tags: string[];
  notes?: string; // For perfumes: top, middle, base notes
}

export interface StyleCollection {
  id: string;
  name: string;
  tagline: string;
  description: string;
  coverImage: string;
  editorialQuote: string;
  quoteAuthor?: string;
  vibeColor: string;
  season: string;
  outfitCount: number;
  itemCount: number;
}

export interface OutfitPiece {
  type: 'Top' | 'Bottom' | 'Sneakers' | 'Accessories' | 'Bag' | 'Jewelry' | 'Perfume';
  product: Product;
}

export interface Outfit {
  id: string;
  title: string;
  styleCategory: string;
  gender: GenderCategory;
  mood: string;
  coverImage: string;
  editorialNote: string;
  pieces: OutfitPiece[];
  totalPrice: number;
  luxuryVersion?: { title: string; price: number; description: string };
  budgetVersion?: { title: string; price: number; description: string };
  seasonalVersion?: { title: string; price: number; description: string };
}

export interface StyleProfile {
  archetype: string;
  tagline: string;
  description: string;
  colorPalette: { name: string; hex: string }[];
  fashionPreferences: string[];
  luxuryLevel: 'Subtle & Refined' | 'Statement Luxury' | 'Effortless High-Street' | 'Avant-Garde';
  silhouettes: string[];
  materials: string[];
  personalityTraits: string[];
  favoriteCollections: string[];
  recommendedProductIds: string[];
  generatedAt: string;
}

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface JournalArticle {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  quote?: string;
  relatedProducts?: string[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  fitFeedback?: 'Runs True' | 'Slightly Oversized' | 'Snug';
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'Processing' | 'Confirmed' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  timeline: { title: string; date: string; completed: boolean }[];
}
