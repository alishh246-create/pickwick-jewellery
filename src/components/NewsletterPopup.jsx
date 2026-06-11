import { useState, useEffect } from "react";

function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    email: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("newsletterUser");
    if (!saved) {
      setOpen(true); 
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("newsletterUser", JSON.stringify(form));
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white w-[90%] md:w-[400px] p-6 rounded-xl shadow-lg relative">

        <button
          onClick={() => setOpen(false)}
          className="absolute top-2 right-3 text-xl"
        >
          ✖
        </button>

        <h2 className="text-xl font-bold text-center">Welcome</h2>

        <p className="text-sm text-gray-600 text-center mt-2">
          SIGN UP TO BE THE FIRST TO KNOW!
        </p>

        <p className="text-xs text-gray-500 text-center mt-2 mb-4">
          Subscribe to get special offers, free giveaways, and latest stock updates.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="firstName"
            placeholder="First name"
            className="border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="email@newsletter.com"
            className="border p-2 rounded"
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Join
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewsletterPopup;