"use client";

import { Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { getCategory, isCategorySlug } from "@/data/categories";
import { filterAndSortProducts, priceRanges, sortOptions } from "@/lib/catalog";
import type {
  CategorySlug,
  PriceRangeId,
  Product,
  SortOption,
} from "@/types/product";
import { ProductFilters } from "./ProductFilters";
import { ProductGrid } from "./ProductGrid";

const SEARCH_DEBOUNCE_MS = 250;

function parseCategory(value: string | null): CategorySlug | null {
  return value && isCategorySlug(value) ? value : null;
}
function parsePriceRange(value: string | null): PriceRangeId | null {
  return priceRanges.find((range) => range.id === value)?.id ?? null;
}
function parseSort(value: string | null): SortOption {
  return sortOptions.find((option) => option.value === value)?.value ?? "featured";
}

/**
 * The shop's filter state lives in the URL (?q, ?category, ?price, ?sort) so
 * filtered views can be bookmarked, shared and linked from the homepage.
 */
export function ShopCatalog({ products }: { products: Product[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = parseCategory(searchParams.get("category"));
  const priceRange = parsePriceRange(searchParams.get("price"));
  const sort = parseSort(searchParams.get("sort"));
  const urlQuery = searchParams.get("q") ?? "";

  // The text box is local state so typing feels instant; the URL is updated
  // after a short pause. An external change to ?q (header search, "clear") is
  // adopted unless it is our own debounced write coming back around.
  const [query, setQuery] = useState(urlQuery);
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);
  const [writtenQuery, setWrittenQuery] = useState(urlQuery);
  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    if (urlQuery !== writtenQuery) {
      setQuery(urlQuery);
      setWrittenQuery(urlQuery);
    }
  }

  const [filtersOpen, setFiltersOpen] = useState(false);
  const debounce = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(debounce.current), []);

  const updateParams = (patch: Record<string, string | null>) => {
    // Read the live URL so quick successive changes never overwrite each other.
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const queryString = next.toString();
    // The native History API is integrated with useSearchParams and updates
    // synchronously, so controls reflect a change immediately.
    window.history.replaceState(
      null,
      "",
      queryString ? `${pathname}?${queryString}` : pathname,
    );
  };

  const onQueryChange = (value: string) => {
    setQuery(value);
    clearTimeout(debounce.current);
    debounce.current = setTimeout(() => {
      const trimmed = value.trim();
      setWrittenQuery(trimmed);
      updateParams({ q: trimmed || null });
    }, SEARCH_DEBOUNCE_MS);
  };

  const clearFilters = () => {
    clearTimeout(debounce.current);
    setQuery("");
    setWrittenQuery("");
    // Sort order is a preference, not a filter, so it is kept.
    updateParams({ q: null, category: null, price: null });
  };

  const results = useMemo(
    () => filterAndSortProducts(products, { query, category, priceRange, sort }),
    [products, query, category, priceRange, sort],
  );

  const activeCategory = category ? getCategory(category) : undefined;
  const activePriceRange = priceRanges.find((range) => range.id === priceRange);
  const activeFilterCount = Number(Boolean(category)) + Number(Boolean(priceRange));
  const hasAnyFilter = activeFilterCount > 0 || query.trim() !== "";

  const filters = (idPrefix: string) => (
    <ProductFilters
      idPrefix={idPrefix}
      category={category}
      priceRange={priceRange}
      onCategoryChange={(value) => updateParams({ category: value })}
      onPriceRangeChange={(value) => updateParams({ price: value })}
    />
  );

  return (
    <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-12">
      {/* Desktop sidebar */}
      <aside aria-label="Product filters" className="hidden lg:block">
        <div className="sticky top-28">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl">Filters</h2>
            {hasAnyFilter && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm text-muted underline underline-offset-4 hover:text-earth"
              >
                Clear all
              </button>
            )}
          </div>
          {filters("sidebar")}
        </div>
      </aside>

      <div className="min-w-0">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="relative flex-1"
          >
            <label htmlFor="shop-search" className="sr-only">
              Search products by name
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-sage-deep"
            />
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search products"
              autoComplete="off"
              className="h-12 w-full rounded-md border border-sand bg-white pl-12 pr-4 text-base placeholder:text-muted/70 focus:border-earth"
            />
          </form>

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => setFiltersOpen(true)}
              aria-haspopup="dialog"
              className="flex-1 lg:hidden sm:flex-none"
            >
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-sage-deep text-xs text-cream">
                  {activeFilterCount}
                </span>
              )}
            </Button>

            <div className="flex flex-1 items-center gap-2 sm:flex-none">
              <label htmlFor="shop-sort" className="sr-only sm:not-sr-only sm:text-sm sm:text-muted">
                Sort by
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) =>
                  updateParams({ sort: event.target.value === "featured" ? null : event.target.value })
                }
                className="h-11 w-full rounded-md border border-sand bg-white px-3 text-sm focus:border-earth sm:w-auto"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Count and active filters */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p aria-live="polite" className="text-sm text-muted">
            {results.length === 1 ? "1 product" : `${results.length} products`}
            {results.length !== products.length && ` of ${products.length}`}
          </p>
          {activeCategory && (
            <FilterChip label={activeCategory.name} onRemove={() => updateParams({ category: null })} />
          )}
          {activePriceRange && (
            <FilterChip label={activePriceRange.label} onRemove={() => updateParams({ price: null })} />
          )}
          {query.trim() && (
            <FilterChip
              label={`“${query.trim()}”`}
              onRemove={() => {
                clearTimeout(debounce.current);
                setQuery("");
                setWrittenQuery("");
                updateParams({ q: null });
              }}
            />
          )}
          {hasAnyFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm text-earth underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Results */}
        <div className="mt-8">
          {results.length > 0 ? (
            <>
              <h2 className="sr-only">Products</h2>
              <ProductGrid products={results} columns={3} priorityCount={3} />
            </>
          ) : (
            <div className="flex flex-col items-center rounded-md border border-dashed border-sand bg-ivory/50 px-6 py-20 text-center">
              <span className="inline-flex size-16 items-center justify-center rounded-full bg-ivory text-sage-deep">
                <SearchX aria-hidden="true" className="size-7" />
              </span>
              <h2 className="mt-6 text-3xl">No products found</h2>
              <p className="mt-2 max-w-md text-muted">
                {query.trim()
                  ? `We couldn’t find anything matching “${query.trim()}”${activeFilterCount > 0 ? " with these filters" : ""}. Try a different word or clear your filters.`
                  : "Nothing matches these filters. Try removing one to see more of the collection."}
              </p>
              <Button onClick={clearFilters} className="mt-8">
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filters"
        side="left"
      >
        <div className="flex-1 overflow-y-auto px-6 py-6">{filters("drawer")}</div>
        <div className="flex gap-3 border-t border-sand/70 p-5">
          {hasAnyFilter && (
            <Button variant="secondary" onClick={clearFilters} className="flex-1">
              Clear all
            </Button>
          )}
          <Button onClick={() => setFiltersOpen(false)} className="flex-[2]">
            Show {results.length} {results.length === 1 ? "product" : "products"}
          </Button>
        </div>
      </Drawer>
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-sand bg-ivory py-1 pl-3 pr-1 text-sm text-charcoal">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
        className="inline-flex size-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-sand/60 hover:text-earth"
      >
        <X aria-hidden="true" className="size-3.5" />
      </button>
    </span>
  );
}
