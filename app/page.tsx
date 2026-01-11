import Link from "next/link";
import Image from "next/image";
import Container from "@/components/layout/Container";
import ProductGrid from "@/components/product/ProductGrid";
import { products } from "@/lib/data";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] bg-gray-100">
        <div className="absolute inset-0">
          <Image
            src="/image/WhatsApp Image 2026-01-11 at 11.14.00 PM.jpeg"
            alt="Hero banner"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-2xl px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
              SALE NOW ON
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Up to 70% off on selected luxury items
            </p>
            <Link
              href="/sale"
              className="inline-block px-8 py-4 bg-white text-black font-medium text-sm uppercase tracking-wide hover:bg-gray-100 transition-colors"
            >
              Shop the Sale
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <Container>
          <h2 className="text-2xl font-bold text-center mb-12 uppercase tracking-wide">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "Clothing", image: "/image/WhatsApp Image 2026-01-11 at 11.09.34 PM.jpeg", href: "/clothing" },
              { name: "Shoes", image: "/image/WhatsApp Image 2026-01-11 at 11.11.28 PM.jpeg", href: "/shoes" },
              { name: "Bags", image: "/image/WhatsApp Image 2026-01-11 at 11.22.27 PM.jpeg", href: "/bags" },
            ].map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative aspect-[3/4] overflow-hidden bg-gray-100"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 flex items-end p-6">
                  <h3 className="text-white text-lg font-semibold uppercase tracking-wide">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold uppercase tracking-wide">
              Featured Products
            </h2>
            <Link
              href="/sale"
              className="text-sm font-medium underline hover:no-underline"
            >
              View All
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </Container>
      </section>

      {/* Designer Spotlight */}
      <section className="py-16 bg-white">
        <Container>
          <h2 className="text-2xl font-bold text-center mb-12 uppercase tracking-wide">
            Top Designers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {["Gucci", "Prada", "Balenciaga", "Versace", "Fendi", "Dior"].map(
              (designer) => (
                <Link
                  key={designer}
                  href={`/designers/${designer.toLowerCase()}`}
                  className="py-6 px-4 border border-gray-200 text-center hover:border-black transition-colors"
                >
                  <span className="text-sm font-semibold uppercase tracking-wide">
                    {designer}
                  </span>
                </Link>
              )
            )}
          </div>
        </Container>
      </section>

      {/* Promo Banner */}
      <section className="py-16 bg-black text-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              New Season Arrivals
            </h2>
            <p className="text-gray-400 mb-8">
              Discover the latest collections from the world&apos;s most coveted designers
            </p>
            <Link
              href="/new-in"
              className="inline-block px-8 py-4 border border-white text-sm uppercase tracking-wide hover:bg-white hover:text-black transition-colors"
            >
              Explore New In
            </Link>
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Free Shipping</h3>
              <p className="text-sm text-gray-600">
                On orders over Rp 2.000.000
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Easy Returns</h3>
              <p className="text-sm text-gray-600">
                30-day return policy
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Secure Payment</h3>
              <p className="text-sm text-gray-600">
                100% secure checkout
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
