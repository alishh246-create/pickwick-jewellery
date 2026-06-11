export default function WeBuyGold() {
  return (
    <div className="min-h-screen bg-white">

      <div className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=1400&h=600&fit=crop"
          alt="We Buy Gold"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-xs tracking-[0.3em] uppercase mb-4 opacity-80">Pickwick Jewellers</p>
          <h1 className="text-5xl md:text-6xl font-light tracking-widest mb-4">We Buy Gold</h1>
          <p className="text-sm max-w-lg mx-auto opacity-90">
            Get the best price for your unwanted or broken gold, silver & jewellery.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-light tracking-widest mb-2">How It Works</h2>
        <div className="w-12 h-px bg-yellow-500 mx-auto mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { step: "01", title: "Bring Your Items", desc: "Visit any Pickwick store with your gold, silver or jewellery." },
            { step: "02", title: "Free Valuation", desc: "Our experts will assess your items and give you a free quote." },
            { step: "03", title: "Get Paid", desc: "Accept our offer and get paid instantly." },
          ].map((item) => (
            <div key={item.step} className="flex flex-col items-center">
              <span className="text-4xl font-light text-yellow-600 mb-4">{item.step}</span>
              <h3 className="text-lg font-medium mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-light tracking-widest mb-2">What We Buy</h2>
          <div className="w-12 h-px bg-yellow-500 mx-auto mb-10" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Gold Jewellery", "Silver Jewellery", "Broken Jewellery", "Old Watches", "Diamond Rings", "Chains & Necklaces", "Bracelets", "Coins & Bullion"].map((item) => (
              <div key={item} className="border border-gray-200 bg-white py-4 px-3 text-sm text-gray-700 rounded">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 text-center px-4">
        <h2 className="text-3xl font-light tracking-widest mb-4">Ready to Sell?</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-md mx-auto">
          Visit your nearest Pickwick store today for a free valuation.
        </p>
        <a href="#" className="inline-block bg-black text-white text-xs tracking-widest uppercase px-10 py-4 hover:bg-gray-800 transition">
          Find a Store
        </a>
      </div>

    </div>
  );
}