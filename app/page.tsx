
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#173f35]">
      <header className="flex items-center justify-between px-6 py-5 md:px-16">
        <h1 className="text-xl font-bold tracking-wide">
          CHIRAMUKATHU OPTICALS
        </h1>
        <a
          href="https://wa.me/919447363833"
          className="rounded-full bg-[#173f35] px-5 py-3 text-sm text-white"
        >
          Contact Us
        </a>
      </header>

      <section className="px-6 py-24 text-center md:px-16 md:py-32">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em]">
          Trusted in Pathanamthitta since 1991
        </p>
        <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          See Better. Live Better.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-600">
          Discover quality eyewear at affordable prices, backed by
          reliable service and decades of experience.
        </p>
        <a
          href="https://wa.me/919447363833"
          className="mt-9 inline-block rounded-full bg-[#173f35] px-8 py-4 font-semibold text-white"
        >
          Enquire on WhatsApp
        </a>
      </section>

      <section className="px-6 pb-20 md:px-16">
        <h2 className="mb-8 text-center text-2xl font-bold">
          Explore Our Collection
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Eyeglass Frames",
            "Sunglasses",
            "Prescription Lenses",
            "Computer Glasses",
            "Reading Glasses",
            "Eyewear Accessories",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-[#dce3dc] bg-white p-8 text-center shadow-sm"
            >
              <h3 className="text-lg font-semibold">{item}</h3>
              <p className="mt-2 text-sm text-gray-500">
                Contact us to explore available options.
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#173f35] px-6 py-10 text-center text-white">
        <p className="font-semibold">Chiramukathu Opticals</p>
        <p className="mt-2 text-sm">
          TK Road, Chuttipara, Pathanamthitta, Kerala 689645
        </p>
        <p className="mt-2 text-sm">Phone: +91 94473 63833</p>
        <p className="mt-4 text-xs text-gray-300">
          Trusted for over 30 years. Now online.
        </p>
      </footer>
    </main>
  );
}
