export default function VIPClub() {
  const benefits = [
    { title: "Exclusive Discounts", desc: "Enjoy up to 20% off on all purchases as a VIP member." },
    { title: "Early Access", desc: "Be the first to shop new arrivals before anyone else." },
    { title: "Free Gift Wrapping", desc: "Complimentary luxury gift wrapping on every order." },
    { title: "Priority Service", desc: "Skip the queue with dedicated VIP customer support." },
    { title: "Birthday Treat", desc: "Receive a special gift on your birthday every year." },
    { title: "Invite Only Events", desc: "Access to exclusive private viewings and jewellery events." },
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* HERO */}
      <div className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&h=600&fit=crop"
          alt="VIP Club"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-xs tracking-[0.3em] uppercase mb-4 opacity-80">Exclusive Membership</p>
          <h1 className="text-5xl md:text-6xl font-light tracking-widest mb-4">Jewellery V.I.P Club</h1>
          <p className="text-sm md:text-base max-w-lg mx-auto opacity-90">
            Join our exclusive VIP Club and enjoy a world of privileges, rewards and luxury experiences.
          </p>
          <button className="mt-8 bg-white text-black text-xs tracking-widest uppercase px-10 py-4 hover:bg-gray-100 transition">
            Join Now — It's Free
          </button>
        </div>
      </div>

      {/* BENEFITS */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light tracking-widest mb-2">Member Benefits</h2>
          <div className="w-12 h-px bg-yellow-500 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((b) => (
            <div key={b.title} className="border border-gray-100 rounded p-6 text-center hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-2">{b.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* JOIN FORM */}
      <div className="bg-black text-white py-16 px-4">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-light tracking-widest mb-2">Join Today</h2>
          <div className="w-12 h-px bg-yellow-500 mx-auto mb-8" />
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="bg-white/10 border border-white/30 text-white placeholder-white/50 px-4 py-3 text-sm w-full rounded focus:outline-none focus:border-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="bg-white/10 border border-white/30 text-white placeholder-white/50 px-4 py-3 text-sm w-full rounded focus:outline-none focus:border-white"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="bg-white/10 border border-white/30 text-white placeholder-white/50 px-4 py-3 text-sm w-full rounded focus:outline-none focus:border-white"
            />
            <button className="bg-white text-black text-xs tracking-widest uppercase py-4 hover:bg-gray-200 transition rounded">
              Become a VIP Member
            </button>
          </div>
          <p className="text-xs text-white/40 mt-4">Free to join. No credit card required.</p>
        </div>
      </div>

    </div>
  );
}