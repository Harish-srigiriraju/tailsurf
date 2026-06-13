import { useRef } from "react"
import { useSelector } from "react-redux"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const OFFSETS = [
  { rotate: "-1.5deg" },
  { rotate: "1deg" },
  { rotate: "-0.5deg" },
  { rotate: "1.5deg" },
  { rotate: "-1deg" },
];

const TestimonialsCard = ({ content, name, idx }) => {
  const initials = name?.charAt(0)?.toUpperCase() || "?";
  const bgColors = ["#43623D", "#3B5AE6", "#8859A5", "#E8945A", "#1a5276"];
  const bg = bgColors[idx % bgColors.length];
  const offset = OFFSETS[idx % OFFSETS.length];

  return (
    <div
      className="flex-shrink-0 bg-white rounded-2xl px-5 py-4 shadow-sm hover:shadow-lg transition-all border border-white/50 w-[260px]"
      style={{ transform: `rotate(${offset.rotate})`, transition: "transform 0.3s, box-shadow 0.3s" }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "rotate(0deg) scale(1.04)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = `rotate(${offset.rotate})`; }}
    >
      <div className="flex gap-0.5 mb-2">
        {[1,2,3,4,5].map(i => <span key={i} className="text-sm" style={{ color: '#3B5AE6' }}>★</span>)}
      </div>

      <p className="text-sm text-gray-700 leading-relaxed mb-3 line-clamp-4">"{content}"</p>

      <div className="flex items-center gap-2.5">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
          style={{ background: bg }}
        >
          {initials}
        </div>
        <div>
          <p className="font-bold text-xs text-gray-900">{name}</p>
          <p className="text-[9px] text-gray-400">Pet Owner</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { testimonials = [] } = profileData;
  const scrollRef = useRef(null);

  const valid = testimonials?.filter(t => t?.testimonial?.trim()) || [];
  if (valid.length === 0) return null;

  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <div className="bg-[#3B5AE6] px-6 py-10 min-h-[320px] overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold text-white uppercase tracking-widest">What Clients Say</h2>
        <div className="flex gap-1.5">
          <button onClick={() => scroll(-1)} className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/40 transition-all">
            <FiChevronLeft className="text-xs" />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/40 transition-all">
            <FiChevronRight className="text-xs" />
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 scroll-smooth items-start pt-2"
        style={{ scrollbarWidth: "none" }}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} idx={index} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials
