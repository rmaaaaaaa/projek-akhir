import Container from "@/components/layout/Container";
import PageTitle from "@/components/layout/PageTitle";
import ProductGrid from "@/components/product/ProductGrid";
import FilterSidebar from "@/components/filter/FilterSidebar";
import { getNewProducts } from "@/lib/data";

export const metadata = {
  title: "New In | LUXE",
  description: "Shop the latest arrivals. Discover new luxury fashion from top designers.",
};

export default function NewInPage() {
  const products = getNewProducts();

  return (
    <Container className="py-6">
      <PageTitle 
        title="New In" 
        subtitle="Discover the latest arrivals from top designers"
        itemCount={products.length}
      />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar />
        </aside>

        {/* Mobile Filter Button */}
        <div className="lg:hidden flex items-center justify-between mb-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-sm font-medium hover:border-black transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
              />
            </svg>
            Filter & Sort
          </button>
          <span className="text-sm text-gray-500">{products.length} items</span>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Sort dropdown - Desktop */}
          <div className="hidden lg:flex items-center justify-end mb-6">
            <label htmlFor="sort" className="text-sm text-gray-600 mr-2">
              Sort by:
            </label>
            <select
              id="sort"
              className="px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
            >
              <option value="newest">Newest</option>
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          <ProductGrid products={products} />

          {/* Load more button */}
          <div className="mt-12 text-center">
            <button className="px-8 py-3 border border-black text-sm font-medium hover:bg-black hover:text-white transition-colors">
              Load More Products
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
}
