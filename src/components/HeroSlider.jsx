import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Beautiful Jewellery",
    subtitle: "The luxury you deserve, at prices you'll love",
    cta: "Shop now",
    ctaHref: "#preloved",
    bg: "https://images.pexels.com/photos/37485313/pexels-photo-37485313.jpeg",
    overlay: "rgba(0,0,0,0.35)",
  },
  {
    id: 2,
    title: "We Buy Gold",
    subtitle: "Looking to sell your unwanted or broken gold jewellery?",
    cta: "Find out more",
    ctaHref: "#",
    bg: "https://images.pexels.com/photos/3641056/pexels-photo-3641056.jpeg",
    overlay: "rgba(0,0,0,0.4)",
  },
  {
    id: 3,
    title: "Rolex Watches",
    subtitle: "Timeless Luxury & Precision – Explore Our Collection of Rolex Watches",
    cta: "Shop Now",
    ctaHref: "#rolex",
    bg: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1400&h=700&fit=crop&crop=center",
    overlay: "rgba(0,0,0,0.4)",
  },
  {
    id: 4,
    title: "Klarna Checkout",
    subtitle: "Pay in 30. Pay in 3. Pay your way.",
    cta: "Tell me more",
    ctaHref: "#",
    bg: "https://images.pexels.com/photos/12217206/pexels-photo-12217206.jpeg",
    overlay: "rgba(20,10,40,0.5)",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: "clamp(300px, 55vw, 620px)" }}>
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          <img
            src={slide.bg}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6"
            style={{ background: slide.overlay }}
          >
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light mb-4 tracking-wide drop-shadow-lg">
              {slide.title}
            </h1>
            <p className="font-body text-sm md:text-base tracking-wider mb-8 max-w-lg opacity-90 drop-shadow">
              {slide.subtitle}
            </p>
            <a
              href={slide.ctaHref}
              className="font-body text-xs tracking-[0.2em] uppercase border border-white px-8 py-3 hover:bg-white hover:text-pw-dark transition-all duration-300"
            >
              {slide.cta}
            </a>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-white w-6" : "bg-white/50"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
