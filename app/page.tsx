import SiteHeader from "./site-header";
const categories = [
  { name: "Eyeglass Frames", icon: "👓", description: "Find a frame that reflects your style." },
  { name: "Sunglasses", icon: "🕶️", description: "Everyday comfort with a stylish look." },
  { name: "Prescription Lenses", icon: "🔍", description: "Clear vision for your everyday life." },
  { name: "Computer Glasses", icon: "💻", description: "Comfort for your digital lifestyle." },
  { name: "Reading Glasses", icon: "📖", description: "Make reading more comfortable." },
  { name: "Accessories", icon: "✨", description: "Care and accessories for your eyewear." },
];

const products = [
  {
    name: "Classic Optical Frames",
    type: "EVERYDAY COLLECTION",
    price: "Demo price ₹1,499",
    image: "photo-1574258495973-f010dfbb5371",
  },
  {
    name: "Modern Sunglasses",
    type: "SUN COLLECTION",
    price: "Demo price ₹1,999",
    image: "photo-1511499767150-a48a237f0083",
  },
  {
    name: "Premium Eyewear",
    type: "STYLE COLLECTION",
    price: "Demo price ₹2,499",
    image: "photo-1517841905240-472988babdf9",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#173f35]">
      <div className="bg-[#173f35] px-4 py-2 text-center text-xs tracking-wider text-white">
        QUALITY EYEWEAR • TRUSTED SERVICE • PATHANAMTHITTA
      </div>
      <SiteHeader />
      <header className="sticky top-0 z-20 border-b border-[#e8e5dc] bg-[#f8f7f2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <a href="#" className="text-lg font-bold tracking-wide md:text-xl">
            CHIRAMUKATHU <span className="font-normal">OPTICALS</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#home" className="hover:text-[#a77b43]">Home</a>
            <a href="/products" className="hover:text-[#a77b43]">Shop</a>
            <a href="#about" className="hover:text-[#a77b43]">Our Story</a>
            <a href="#contact" className="hover:text-[#a77b43]">Contact</a>
          </nav>
          <a
            href="https://wa.me/919447363833"
            className="rounded-full bg-[#173f35] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#285b4c] md:px-6 md:text-sm"
          >
            Enquire Now
          </a>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden bg-[#e9e8df]">
        <div className="mx-auto grid max-w-7xl items-center md:grid-cols-2">
          <div className="px-6 py-16 md:px-12 md:py-28">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#a77b43]">
              Trusted in Pathanamthitta since 1991
            </p>
            <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
              See Better.
              <br />
              <span className="font-normal italic">Live Better.</span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-7 text-[#59675f]">
              Discover eyewear that brings together style, comfort and
              affordability. Experience the care of a trusted local optical store.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
            
             <a
              href="/products"
              className="rounded-full bg-[#173f35] px-7 py-4 text-sm font-semibold text-white hover:bg-[#285b4c]"
              >  
              Shop Now
              </a>
            
              <a
                href="https://wa.me/919447363833"
                className="rounded-full border border-[#173f35] px-7 py-4 text-sm font-semibold hover:bg-white"
              >
                Chat with Us
              </a>
            </div>
            <p className="mt-10 text-xs tracking-widest text-[#65736a]">
              QUALITY • VALUE • TRUST
            </p>
          </div>

          <div
            className="min-h-[380px] bg-cover bg-center md:min-h-[600px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1200&q=85')",
            }}
            role="img"
            aria-label="Stylish eyeglasses"
          />
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a77b43]">
            Find Your Perfect Pair
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Explore Our Collections
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#69756e]">
            Eyewear for every face, every occasion and every day.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border border-[#e7e3d9] bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-4xl">{category.icon}</span>
              <h3 className="mt-6 text-lg font-semibold">{category.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#69756e]">
                {category.description}
              </p>
              <a
                href="https://wa.me/919447363833"
                className="mt-5 inline-block text-sm font-semibold text-[#a77b43]"
              >
                Enquire about this category →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#eeede5] px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a77b43]">
                Handpicked for You
              </p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                Featured Eyewear
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#69756e]">
              Sample products for our website demonstration. Product details
              and prices are illustrative, not offers for sale.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {products.map((product) => (
              <article key={product.name} className="overflow-hidden rounded-2xl bg-white">
                <div
                  className="h-64 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=900&q=80')`,
                  }}
                  role="img"
                  aria-label={product.name}
                />
                <div className="p-6">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#a77b43]">
                    {product.type}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
                  <p className="mt-2 text-sm text-[#69756e]">{product.price}</p>
                  <p className="mt-4 text-xs text-[#a77b43]">
                    DEMO PRODUCT — NOT FOR PURCHASE
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-12 text-center">
        <a
        href="/products"
        className="inline-block rounded-full bg-[#173f35] px-8 py-4 text-sm font-semibold text-white hover:bg-[#285b4c]"
        >
        View All Products
        </a>
      </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a77b43]">
            Our Story
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
            A trusted name in eyewear for generations.
          </h2>
        </div>
        <div>
          <p className="text-base leading-8 text-[#59675f]">
            Chiramukathu Opticals has served the Pathanamthitta community since
            1991. Our focus is simple: dependable service, quality eyewear and
            value for every customer.
          </p>
          <p className="mt-5 text-base leading-8 text-[#59675f]">
            We are bringing that familiar experience to the digital world with
            this website demonstration.
          </p>
        </div>
      </section>

      <section id="contact" className="bg-[#173f35] px-5 py-20 text-center text-white md:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d8bc8b]">
          We'd Love to Hear from You
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold md:text-5xl">
          Your next favourite pair starts here.
        </h2>
        <p className="mt-5 text-sm leading-7 text-[#d7e0da]">
          TK Road, Chuttipara, near People's Hospital,
          <br />
          Pathanamthitta, Kerala 689645
        </p>
        <a
          href="https://wa.me/919447363833"
          className="mt-8 inline-block rounded-full bg-[#f8f7f2] px-8 py-4 text-sm font-semibold text-[#173f35] hover:bg-white"
        >
          WhatsApp: +91 94473 63833
        </a>
      </section>

      <footer className="bg-[#102f28] px-5 py-7 text-center text-xs text-[#c5d0c8]">
        © 2026 Chiramukathu Opticals. Demo website for development and testing.
      </footer>
    </main>
  );
}
