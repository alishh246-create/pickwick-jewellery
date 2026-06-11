import { Instagram, Facebook } from "lucide-react";

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "#" },
    { label: "Jewellery Collection", href: "#" },
    { label: "Watch Collection", href: "#rolex" },
    { label: "Pre-Loved Favourites", href: "#preloved" },
    { label: "We Buy Gold", href: "#" },
    { label: "High Street Stores", href: "#" },
  ],
  "Customer Service": [
    { label: "Contact Us", href: "#" },
    { label: "Delivery Information", href: "#" },
    { label: "Returns Policy", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
  "My Account": [
    { label: "Sign In", href: "#" },
    { label: "Create Account", href: "#" },
    { label: "VIP Club", href: "#" },
    { label: "My Wishlist", href: "#" },
    { label: "Order History", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-pw-dark text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div>
            <h3 className="font-display text-2xl font-light mb-1">Stay in the loop</h3>
            <p className="font-body text-xs text-white/60 tracking-wide">
              Subscribe for new arrivals, exclusive offers & more.
            </p>
          </div>
          <div className="flex w-full md:w-auto gap-0 max-w-sm">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-white/10 border border-white/20 px-4 py-3 font-body text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/50"
            />
            <button className="bg-white text-pw-dark px-5 py-3 font-body text-xs tracking-widest uppercase hover:bg-pw-cream transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="py-12 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-5">
              <div className="font-display text-2xl tracking-[0.15em] font-light">PICKWICK</div>
              <div className="font-body text-[9px] tracking-[0.4em] text-white/50 uppercase">Jewellers</div>
            </div>
            <p className="font-body text-xs text-white/60 leading-relaxed mb-5 max-w-xs">
              Gorgeous new and pre-loved jewellery, quality made and of a timeless style. Yellow gold, white gold, platinum and sterling silver items hallmarked to UK legal standard.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com/pickwickjewellers" className="text-white/60 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com/pickwickjewellers" className="text-white/60 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://www.pinterest.co.uk/PickwickJewellers/" className="text-white/60 hover:text-white transition-colors" aria-label="Pinterest">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@pickwickstreasures" className="text-white/60 hover:text-white transition-colors" aria-label="TikTok">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.17a8.27 8.27 0 0 0 4.84 1.55V7.27a4.85 4.85 0 0 1-1.07-.58z"/></svg>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-4 font-medium">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-xs text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} Pickwick Jewellers. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {/* Payment icons */}
            {["VISA", "MC", "AMEX", "KLARNA", "PayPal"].map((p) => (
              <span key={p} className="font-body text-[9px] border border-white/20 px-2 py-1 text-white/50 tracking-wider">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
