import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { products } from "../data/products";

const tabs = [
  {
    id: "jewellery",
    label: "Jewellery Collection",
    products: products.filter((p) =>
      ["Rings", "Earrings", "Chains", "Bracelets"].includes(p.category)
    ).slice(0, 1),
  },
  {
    id: "rolex",
    label: "Rolex Collection",
    products: products.filter((p) => p.category === "Watches").slice(0, 1),
  },
  {
    id: "diamond",
    label: "Diamond Jewellery Collection",
    products: products.filter((p) => p.category === "Rings").slice(0, 1),
  },
];

export default function CollectionTabs() {
  const [active, setActive] = useState("jewellery");
  const navigate = useNavigate();
  const tab = tabs.find((t) => t.id === active);

  return (
    <section className="py-12 md:py-16 bg-pw-cream">
      <div className="max-w-7xl mx-auto px-4">

        {/* Tabs */}
        <div className="flex flex-wrap gap-0 border-b border-pw-light mb-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`font-body text-xs tracking-widest uppercase px-5 py-3 transition-all border-b-2 -mb-px ${
                active === t.id
                  ? "border-pw-dark text-pw-dark"
                  : "border-transparent text-pw-slate hover:text-pw-dark"
              }`}
            >
              {t.label}
            </button>
          ))}

          <button
            onClick={() => navigate("/products/all")}
            className="ml-auto font-body text-xs text-pw-slate self-center pb-1 hover:text-pw-dark transition-colors"
          >
            See All
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
          {tab.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="font-body text-sm text-pw-slate">
            {tab.products.length} products shown
          </span>
          <button
            onClick={() => navigate("/products/all")}
            className="flex items-center gap-2 font-body text-xs tracking-widest uppercase text-pw-dark border border-pw-dark px-6 py-3 hover:bg-pw-dark hover:text-white transition-all"
          >
            View All Products
            <ChevronRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
}