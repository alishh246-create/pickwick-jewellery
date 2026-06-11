export default function WeBuyGoldBanner() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=1400&h=600&fit=crop"
        alt="We Buy Gold"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <p className="font-body text-xs tracking-[0.3em] uppercase mb-4 opacity-80">
          Pickwick Jewellers
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-light mb-6 tracking-wide">
          We Buy Gold
        </h2>
        <p className="font-body text-sm md:text-base tracking-wide mb-8 max-w-lg mx-auto opacity-90">
          Looking to sell your unwanted or broken gold, silver & jewellery? Get the best price with Pickwick.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="font-body text-xs tracking-[0.2em] uppercase bg-white text-pw-dark px-8 py-3 hover:bg-pw-cream transition-colors"
          >
            Get a Quote
          </a>
          <a
            href="#"
            className="font-body text-xs tracking-[0.2em] uppercase border border-white text-white px-8 py-3 hover:bg-white hover:text-pw-dark transition-all"
          >
            Find Out More
          </a>
        </div>
      </div>
    </section>
  );
}
