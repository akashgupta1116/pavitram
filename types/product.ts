export type CategorySlug =
  | "pooja-kits"
  | "daily-essentials"
  | "festive-collections"
  | "spiritual-gifting";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: ProductImage;
}

export interface ProductImage {
  src: string;
  alt: string;
}

/** One item that comes inside a kit. */
export interface KitItem {
  name: string;
  quantity: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Selling price in INR. */
  price: number;
  /** Strike-through price in INR, shown only when higher than `price`. */
  originalPrice?: number;
  category: CategorySlug;
  /** The first image is the primary image used on cards. */
  images: ProductImage[];
  /** "What's inside" list. */
  contents: KitItem[];
  features: string[];
  /** The occasion or use this product is best suited for. */
  occasion: string;
  inStock: boolean;
  featured: boolean;
  tags: string[];
}

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export type PriceRangeId =
  | "under-500"
  | "500-1000"
  | "1000-1500"
  | "above-1500";

export interface PriceRange {
  id: PriceRangeId;
  label: string;
  min: number;
  /** Exclusive upper bound. */
  max: number;
}
