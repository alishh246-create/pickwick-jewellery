import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const announcements = [
  "Free shipping on all orders - no minimum spend",
  "Shop our Pre-Loved Favourites — timeless pieces at exceptional prices",
  "Klarna available — Pay in 3 or Pay in 30 days",
];

export default function AnnouncementBar() {
  const [idx, setIdx] = useState(0);

  const prev = () =>
    setIdx((i) => (i - 1 + announcements.length) % announcements.length);
  const next = () =>
    setIdx((i) => (i + 1) % announcements.length);

  return (
    <div className="
      bg-gradient-to-r from-[#0B0B0D] via-[#121214] to-[#0B0B0D]
      text-[#F5F5F5]
      text-xs
      py-2 px-4
      flex items-center justify-center gap-5
      border-b border-[#2A2A2E]
      shadow-md
    ">
      
      <button
        onClick={prev}
        className="text-[#C8A45D] hover:text-[#E0C27A] transition hover:scale-110"
      >
        <ChevronLeft size={14} />
      </button>

      <span className="font-body tracking-[0.25em] uppercase text-center text-[#EDEDED]">
        {announcements[idx]}
      </span>

      <button
        onClick={next}
        className="text-[#C8A45D] hover:text-[#E0C27A] transition hover:scale-110"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}