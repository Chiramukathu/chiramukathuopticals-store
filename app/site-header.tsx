
"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

export default function SiteHeader() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-[#173f35]/10 bg-[#f8f7f2]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          CHIRAMUKATHU
          <span className="block text-xs font-medium tracking-[0.25em] text-[#a77b43]">
            OPTICALS
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/" className="hover:text-[#a77b43]">
            Home
          </Link>

          <Link href="/products" className="hover:text-[#a77b43]">
            Shop
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full bg-[#173f35] px-4 py-2 text-white hover:bg-[#285b4c]"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <span aria-hidden="true">🛒</span>
            <span>Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#a77b43] px-1 text-xs font-bold text-white">
              {cartCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
