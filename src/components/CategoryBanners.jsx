import { useNavigate } from "react-router-dom";

const categories = [
  {
    label: "Rings",
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop",
    href: "/products/Rings",
  },
  {
    label: "Earrings",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=400&fit=crop",
    href: "/products/Earrings",
  },
  {
    label: "Chains & Necklaces",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop",
    href: "/products/Chains",
  },
  {
    label: "Bracelets",
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=400&fit=crop",
    href: "/products/Bracelets",
  },
  {
    label: "Watches",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop",
    href: "/products/Watches",
  },
];

export default function CategoryBanners() {
  const navigate = useNavigate();

  return (
    <section className="py-12 bg-[#EEE0CC]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 gap-4">

        {categories.map((cat) => (
          <div
            key={cat.label}
            onClick={() => navigate(cat.href)}
            className="cursor-pointer group relative overflow-hidden aspect-[4/3] rounded-lg"
          >
            <img
              src={cat.img}
              alt={cat.label}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 flex items-end p-4">
              <span className="text-white font-semibold tracking-wide">
                {cat.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}