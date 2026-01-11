import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import ProductGrid from "@/components/product/ProductGrid";
import { products } from "@/lib/data";

export const metadata = {
  title: "Wishlist | LUXE",
  description: "View your saved items and wishlist.",
};

export default function WishlistPage() {
  // Demo wishlist items (in a real app, this would come from state/context)
  const wishlistItems = products.slice(0, 4);

  return (
    <Container className="py-6">
      <h1 className="text-2xl font-bold mb-2">My Wishlist</h1>
      <p className="text-gray-500 mb-8">{wishlistItems.length} items saved</p>

      {wishlistItems.length > 0 ? (
        <ProductGrid products={wishlistItems} />
      ) : (
        <div className="text-center py-16">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1}
            stroke="currentColor"
            className="w-16 h-16 mx-auto text-gray-300 mb-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
          <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-6">
            Save items you love by clicking the heart icon on any product.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-3 bg-black text-white font-medium hover:bg-gray-800 transition-colors"
          >
            START SHOPPING
          </Link>
        </div>
      )}
    </Container>
  );
}
