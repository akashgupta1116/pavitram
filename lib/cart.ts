import { getProductById } from "@/lib/catalog";
import type { Product } from "@/types/product";

/** Raw cart entry persisted in localStorage. Prices always come from the catalog. */
export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export const MAX_QUANTITY = 99;

/** Resolve cart entries against the catalog, dropping products that no longer exist. */
export function resolveCartLines(entries: CartEntry[]): CartLine[] {
  return entries.flatMap((entry) => {
    const product = getProductById(entry.productId);
    if (!product) return [];
    return [
      {
        product,
        quantity: entry.quantity,
        lineTotal: product.price * entry.quantity,
      },
    ];
  });
}

/** Validate whatever came out of localStorage so a corrupted cart can never crash the UI. */
export function sanitizeEntries(value: unknown): CartEntry[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const entries: CartEntry[] = [];
  for (const raw of value) {
    if (typeof raw !== "object" || raw === null) continue;
    const { productId, quantity } = raw as Record<string, unknown>;
    if (typeof productId !== "string" || typeof quantity !== "number") continue;
    if (!Number.isFinite(quantity) || quantity < 1) continue;
    if (!getProductById(productId) || seen.has(productId)) continue;
    seen.add(productId);
    entries.push({ productId, quantity: Math.min(MAX_QUANTITY, Math.floor(quantity)) });
  }
  return entries;
}

export function getSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}

export function getTotalItems(entries: CartEntry[]): number {
  return entries.reduce((sum, entry) => sum + entry.quantity, 0);
}
