# PAVITRAM: premium pooja essentials catalog

A frontend-only catalog website for **PAVITRAM**, an Indian pooja kit and spiritual lifestyle brand. Customers browse products, build a cart and place the order through a pre-filled **WhatsApp** message. There is no backend, database, authentication, payment gateway or admin dashboard.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Zustand · Lucide React.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
npm run images     # regenerate the illustrated placeholder artwork
```

## Before launch: replace the placeholders

| What | Where |
| --- | --- |
| WhatsApp number (digits, with country code) | `NEXT_PUBLIC_WHATSAPP_NUMBER` env var, or `config/site.ts` |
| Phone, email, address, hours, Instagram | `config/site.ts` |
| Delivery and shipping copy | `config/site.ts` → `delivery` (also feeds the FAQ and product pages) |
| Returns, payment and ordering answers | `data/content.ts` → `faqGroups` |
| Products, prices, contents | `data/products.ts` (**all sample data**) |
| Testimonials | `data/content.ts` → `sampleTestimonials` (illustrative, labelled as such on the site) |
| Site URL for SEO | `NEXT_PUBLIC_SITE_URL` env var (Vercel's production URL is used automatically if unset) |
| Product, category, hero and brand images | `public/images/**` (see below) |

The default WhatsApp number `919999999999` is a placeholder. Orders will not reach anyone until it is replaced.

### Images

No photography existed, so every image is a locally generated, illustrated placeholder (`scripts/generate-images.mjs`) saved as a normal `.jpg`. To use real photos, overwrite the files keeping the same names:

```
public/images/hero/hero.jpg                    4:5
public/images/categories/<category>.jpg        4:5
public/images/products/<slug>-1.jpg … -3.jpg  4:5 (first image is the card image)
public/images/brand/story.jpg, about-*.jpg
```

To add or rename a product image, edit the `images` array for that product in `data/products.ts`.

## Structure

```
app/                 routes: /, /shop, /products/[slug], /about, /contact, /faq, sitemap, robots, OG image
components/
  layout/            Navbar, NavLinks, MobileMenu, SearchButton, CartButton, Footer, AnnouncementBar
  home/              Hero, CategorySection, FeaturedProducts, BrandStory, WhyChooseUs, HowItWorks, Testimonials, ContactCta
  products/          ProductCard, ProductGrid, ProductGallery, ProductFilters, ShopCatalog, ProductDetails, ProductPurchase, KitContents, ProductInfo, RelatedProducts
  cart/              CartDrawer, CartItem, CartSummary, AddToCartButton, CartHydrator
  ui/                Button, Container, SectionHeading, Accordion, Drawer, QuantitySelector, Logo, InstagramIcon
  seo/               JsonLd
config/site.ts       brand, contact details, WhatsApp number, delivery copy
data/                products.ts, categories.ts, content.ts (FAQ, testimonials, copy)
lib/                 catalog.ts (filter/sort), cart.ts, whatsapp.ts, utils.ts
store/cart-store.ts  Zustand cart, persisted to localStorage
types/product.ts
```

## How things work

- **Cart.** The store keeps only `{ productId, quantity }` and is persisted to `localStorage`. Prices and names are always read from `data/products.ts`, so a price change never leaves stale prices in a returning customer's cart. Adding an existing product increases its quantity. Stored data is validated on load.
- **WhatsApp ordering.** "Order via WhatsApp" in the cart and "Buy via WhatsApp" on a product page build a `https://wa.me/<number>?text=<encoded message>` link in `lib/whatsapp.ts`. The cart is not cleared, and the site never claims an order is saved: it is confirmed in the WhatsApp conversation.
- **Shop filters.** Search, category, price range and sort live in the URL (`/shop?category=pooja-kits&price=under-500&sort=price-asc&q=ganesh`), so filtered views can be shared and linked from the homepage and footer.
- **SEO.** Per-page metadata, Open Graph, canonical URLs, `Product`, `BreadcrumbList`, `FAQPage` and `Organization` JSON-LD, `sitemap.xml`, `robots.txt`, and a generated social card.
- **Accessibility.** Native `<dialog>` drawers (focus trap, Escape to close), accessible accordion with keyboard navigation, skip link, labelled controls, visible focus states, and reduced-motion support.

## Deploying

Push to GitHub and import the repo in Vercel. No configuration is required; set the environment variables above for the real WhatsApp number and domain.
