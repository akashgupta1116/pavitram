import { siteConfig } from "@/config/site";
import { getSubtotal, type CartLine } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

/** Build a wa.me link with a pre-filled, URL-encoded message. */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Formatted order message for a list of cart lines. */
export function buildOrderMessage(lines: CartLine[]): string {
  const items = lines
    .map(
      ({ product, quantity, lineTotal }) =>
        `${product.name} x ${quantity} - ${formatPrice(lineTotal)}`,
    )
    .join("\n");

  return [
    "Hello Pavitram!",
    "",
    "I would like to place an order:",
    "",
    items,
    "",
    `Total: ${formatPrice(getSubtotal(lines))}`,
    "",
    "Please share the next steps for placing my order.",
  ].join("\n");
}

export function buildCartOrderUrl(lines: CartLine[]): string {
  return buildWhatsAppUrl(buildOrderMessage(lines));
}

/** "Buy now" link for a single product, bypassing the cart. */
export function buildProductOrderUrl(product: Product, quantity: number): string {
  return buildCartOrderUrl([
    { product, quantity, lineTotal: product.price * quantity },
  ]);
}

/** Availability enquiry for a product that is currently out of stock. */
export function buildProductEnquiryUrl(product: Product): string {
  return buildWhatsAppUrl(
    [
      "Hello Pavitram!",
      "",
      `I am interested in the ${product.name}. Could you please tell me when it will be available?`,
    ].join("\n"),
  );
}

export const generalEnquiryUrl = buildWhatsAppUrl(
  "Hello Pavitram! I have a question about your products.",
);
