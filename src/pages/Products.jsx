import { useState } from "react";
import { products } from "../data/products";
import { useNavigate, useParams } from "react-router-dom";

export default function Products() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  const navigate = useNavigate();
  const { category } = useParams();

  const categories = ["all", "Rings", "Earrings", "Chains", "Bracelets", "Watches"];

  const filtered = products
    .filter((p) => {
      if (!category || category === "all") return true;
      return p.category?.toLowerCase() === category.toLowerCase();
    })
    .filter((p) => {
      if (categoryFilter === "all") return true;
      return p.category === categoryFilter;
    })
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => {
      const price = Number(p.price.toString().replace(/[^0-9]/g, ""));
      if (priceFilter === "low") return price < 100000;
      if (priceFilter === "mid") return price >= 100000 && price < 500000;
      if (priceFilter === "high") return price >= 500000;
      return true;
    });

  const pageTitle = !category || category === "all"
    ? "All Products"
    : category;

  return (
    <div className="min-h-screen bg-white">

      {/* HEADER */}
      <div className="bg-black text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-light tracking-widest">
          {pageTitle} Collection
        </h1>
        <p className="mt-3 text-gray-300">
          Discover timeless luxury jewellery
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* FILTERS */}
        <div className="flex flex-col gap-4 mb-8">

          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 px-4 py-3 w-full md:w-[350px] rounded"
          />

          {/* Category Filter - sirf all page pe dikhao */}
          {(!category || category === "all") && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 border rounded text-sm capitalize ${
                    categoryFilter === cat
                      ? "bg-black text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {cat === "all" ? "All Categories" : cat}
                </button>
              ))}
            </div>
          )}

          {/* Price Filter */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Prices" },
              { id: "low", label: "Under Rs. 1 Lac" },
              { id: "mid", label: "Rs. 1 Lac - 5 Lac" },
              { id: "high", label: "Above Rs. 5 Lac" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setPriceFilter(btn.id)}
                className={`px-4 py-2 border rounded text-sm ${
                  priceFilter === btn.id
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* COUNT */}
        <p className="text-gray-500 mb-6">{filtered.length} Products Found</p>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => navigate(`/product/${p.id}`)}
              className="group cursor-pointer bg-white border rounded overflow-hidden hover:shadow-xl transition"
            >
              <div className="overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-72 w-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-gray-400 mb-1">{p.category}</p>
                <h2 className="font-medium text-black min-h-[55px]">{p.name}</h2>
                <p className="text-lg font-semibold mt-2">{p.price}</p>
                <button className="w-full mt-4 bg-black text-white py-2 rounded hover:bg-gray-800">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold">No Products Found</h2>
          </div>
        )}

      </div>
    </div>
  );
}