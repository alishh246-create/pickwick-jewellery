import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  {
    label: "Jewellery Collection",
    children: [
      { label: "Shop All Jewellery", path: "/products/all" },
      { label: "Pre-Loved Favourites", path: "/products/all" },
      { label: "Recently Added", path: "/products/all" },
      { label: "New & Trending", path: "/products/all" },
      { label: "Rings", path: "/products/Rings" },
      { label: "Earrings", path: "/products/Earrings" },
      { label: "Chains & Necklaces", path: "/products/Chains" },
      { label: "Pendants & Charms", path: "/products/all" },
      { label: "Bracelets, Bangles & Anklets", path: "/products/Bracelets" },
      { label: "Gold Plated Sterling Silver Jewellery", path: "/products/all" },
      { label: "Miscellaneous", path: "/products/all" },
      { label: "We Buy Gold", path: "/we-buy-gold" },
    ],
  },
  {
    label: "Watch Collection",
    children: [
      { label: "Watch Collection", path: "/products/Watches" },
      { label: "Rolex Watches", path: "/products/Watches" },
      { label: "Other Watches", path: "/products/Watches" },
      { label: "Designer Collection", path: "/products/Watches" },
    ],
  },
  { label: "High Street Stores", path: "/high-street-stores" },
  { label: "Jewellery V.I.P Club", path: "/vip-club" },
];

export default function Navbar() {
  const { cart } = useCart();

const cartCount = cart.reduce(
  (sum, item) => sum + item.qty,
  0
);
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const handleNavClick = (link) => {
    if (link.path) {
      navigate(link.path);
      setMobileOpen(false);
      setOpenDropdown(null);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-3 items-center">

        {/* LEFT - MENU */}
        <div className="flex items-center">
          <button
            className="lg:hidden text-pw-dark"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* CENTER - LOGO */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate("/")}
            className="flex flex-col items-center leading-none bg-transparent border-none cursor-pointer"
          >
            <span className="text-2xl md:text-3xl font-light tracking-[0.15em] text-black">
              PICKWICK
            </span>
            <span className="text-[12px] tracking-[0.4em] font-bold uppercase text-black">
              Jewellers
            </span>
          </button>
        </div>

        {/* RIGHT - ICONS */}
        <div className="flex items-center gap-3 justify-end">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-pw-dark hover:text-pw-slate transition-colors"
          >
            <Search size={20} />
          </button>
          <button className="text-pw-dark hover:text-pw-slate transition-colors">
            <Heart size={20} />
          </button>
          <Link
  to="/cart"
  className="flex items-center gap-1"
>
  <ShoppingCart size={20} />
  <span>{cartCount}</span>
</Link>
        </div>
      </div>
      
      {/* SEARCH */}
      {searchOpen && (
        <div className="border-t border-pw-light px-4 py-3 bg-pw-cream">
          <div className="max-w-xl mx-auto flex gap-2">
            <input
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search jewellery, watches..."
              className="flex-1 border px-4 py-2 text-sm"
              autoFocus
            />
            <button className="bg-black text-white px-4 py-2 text-sm">
              Search
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP NAV */}
      <nav className="hidden lg:block border-t border-pw-light">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center">
            {navLinks.map((link) => (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick(link)}
                  className="px-4 py-3 text-xs uppercase flex items-center gap-1 bg-transparent border-none cursor-pointer hover:text-gray-500 transition-colors"
                >
                  {link.label}
                  {link.children && <ChevronDown size={12} />}
                </button>

                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 bg-white shadow-lg border min-w-[240px] z-50">
                    {link.children.map((child) => (
                      <button
                        key={child.label}
                        onClick={() => handleNavClick(child)}
                        className="block w-full text-left px-4 py-2 text-xs hover:bg-gray-100 transition-colors"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="lg:hidden border-t">
          {navLinks.map((link) => (
            <div key={link.label}>
              <div className="flex justify-between px-4 py-3 border-b border-gray-100">
                <button
                  onClick={() => handleNavClick(link)}
                  className="bg-transparent border-none cursor-pointer text-sm"
                >
                  {link.label}
                </button>
                {link.children && (
                  <button
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === link.label ? null : link.label
                      )
                    }
                  >
                    <ChevronRight
                      className={`transition-transform ${
                        mobileExpanded === link.label ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              {link.children && mobileExpanded === link.label && (
                <div className="pl-8 pb-2 bg-gray-50">
                  {link.children.map((child) => (
                    <button
                      key={child.label}
                      onClick={() => handleNavClick(child)}
                      className="block w-full text-left py-2 text-sm text-gray-600 hover:text-black transition-colors"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}