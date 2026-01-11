"use client";

import FilterSection from "./FilterSection";
import FilterCheckbox from "./FilterCheckbox";

const categories = [
  { id: "clothing", label: "Clothing", count: 1250 },
  { id: "shoes", label: "Shoes", count: 890 },
  { id: "bags", label: "Bags", count: 456 },
];

const designers = [
  { id: "gucci", label: "Gucci", count: 156 },
  { id: "prada", label: "Prada", count: 134 },
  { id: "balenciaga", label: "Balenciaga", count: 98 },
  { id: "versace", label: "Versace", count: 87 },
  { id: "fendi", label: "Fendi", count: 76 },
  { id: "dior", label: "Dior", count: 65 },
  { id: "louis-vuitton", label: "Louis Vuitton", count: 54 },
  { id: "burberry", label: "Burberry", count: 43 },
];

const sizes = [
  { id: "xs", label: "XS", count: 234 },
  { id: "s", label: "S", count: 456 },
  { id: "m", label: "M", count: 567 },
  { id: "l", label: "L", count: 432 },
  { id: "xl", label: "XL", count: 321 },
  { id: "xxl", label: "XXL", count: 123 },
];

const colors = [
  { id: "black", label: "Black", count: 890 },
  { id: "white", label: "White", count: 678 },
  { id: "blue", label: "Blue", count: 456 },
  { id: "red", label: "Red", count: 345 },
  { id: "green", label: "Green", count: 234 },
  { id: "brown", label: "Brown", count: 198 },
  { id: "grey", label: "Grey", count: 167 },
  { id: "pink", label: "Pink", count: 145 },
];

const priceRanges = [
  { id: "under-500k", label: "Under Rp 500.000", count: 234 },
  { id: "500k-1m", label: "Rp 500.000 - Rp 1.000.000", count: 456 },
  { id: "1m-2m", label: "Rp 1.000.000 - Rp 2.000.000", count: 345 },
  { id: "2m-5m", label: "Rp 2.000.000 - Rp 5.000.000", count: 234 },
  { id: "over-5m", label: "Over Rp 5.000.000", count: 123 },
];

const discounts = [
  { id: "10-off", label: "10% off or more", count: 890 },
  { id: "20-off", label: "20% off or more", count: 678 },
  { id: "30-off", label: "30% off or more", count: 456 },
  { id: "40-off", label: "40% off or more", count: 234 },
  { id: "50-off", label: "50% off or more", count: 123 },
];

export default function FilterSidebar() {
  return (
    <aside className="sticky top-24">
      <div className="pb-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">Filters</h2>
      </div>

      <FilterSection title="Category">
        <div className="space-y-1">
          {categories.map((category) => (
            <FilterCheckbox
              key={category.id}
              id={category.id}
              label={category.label}
              count={category.count}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Designer">
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {designers.map((designer) => (
            <FilterCheckbox
              key={designer.id}
              id={designer.id}
              label={designer.label}
              count={designer.count}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size.id}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:border-black transition-colors"
            >
              {size.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Color">
        <div className="space-y-1">
          {colors.map((color) => (
            <FilterCheckbox
              key={color.id}
              id={color.id}
              label={color.label}
              count={color.count}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <div className="space-y-1">
          {priceRanges.map((range) => (
            <FilterCheckbox
              key={range.id}
              id={range.id}
              label={range.label}
              count={range.count}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Discount">
        <div className="space-y-1">
          {discounts.map((discount) => (
            <FilterCheckbox
              key={discount.id}
              id={discount.id}
              label={discount.label}
              count={discount.count}
            />
          ))}
        </div>
      </FilterSection>
    </aside>
  );
}
