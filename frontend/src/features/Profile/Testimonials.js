import { useSelector } from "react-redux"

const TestimonialsCard = ({ content, name, idx }) => {
  const initials = name?.charAt(0)?.toUpperCase() || "?";
  const bgColors = ["#43623D", "#2471a3", "#8859A5", "#c0705b", "#1a5276"];
  const bg = bgColors[idx % bgColors.length];

  return (
    <div className="bg-white rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-all border border-gray-100 relative overflow-hidden">
      <div className="flex items-start justify-between mb-3">
        <div className="flex gap-0.5">
          {[1,2,3,4,5].map(i => <span key={i} className="text-sm" style={{ color: '#43623D' }}>★</span>)}
        </div>
        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white" style={{ background: '#43623D' }}>
          Testimonial
        </span>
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
    <div className="bg-[#e8f0e6] px-5 py-6">
      <h2 className="text-xs font-bold text-[#43623D] uppercase tracking-widest mb-4">What Clients Say</h2>
      <div className="space-y-3">
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} idx={index} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials
