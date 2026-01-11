import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { products } from "@/lib/data";

export const metadata = {
  title: "Shopping Bag | LUXE",
  description: "View your shopping bag and proceed to checkout.",
};

export default function CartPage() {
  // Demo cart items (in a real app, this would come from state/context)
  const cartItems = products.slice(0, 2).map((product, index) => ({
    ...product,
    quantity: index + 1,
    size: index === 0 ? "M" : "L",
  }));

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.salePrice || item.price) * item.quantity,
    0
  );

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("id-ID").format(value);
  };

  return (
    <Container className="py-6">
      <h1 className="text-2xl font-bold mb-8">Shopping Bag</h1>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-4 pb-6 border-b border-gray-200"
              >
                {/* Product Image */}
                <Link
                  href={`/product/${item.slug}`}
                  className="relative w-24 h-32 flex-shrink-0 bg-gray-100"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </Link>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-semibold hover:underline"
                      >
                        {item.brand}
                      </Link>
                      <p className="text-sm text-gray-600">{item.name}</p>
                      <p className="text-sm text-gray-500 mt-1">Size: {item.size}</p>
                    </div>
                    <div className="text-right">
                      {item.salePrice ? (
                        <>
                          <p className="font-semibold text-red-600">
                            Rp {formatPrice(item.salePrice)}
                          </p>
                          <p className="text-sm text-gray-400 line-through">
                            Rp {formatPrice(item.price)}
                          </p>
                        </>
                      ) : (
                        <p className="font-semibold">Rp {formatPrice(item.price)}</p>
                      )}
                    </div>
                  </div>

                  {/* Quantity and Remove */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-gray-300">
                      <button className="px-3 py-1 hover:bg-gray-100">-</button>
                      <span className="px-4 py-1 border-x border-gray-300">
                        {item.quantity}
                      </span>
                      <button className="px-3 py-1 hover:bg-gray-100">+</button>
                    </div>
                    <button className="text-sm text-gray-500 hover:text-black underline">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 sticky top-48">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>Rp {formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200 font-semibold text-base">
                  <span>Total</span>
                  <span>Rp {formatPrice(subtotal)}</span>
                </div>
              </div>

              <button className="w-full mt-6 py-4 bg-black text-white font-medium hover:bg-gray-800 transition-colors">
                PROCEED TO CHECKOUT
              </button>

              <div className="mt-4 text-center">
                <Link
                  href="/"
                  className="text-sm text-gray-600 hover:text-black underline"
                >
                  Continue Shopping
                </Link>
              </div>

              {/* Payment Methods */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-500 mb-2">We accept:</p>
                <div className="flex gap-2">
                  {["Visa", "Mastercard", "Amex", "PayPal"].map((method) => (
                    <div
                      key={method}
                      className="px-2 py-1 bg-white border border-gray-200 rounded text-xs text-gray-600"
                    >
                      {method}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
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
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
          <h2 className="text-xl font-semibold mb-2">Your bag is empty</h2>
          <p className="text-gray-500 mb-6">
            Looks like you haven&apos;t added anything to your bag yet.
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
