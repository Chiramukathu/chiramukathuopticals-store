
"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "Classic Black Frames",
    category: "Eyeglass Frames",
    price: 1499,
    image: "photo-1574258495973-f010dfbb5371",
    description: "Timeless everyday style.",
  },
  {
    id: 2,
    name: "Modern Sunglasses",
    category: "Sunglasses",
    price: 1999,
    image: "photo-1511499767150-a48a237f0083",
    description: "A stylish look for sunny days.",
  },
  {
    id: 3,
    name: "Premium Transparent Frames",
    category: "Eyeglass Frames",
    price: 1799,
    image: "photo-1508296695146-257a814070b4",
    description: "A clean and contemporary design.",
  },
  {
    id: 4,
    name: "Computer Glasses",
    category: "Computer Glasses",
    price: 1299,
    image: "photo-1517841905240-472988babdf9",
    description: "Designed for your digital lifestyle.",
  },
  {
    id: 5,
    name: "Reading Glasses",
    category: "Reading Glasses",
    price: 899,
    image: "photo-1509695507497-903c140c43b0",
    description: "Simple everyday reading style.",
  },
  {
    id: 6,
    name: "Classic Round Frames",
    category: "Eyeglass Frames",
    price: 1599,
    image: "photo-1511499767150-a48a237f0083",
    description: "A classic look with modern appeal.",
  },
  {
    id: 7,
    name: "Premium Sunglasses",
    category: "Sunglasses",
    price: 2499,
    image: "photo-1517841905240-472988babdf9",
    description: "Contemporary styling for everyday wear.",
  },
  {
    id: 8,
    name: "Eyewear Care Kit",
    category: "Accessories",
    price: 399,
    image: "photo-1574258495973-f010dfbb5371",
    description: "Sample accessory for your eyewear.",
  },
];

const categories = [
  "All Products",
  "Eyeglass Frames",
  "Sunglasses",
  "Prescription Lenses",
  "Computer Glasses",
  "Reading Glasses",
  "Accessories",
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState("All Products");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("chiramukathu-demo-cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart) as CartItem[]);
      }
    } catch {
      localStorage.removeItem("chiramukathu-demo-cart");
    }
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (cartReady) {
      localStorage.setItem(
        "chiramukathu-demo-cart",
        JSON.stringify(cart)
      );
    }
  }, [cart, cartReady]);

  function addToCart(product: Product) {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { product, quantity: 1 }];
    });

    setShowCart(true);
  }

  function changeQuantity(productId: number, change: number) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(productId: number) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId)
    );
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All Products" ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#173f35]">
      <div className="bg-[#173f35] px-4 py-2 text-center text-xs tracking-wider text-white">
        CHIRAMUKATHU OPTICALS · WEBSITE DEMONSTRATION
      </div>

      <header className="sticky top-0 z-20 border-b border-[#e8e5dc] bg-[#f8f7f2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-5">
          <a href="/" className="text-sm font-bold tracking-wide md:text-xl">
            CHIRAMUKATHU OPTICALS
          </a>

          <div className="flex items-center gap-3">
            <a href="/" className="hidden text-sm md:block">
              Home
            </a>

            <button
              onClick={() => setShowCart(!showCart)}
              className="rounded-full bg-[#173f35] px-5 py-3 text-sm font-semibold text-white"
            >
              Cart ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a77b43]">
          Discover Your Style
        </p>

        <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
          Our Eyewear Collection
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#69756e]">
          Explore our demonstration collection of frames,
          sunglasses and everyday eyewear.
        </p>

        <div className="mt-8 rounded-xl border border-[#e3d5b9] bg-[#f3ecdc] p-4 text-sm text-[#765b32]">
          DEMO STORE: All products and prices are illustrative.
          No real purchases or payments are accepted.
        </div>

        <div className="mt-10">
          <input
            type="search"
            placeholder="Search eyewear..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-full border border-[#dedbd1] bg-white px-6 py-4 text-sm outline-none focus:border-[#173f35] md:max-w-md"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-3 text-xs font-semibold transition ${
                selectedCategory === category
                  ? "bg-[#173f35] text-white"
                  : "border border-[#dedbd1] bg-white hover:bg-[#eeede5]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mb-6 mt-10 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {selectedCategory}
          </h2>
          <p className="text-xs text-[#69756e]">
            {filteredProducts.length} products
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className="h-60 bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=700&q=80)`,
                }}
              />

              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#a77b43]">
                  {product.category}
                </p>

                <h3 className="mt-3 font-semibold">
                  {product.name}
                </h3>

                <p className="mt-2 text-xs text-[#69756e]">
                  {product.description}
                </p>

                <p className="mt-4 text-lg font-bold">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <p className="mt-1 text-[10px] text-[#a77b43]">
                  DEMO PRICE ONLY
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-5 w-full rounded-full bg-[#173f35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#285b4c]"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="py-16 text-center text-sm text-[#69756e]">
            No matching products found.
          </p>
        )}
      </section>

      {showCart && (
        <section
          id="shopping-cart"
          className="border-t border-[#dedbd1] bg-[#eeede5] px-5 py-14"
        >
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">
                Your Shopping Cart
              </h2>

              <button
                onClick={() => setShowCart(false)}
                className="text-sm underline"
              >
                Close
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#69756e]">
                Your cart is empty. Add some products to get started.
              </p>
            ) : (
              <>
                <div className="mt-8 space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5"
                    >
                      <div>
                        <h3 className="font-semibold">
                          {item.product.name}
                        </h3>
                        <p className="mt-1 text-sm text-[#69756e]">
                          ₹{item.product.price.toLocaleString("en-IN")} each
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            changeQuantity(item.product.id, -1)
                          }
                          aria-label="Decrease quantity"
                          className="h-9 w-9 rounded-full border"
                        >
                          −
                        </button>

                        <span className="min-w-5 text-center">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            changeQuantity(item.product.id, 1)
                          }
                          aria-label="Increase quantity"
                          className="h-9 w-9 rounded-full border"
                        >
                          +
                        </button>

                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="ml-2 text-xs text-red-700 underline"
                        >
                          Remove
                        </button>
                      </div>

                      <p className="w-full text-right font-semibold">
                        ₹{(
                          item.product.price * item.quantity
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl bg-[#173f35] p-7 text-white">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Demo Cart Total</span>
                    <span>
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-[#d7e0da]">
                    This is a demonstration cart only. No orders,
                    payments or deliveries will be processed.
                  </p>

                  <button
                    onClick={() =>
                      alert("Checkout is disabled in this demo website.")
                    }
                    className="mt-6 w-full rounded-full bg-[#f8f7f2] px-6 py-4 text-sm font-bold text-[#173f35]"
                  >
                    Demo Checkout — Payments Disabled
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      <footer className="bg-[#102f28] px-5 py-8 text-center text-xs text-[#c5d0c8]">
        © 2026 Chiramukathu Opticals · Demo Website
      </footer>
    </main>
  );
}
