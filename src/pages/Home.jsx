import HeroSlider from "../components/HeroSlider";
import ProductSection from "../components/ProductSection";
import CategoryBanners from "../components/CategoryBanners";
import CollectionTabs from "../components/CollectionTabs";
import WeBuyGoldBanner from "../components/WeBuyGoldBanner";
import { products } from "../data/products";

export default function Home() {
  const rings = products.filter((p) => p.category === "Rings");
  const earrings = products.filter((p) => p.category === "Earrings");
  const chains = products.filter((p) => p.category === "Chains");
  const bracelets = products.filter((p) => p.category === "Bracelets");
  const watches = products.filter((p) => p.category === "Watches");

  return (
    <main>
      <HeroSlider />

      <ProductSection
        id="preloved"
        title="Pre-Loved Favourites"
        products={products.slice(0, 6)}
      />

      <ProductSection
        id="rings"
        title="Rings Collection"
        products={rings}
      />

      <CategoryBanners />

      <ProductSection
        id="earrings"
        title="Earrings Collection"
        products={earrings}
      />

      <ProductSection
        id="chains"
        title="Chains & Necklaces"
        products={chains}
      />

      <ProductSection
        id="bracelets"
        title="Bracelets Collection"
        products={bracelets}
      />

      <CollectionTabs />

      <ProductSection
        id="watches"
        title="Watch Collection"
        products={watches}
      />

      <WeBuyGoldBanner />
    </main>
  );
}