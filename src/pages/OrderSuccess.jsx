import { Link } from "react-router-dom";


export default function OrderSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">

      <div className="max-w-xl w-full text-center border border-gray-200 p-12 rounded-lg shadow-sm">

        <div className="text-6xl mb-6">
          ✓
        </div>

        <h1 className="text-4xl font-light tracking-wide mb-4">
          Order Confirmed
        </h1>

        <p className="text-gray-600 mb-8">
          Thank you for your purchase.
          Your order has been received successfully.
        </p>

        <div className="border-t border-b py-6 mb-8">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            Order Number
          </p>

          <p className="text-2xl font-semibold mt-2">
            #PW{Math.floor(Math.random() * 100000)}
          </p>
        </div>

        <button
          onClick={() => window.location.href = "/"}
          className="bg-black text-white px-8 py-3 uppercase tracking-widest hover:bg-gray-800 transition"
        >
          Continue Shopping
        </button>

      </div>

    </div>
  );
}