import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/products/ShopCatalog";
import { Container } from "@/components/ui/Container";
import { getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop Pooja Kits & Essentials",
  description:
    "Browse PAVITRAM's pooja kits, daily pooja essentials, festive collections and spiritual gifts. Filter by category and price, then order via WhatsApp.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop Pooja Kits & Essentials | PAVITRAM", url: "/shop" },
};

function CatalogSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading products" className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-12">
      <div className="hidden lg:block" />
      <div>
        <div className="h-12 animate-pulse rounded-md bg-ivory" />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6">
          {Array.from({ length: 6 }, (_, index) => (
            <li key={index}>
              <div className="aspect-[4/5] animate-pulse rounded-md bg-ivory" />
              <div className="mt-4 h-4 w-1/3 animate-pulse rounded bg-ivory" />
              <div className="mt-3 h-5 w-3/4 animate-pulse rounded bg-ivory" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <>
      <section aria-labelledby="shop-heading" className="bg-ivory">
        <Container className="py-14 text-center md:py-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-sage-deep">
            The collection
          </p>
          <h1 id="shop-heading" className="text-5xl leading-[1.05] sm:text-6xl">
            Shop
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Pooja kits, daily essentials, festive collections and spiritual gifts, each
            with every item listed.
          </p>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <Suspense fallback={<CatalogSkeleton />}>
          <ShopCatalog products={getAllProducts()} />
        </Suspense>
      </Container>
    </>
  );
}
