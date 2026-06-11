import { Heart } from "lucide-react";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [wished, setWished] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative bg-white cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-pw-cream aspect-square">
        <img
          src={product.img}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? "scale-105" : "scale-100"}`}
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-2 left-2 bg-pw-dark text-white text-[10px] font-body tracking-widest uppercase px-2 py-0.5 z-10">
            {product.badge}
          </span>
        )}
        {/* Quick view overlay */}
        <div className={`absolute bottom-0 left-0 right-0 bg-pw-dark/90 text-white text-center py-2.5 font-body text-xs tracking-widest uppercase transition-all duration-300 ${hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}>
          Quick View
        </div>
      </div>

      {/* Info */}
      <div className="pt-3 pb-4 px-1">
        <h3 className="font-body text-xs text-pw-dark leading-snug mb-1.5 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-body text-sm font-medium text-pw-dark">
            {product.price}
          </span>
          {product.originalPrice && (
            <span className="font-body text-xs text-pw-slate line-through">
              {product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
