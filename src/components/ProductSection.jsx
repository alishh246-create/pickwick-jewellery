import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function ProductSection({ id, title, products = [], viewAllHref = "#" }) {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  return (
    <section id={id} className="py-8 md:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <h2 className="font-display text-3xl md:text-4xl font-light text-pw-dark tracking-wide">
            {title}
          </h2>
          <div className="w-12 h-px bg-pw-gold mt-3 mx-auto" />

          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => navigate("/products/all")}
              className="px-5 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition text-xs tracking-widest uppercase"
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* Scroll Arrows + Products */}
        {products.length > 0 && (
          <div className="relative">

            {/* Left Arrow */}
            <button
              onClick={() => scroll(-1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 shadow p-2 rounded-full hover:bg-gray-100 transition"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Scrollable Products */}
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide px-8"
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  className="min-w-[200px] max-w-[200px] cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => scroll(1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 shadow p-2 rounded-full hover:bg-gray-100 transition"
            >
              <ChevronRight size={18} />
            </button>

          </div>
        )}

      </div>
    </section>
  );
}