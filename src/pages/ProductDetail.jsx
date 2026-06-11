import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductDetail() {
  const handleAddToCart = () => {
  addToCart(product);
  alert("Product added to cart successfully!");
};
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id == id);
  const [mainImg, setMainImg] = useState(product?.img);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-gray-500 text-lg">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-12">

        {/* LEFT - IMAGE */}
        <div>

          <div className="border bg-white overflow-hidden">
            <img
              src={mainImg}
              className="w-full h-[500px] object-cover hover:scale-105 transition duration-500"
            />
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-3 mt-4">
            {[product.img, product.img, product.img].map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImg(img)}
                className="w-16 h-16 object-cover cursor-pointer border hover:border-black transition"
              />
            ))}
          </div>

        </div>

        {/* RIGHT - DETAILS */}
        <div className="flex flex-col justify-center">

          <h1 className="text-3xl font-light tracking-wide text-black">
            {product.name}
          </h1>

          <p className="text-2xl mt-4 font-semibold text-black">
            {product.price}
          </p>

          <p className="mt-6 text-gray-600 leading-relaxed">
            {product.description ||
              "Elegant luxury jewellery crafted with precision and timeless design."}
          </p>

          <button
  onClick={handleAddToCart}
  className="mt-4 bg-black text-white px-6 py-3"
>
  Add To Cart
</button>

        </div>

      </div>
    </div>
  );
}