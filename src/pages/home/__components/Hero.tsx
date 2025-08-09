export default function Hero() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-12">
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
        TOGETHER WE<br /><span className="text-white">REINVENTED</span>
      </h1>

      <div className="mt-8 max-w-xl text-neutral-300 space-y-4">
        <div className="h-1 w-16 bg-[#2352FF] rounded" />
        <p>
          Together, we can reinvent your business. Reinvention is about breaking industry norms…
        </p>
        <a href="#services"
           className="inline-flex items-center gap-2 rounded-md bg-[#2352FF] hover:bg-[#1d46d8] px-4 py-2 text-sm font-medium transition">
          See what we do →
        </a>
      </div>
    </section>
  )
}
