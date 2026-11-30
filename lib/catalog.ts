import { products } from "@/data/products";
import type {
  CategorySlug,
  PriceRange,
  PriceRangeId,
  Product,
  SortOption,
} from "@/types/product";

export const priceRanges: PriceRange[] = [
  { id: "under-500", label: "Under ₹500", min: 0, max: 500 },
  { id: "500-1000", label: "₹500 – ₹999", min: 500, max: 1000 },
  { id: "1000-1500", label: "₹1,000 – ₹1,499", min: 1000, max: 1500 },
  { id: "above-1500", label: "₹1,500 & above", min: 1500, max: Infinity },
];

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getFeaturedProducts(limit = 8): Product[] {
  return products.filter((product) => product.featured).slice(0, limit);
}

/** Same-category products first, then other products to fill the list. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const others = products.filter((candidate) => candidate.id !== product.id);
  const sameCategory = others.filter(
    (candidate) => candidate.category === product.category,
  );
  const rest = others.filter(
    (candidate) => candidate.category !== product.category,
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

export interface CatalogFilters {
  query: string;
  category: CategorySlug | null;
  priceRange: PriceRangeId | null;
  sort: SortOption;
}

export function filterAndSortProducts(
  list: Product[],
  { query, category, priceRange, sort }: CatalogFilters,
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();
  const range = priceRanges.find((candidate) => candidate.id === priceRange);

  const filtered = list.filter((product) => {
    if (category && product.category !== category) return false;
    if (range && (product.price < range.min || product.price >= range.max)) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [product.name, ...product.tags].join(" ").toLowerCase();
      return normalizedQuery
        .split(/\s+/)
        .every((term) => haystack.includes(term));
    }
    return true;
  });

  // "featured" keeps catalog order, with featured products first.
  const sorted = [...filtered];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "featured":
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }
  return sorted;
}
