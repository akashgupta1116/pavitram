import { categories } from "@/data/categories";
import { priceRanges } from "@/lib/catalog";
import type { CategorySlug, PriceRangeId } from "@/types/product";

interface ProductFiltersProps {
  /** Unique prefix so the sidebar and the mobile drawer don't share input ids. */
  idPrefix: string;
  category: CategorySlug | null;
  priceRange: PriceRangeId | null;
  onCategoryChange: (category: CategorySlug | null) => void;
  onPriceRangeChange: (range: PriceRangeId | null) => void;
}

function RadioOption({
  id,
  name,
  label,
  checked,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      htmlFor={id}
      className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem] text-charcoal/90 transition-colors hover:text-earth"
    >
      <input
        id={id}
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="size-4 shrink-0 accent-earth"
      />
      {label}
    </label>
  );
}

export function ProductFilters({
  idPrefix,
  category,
  priceRange,
  onCategoryChange,
  onPriceRangeChange,
}: ProductFiltersProps) {
  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-2 font-serif text-xl text-earth">Category</legend>
        <RadioOption
          id={`${idPrefix}-cat-all`}
          name={`${idPrefix}-category`}
          label="All products"
          checked={category === null}
          onChange={() => onCategoryChange(null)}
        />
        {categories.map((item) => (
          <RadioOption
            key={item.slug}
            id={`${idPrefix}-cat-${item.slug}`}
            name={`${idPrefix}-category`}
            label={item.name}
            checked={category === item.slug}
            onChange={() => onCategoryChange(item.slug)}
          />
        ))}
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-serif text-xl text-earth">Price</legend>
        <RadioOption
          id={`${idPrefix}-price-all`}
          name={`${idPrefix}-price`}
          label="Any price"
          checked={priceRange === null}
          onChange={() => onPriceRangeChange(null)}
        />
        {priceRanges.map((range) => (
          <RadioOption
            key={range.id}
            id={`${idPrefix}-price-${range.id}`}
            name={`${idPrefix}-price`}
            label={range.label}
            checked={priceRange === range.id}
            onChange={() => onPriceRangeChange(range.id)}
          />
        ))}
      </fieldset>
    </div>
  );
}
