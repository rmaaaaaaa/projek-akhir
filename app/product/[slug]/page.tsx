import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import ProductPrice from "@/components/product/ProductPrice";
import ProductGrid from "@/components/product/ProductGrid";
import { getProductBySlug, products } from "@/lib/data";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  
  if (!product) {
    return {
      title: "Product Not Found | LUXE",
    };
  }

  return {
    title: `${product.name} by ${product.brand} | LUXE`,
    description: `Shop ${product.name} by ${product.brand}. ${product.category} available at LUXE.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Get related products (same category or brand)
  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.brand === product.brand)
    )
    .slice(0, 4);

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  return (
    <Container className="py-6">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="text-gray-500 hover:text-black">
              Home
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link
              href={`/${product.gender}`}
              className="text-gray-500 hover:text-black capitalize"
            >
              {product.gender}
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link href="/clothing" className="text-gray-500 hover:text-black">
              {product.category}
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-900">{product.brand}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {product.salePrice && (
              <span className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm font-medium">
                SALE
              </span>
            )}
          </div>
          {/* Thumbnail gallery placeholder */}
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="relative aspect-square bg-gray-100 cursor-pointer hover:opacity-80 transition-opacity"
              >
                <Image
                  src={product.image}
                  alt={`${product.name} view ${i}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:sticky lg:top-48 lg:self-start">
          <div className="space-y-4">
            <div>
              <Link
                href={`/designers/${product.brand.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-semibold uppercase tracking-wide hover:underline"
              >
                {product.brand}
              </Link>
              <h1 className="text-2xl font-bold mt-1">{product.name}</h1>
              {product.category && (
                <p className="text-sm text-gray-500 mt-1">{product.category}</p>
              )}
            </div>

            <ProductPrice
              price={product.price}
              salePrice={product.salePrice}
            />

            {/* Size Selection */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Select Size</span>
                <button className="text-sm text-gray-500 underline hover:text-black">
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className="py-3 border border-gray-300 text-sm font-medium hover:border-black transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Bag */}
            <div className="space-y-3 pt-4">
              <button className="w-full py-4 bg-black text-white font-medium hover:bg-gray-800 transition-colors">
                ADD TO BAG
              </button>
              <button className="w-full py-4 border border-black font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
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
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
                ADD TO WISHLIST
              </button>
            </div>

            {/* Product Details */}
            <div className="pt-6 border-t border-gray-200 space-y-4">
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer py-2">
                  <span className="font-semibold">Product Details</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4 group-open:rotate-180 transition-transform"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </summary>
                <div className="pt-2 pb-4 text-sm text-gray-600 space-y-2">
                  <p>
                    Elevate your wardrobe with this {product.name.toLowerCase()} from {product.brand}.
                    Crafted with premium materials and attention to detail.
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Premium quality materials</li>
                    <li>Designer craftsmanship</li>
                    <li>Made in Italy</li>
                    <li>Dry clean only</li>
                  </ul>
                </div>
              </details>

              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer py-2">
                  <span className="font-semibold">Shipping & Returns</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4 group-open:rotate-180 transition-transform"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </summary>
                <div className="pt-2 pb-4 text-sm text-gray-600 space-y-2">
                  <p>Free shipping on orders over Rp 2.000.000</p>
                  <p>Express delivery available</p>
                  <p>30-day return policy</p>
                  <p>Free returns on all orders</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </Container>
  );
}
