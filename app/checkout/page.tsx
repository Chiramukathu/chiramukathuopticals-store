
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useCart } from "../cart-provider";
import SiteHeader from "../site-header";

export default function CheckoutPage() {
  const { cart, cartCount, cartTotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    clearCart();
  }

  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#173f35]">
      <SiteHeader />

      <div className="mx-auto max-w-5xl px-5 py-12">
        <h1 className="text-3xl font-bold">Demo Checkout</h1>

        <p className="mt-2 text-sm text-gray-600">
          Experience how checkout will work on our future online store.
        </p>

        {submitted ? (
          <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold">
              Demo Checkout Completed!
            </h2>

            <p className="mt-4 text-gray-600">
              Thank you for trying the Chiramukathu Opticals
              demo shopping experience.
            </p>

            <p className="mt-4 rounded-xl bg-[#f8f7f2] p-4 text-sm">
              This was a demonstration only. No real order was
              created, no payment was collected, and no customer
              information was sent or stored.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-block rounded-full bg-[#173f35] px-7 py-3 text-white"
            >
              Continue Shopping
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-8 text-center">
            <h2 className="text-xl font-bold">
              Your cart is empty
            </h2>
            <Link
              href="/products"
              className="mt-5 inline-block rounded-full bg-[#173f35] px-7 py-3 text-white"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_320px]">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-bold">
                Customer Details
              </h2>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Mobile Number
                </label>
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your mobile number"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email (optional)"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Delivery Address
                </label>
                <textarea
                  required
                  rows={4}
                  autoComplete="street-address"
                  placeholder="Enter your address"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <p className="text-xs text-gray-500">
                Demo only. Do not enter real personal or payment
                information.
              </p>

              <button
                type="submit"
                className="w-full rounded-full bg-[#173f35] px-6 py-4 font-semibold text-white hover:bg-[#285b4c]"
              >
                Complete Demo Checkout
              </button>
            </form>

            <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <span>
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ₹{(
                        item.product.price * item.quantity
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-between border-t pt-4 text-sm">
                <span>Total items</span>
                <span>{cartCount}</span>
              </div>

              <div className="mt-4 flex justify-between border-t pt-4 font-bold">
                <span>Total</span>
                <span>
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <p className="mt-5 text-xs text-gray-500">
                Prices are illustrative. No real order or
                payment will be processed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
