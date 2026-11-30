"use client";

import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { filterAndSortProducts, getAllProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";

const MAX_SUGGESTIONS = 5;

export function SearchButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    return filterAndSortProducts(getAllProducts(), {
      query,
      category: null,
      priceRange: null,
      sort: "featured",
    });
  }, [query]);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    close();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search products"
        aria-haspopup="dialog"
        className="inline-flex size-11 items-center justify-center rounded-md text-earth transition-colors hover:bg-ivory"
      >
        <Search aria-hidden="true" className="size-5" />
      </button>

      <Drawer open={open} onClose={close} title="Search products" side="top" hideHeader>
        <div className="mx-auto w-full max-w-2xl px-5 pb-8 pt-5 sm:px-8">
          <form onSubmit={onSubmit} role="search" className="flex items-center gap-2">
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-sage-deep"
              />
              <input
                id="site-search"
                type="search"
                autoFocus
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search kits, incense, diyas…"
                className="h-12 w-full rounded-md border border-sand bg-white pl-12 pr-4 text-base outline-offset-0 placeholder:text-muted/70 focus:border-earth"
              />
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close search"
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-md text-earth transition-colors hover:bg-ivory"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </form>

          <div aria-live="polite" className="mt-4">
            {query.trim() && suggestions.length === 0 && (
              <p className="py-6 text-center text-muted">
                No products match “{query.trim()}”. Try a different word.
              </p>
            )}
            {suggestions.length > 0 && (
              <>
                <ul className="divide-y divide-sand/60">
                  {suggestions.slice(0, MAX_SUGGESTIONS).map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={close}
                        className="flex items-center gap-4 py-3 transition-colors hover:bg-ivory/70"
                      >
                        <span className="relative size-14 shrink-0 overflow-hidden rounded bg-ivory">
                          <Image
                            src={product.images[0].src}
                            alt=""
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-charcoal">
                            {product.name}
                          </span>
                          <span className="block text-sm text-muted">
                            {formatPrice(product.price)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={onSubmit}
                  className="mt-3 text-sm font-medium text-earth underline underline-offset-4"
                >
                  View all {suggestions.length} result
                  {suggestions.length === 1 ? "" : "s"}
                </button>
              </>
            )}
          </div>
        </div>
      </Drawer>
    </>
  );
}
