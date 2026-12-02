
"use client";

import Link from "next/link";
import { useCart } from "../cart-provider";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#f8f7f2] px-5 py-12 text-[#173f35]">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-semibold text-[#a77b43]">
          ← Chiramukathu Opticals
        </Link>

        <h1 className="mt-8 text-3xl font-bold">
          Your Shopping Cart
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          {cartCount} item(s) in your demo cart
        </p>

        {cart.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold">
              Your cart is empty
            </h2>
            <p className="mt-3 text-gray-600">
              Explore our eyewear collection and add your favourites.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-block rounded-full bg-[#173f35] px-7 py-3 text-white"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-28 w-28 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h2 className="font-semibold">
                      {item.product.name}
                    </h2>

                    <p className="mt-2 font-semibold">
                      ₹{item.product.price.toLocaleString("en-IN")}
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1
                          )
                        }
                        className="rounded-full border px-3 py-1"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1
                          )
                        }
                        className="rounded-full border px-3 py-1"
                      >
                        +
                      </button>

                      <button
                        onClick={() =>
                          removeFromCart(item.product.id)
                        }
                        className="ml-2 text-sm text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-red-600 underline"
              >
                Clear cart
              </button>
            </div>

            <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between">
                <span>Items</span>
                <span>{cartCount}</span>
              </div>

              <div className="mt-4 flex justify-between border-t pt-4 font-bold">
                <span>Total</span>
                <span>
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <p className="mt-4 text-xs text-gray-500">
                Illustrative prices only. This is a demonstration
                website. No real orders or payments are accepted.
              </p>

              <Link
              href="/checkout"
              className="mt-6 block w-full rounded-full bg-[#173f35] px-5 py-3 text-center font-semibold text-white hover:bg-[#285b4c]"
              >
              Proceed to Demo Checkout
              </Link>

              <Link
                href="/products"
                className="mt-4 block text-center text-sm font-semibold text-[#173f35]"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
