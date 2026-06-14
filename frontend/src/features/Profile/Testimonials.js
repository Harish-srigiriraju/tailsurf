import { useSelector } from "react-redux"

const OFFSETS = [
  { ml: "ml-0", rotate: "-0.5deg" },
  { ml: "ml-3", rotate: "0.3deg" },
  { ml: "ml-1", rotate: "-0.3deg" },
  { ml: "ml-4", rotate: "0.5deg" },
  { ml: "ml-2", rotate: "-0.4deg" },
];

const TestimonialsCard = ({ content, name, idx }) => {
  const initials = name?.charAt(0)?.toUpperCase() || "?";
  const offset = OFFSETS[idx % OFFSETS.length];

  return (
    <div
      className={`bg-white rounded-xl px-5 py-4 shadow-sm ${offset.ml}`}
      style={{ transform: `rotate(${offset.rotate})`, transition: "transform 0.3s" }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "rotate(0deg) scale(1.01)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = `rotate(${offset.rotate})`; }}
    >
      <div className="flex gap-0.5 mb-2">
        {[1,2,3,4,5].map(i => <span key={i} className="text-sm text-amber-400">★</span>)}
      </div>
      <p className="text-sm text-gray-700 leading-relaxed mb-3">"{content}"</p>
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: '#E8945A' }}>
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

  const valid = testimonials?.filter(t => t?.testimonial?.trim()) || [];
  if (valid.length === 0) return null;

  return (
    <div className="bg-[#f3eef8] px-5 py-6 overflow-hidden">
      <h2 className="text-xs font-bold text-[#3B5AE6] uppercase tracking-widest mb-4">Testimonials</h2>
      <div className="space-y-3">
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} idx={index} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials
