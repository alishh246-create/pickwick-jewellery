import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";



export default function Cart() {
  const { cart, removeFromCart, total } = useCart();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">

      {/* HEADER */}
      <div className="bg-black text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em]">
          SHOPPING CART
        </h1>
        <p className="mt-3 text-gray-300">
          Review your selected jewellery
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">

        {cart.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-light mb-4">
              Your cart is empty
            </h2>

            <p className="text-gray-500">
              Add some beautiful jewellery to get started.
            </p>
          </div>
        ) : (
          <>
            {/* PRODUCTS */}
            <div className="space-y-6">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 bg-white p-5 rounded-lg shadow-sm flex flex-col md:flex-row items-center justify-between gap-6"
                >

                  <div className="flex items-center gap-5">

                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-28 h-28 object-cover rounded"
                    />

                    <div>
                      <h3 className="font-medium text-lg text-black">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 mt-1">
                        Quantity: {item.qty}
                      </p>

                      <p className="font-semibold mt-2">
                        {item.price}
                      </p>
                    </div>

                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="border border-black px-5 py-2 hover:bg-black hover:text-white transition"
                  >
                    Remove
                  </button>

                </div>
              ))}

            </div>

            {/* TOTAL */}
            <div className="mt-10 border-t pt-8">

              <div className="flex justify-between items-center mb-6">

                <button
  onClick={() => navigate("/order-success")}
  className="w-full bg-black text-white py-4 uppercase tracking-widest hover:bg-gray-800 transition"
>
  Proceed To Checkout
</button>
                <span className="text-3xl font-semibold">
                  {total.toLocaleString()}
                </span>

              </div>

            </div>
          </>
        )}

      </div>

    </div>
  );
}