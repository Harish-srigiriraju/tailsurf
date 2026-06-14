import { useSelector } from "react-redux"

const OFFSETS = [
  { ml: "ml-0", rotate: "-1deg" },
  { ml: "ml-6", rotate: "0.5deg" },
  { ml: "ml-2", rotate: "-0.5deg" },
  { ml: "ml-8", rotate: "1deg" },
  { ml: "ml-1", rotate: "-0.8deg" },
];

const TestimonialsCard = ({ content, name, idx }) => {
  const initials = name?.charAt(0)?.toUpperCase() || "?";
  const bgColors = ["#43623D", "#3B5AE6", "#8859A5", "#E8945A", "#1a5276"];
  const bg = bgColors[idx % bgColors.length];
  const offset = OFFSETS[idx % OFFSETS.length];

  return (
    <div
      className={`bg-white rounded-2xl px-5 py-4 shadow-sm hover:shadow-lg transition-all border border-white/50 ${offset.ml}`}
      style={{ transform: `rotate(${offset.rotate})`, transition: "transform 0.3s, box-shadow 0.3s" }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "rotate(0deg) scale(1.02)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = `rotate(${offset.rotate})`; }}
    >
      <div className="flex gap-0.5 mb-3">
        {[1,2,3,4,5].map(i => <span key={i} className="text-sm" style={{ color: '#3B5AE6' }}>★</span>)}
      </div>

      <p className="text-sm text-gray-700 leading-relaxed mb-3">"{content}"</p>

      <div className="flex items-center gap-2.5">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
          style={{ background: bg }}
        >
          {initials}
        </div>
        <div>
          <p className="font-bold text-sm text-gray-900">{name}</p>
          <p className="text-[10px] text-gray-400">Pet Owner</p>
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
    <div className="bg-[#3B5AE6] px-6 py-10 min-h-[320px] overflow-hidden">
      <h2 className="text-xs font-bold text-white uppercase tracking-widest mb-4">What Clients Say</h2>
      <div className="space-y-3">
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} idx={index} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials
