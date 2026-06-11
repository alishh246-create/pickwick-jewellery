export default function HighStreetStores() {
  const stores = [
    {
      name: "Pickwick Jewellers — Bahawalpur",
      address: "Shop 12, Circular Road, Bahawalpur, Punjab",
      phone: "+92 62 2880123",
      hours: "Mon–Sat: 10am–8pm | Sun: 12pm–6pm",
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    },
    {
      name: "Pickwick Jewellers — Lahore",
      address: "45 MM Alam Road, Gulberg III, Lahore, Punjab",
      phone: "+92 42 3571 0456",
      hours: "Mon–Sat: 10am–8pm | Sun: 12pm–6pm",
      img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
    },
    {
      name: "Pickwick Jewellers — Multan",
      address: "8 Hussain Agahi Bazaar, Multan, Punjab",
      phone: "+92 61 4510789",
      hours: "Mon–Sat: 10am–8pm | Sun: 12pm–6pm",
      img: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=600&h=400&fit=crop",
    },
    {
      name: "Pickwick Jewellers — Rahim Yar Khan",
      address: "Plot 5, Saddar Bazaar, Rahim Yar Khan, Punjab",
      phone: "+92 68 5870321",
      hours: "Mon–Sat: 10am–8pm | Sun: 12pm–6pm",
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    },
    {
      name: "Pickwick Jewellers — Sahiwal",
      address: "22 Clock Tower Chowk, Sahiwal, Punjab",
      phone: "+92 40 4220654",
      hours: "Mon–Sat: 10am–8pm | Sun: 12pm–6pm",
      img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
    },
    {
      name: "Pickwick Jewellers — Khanewal",
      address: "Near Ghanta Ghar, Main Bazaar, Khanewal, Punjab",
      phone: "+92 65 2530987",
      hours: "Mon–Sat: 10am–8pm | Sun: 12pm–6pm",
      img: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=600&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* HERO */}
      <div className="bg-black text-white py-20 text-center">
        <p className="text-xs tracking-[0.3em] uppercase mb-4 opacity-70">Pickwick Jewellers</p>
        <h1 className="text-4xl md:text-5xl font-light tracking-widest mb-4">High Street Stores</h1>
        <p className="text-sm text-gray-300 max-w-md mx-auto">
          Yes, we exist in real life too. Come visit us — we promise we don't bite.
        </p>
      </div>

      {/* STORES */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light tracking-widest mb-2">Find Us Near You</h2>
          <div className="w-12 h-px bg-yellow-500 mx-auto mb-4" />
          <p className="text-gray-500 text-sm">We are literally just around the corner. No excuses.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stores.map((store) => (
            <div key={store.name} className="border border-gray-200 rounded overflow-hidden hover:shadow-lg transition">
              <img
                src={store.img}
                alt={store.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold text-base mb-3">{store.name}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>📍 {store.address}</p>
                  <p>📞 {store.phone}</p>
                  <p>🕐 {store.hours}</p>
                </div>
                <button className="mt-4 w-full bg-black text-white text-xs tracking-widest uppercase py-3 hover:bg-gray-800 transition">
                  Get Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHY VISIT */}
      <div className="bg-gray-50 py-16 text-center px-4">
        <h2 className="text-3xl font-light tracking-widest mb-2">Why Bother Coming In Store?</h2>
        <div className="w-12 h-px bg-yellow-500 mx-auto mb-4" />
        <p className="text-gray-400 text-sm mb-10">
          Great question. Here are three very convincing reasons.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              title: "We Actually Know Stuff",
              desc: "Our staff have spent years learning about jewellery so you don't have to. Ask us anything — we love showing off.",
            },
            {
              title: "Try It On (Please)",
              desc: "Buying jewellery online is a gamble. Come in, try it on, and stop guessing whether it will suit you. It probably will.",
            },
            {
              title: "Same Day Fixes",
              desc: "Ring too tight? Chain broken? Watch stopped? Bring it in. We'll sort it out faster than you can say 'Pickwick'.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-gray-200 rounded p-6">
              <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 text-center px-4">
        <h2 className="text-3xl font-light tracking-widest mb-4">Still Not Convinced?</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-md mx-auto">
          Come in for a free cup of tea and a look around. No pressure, no hard sell — just really nice jewellery.
        </p>
        <a
          href="#"
          className="inline-block bg-black text-white text-xs tracking-widest uppercase px-10 py-4 hover:bg-gray-800 transition"
        >
          Find Your Nearest Store
        </a>
      </div>

    </div>
  );
}