import { BrowserRouter, Routes, Route } from "react-router-dom";
import CartProvider from "./context/CartContext";
import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import NewsletterPopup from "./components/NewsletterPopup";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import OrderSuccess from "./pages/OrderSuccess";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import WeBuyGold from "./pages/WeBuyGold";
import HighStreetStores from "./pages/HighStreetStores";
import VIPClub from "./pages/VIPClub";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NewsletterPopup />
        <Navbar />
        <AnnouncementBar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:category" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/we-buy-gold" element={<WeBuyGold />} />
          <Route path="/high-street-stores" element={<HighStreetStores />} />
          <Route
  path="/order-success"
  element={<OrderSuccess />}
/>
          <Route path="/vip-club" element={<VIPClub />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}