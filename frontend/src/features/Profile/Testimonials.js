import { useSelector } from "react-redux"

const AVATAR_COLORS = ["#3B5AE6", "#43623D", "#E8945A", "#8859A5", "#1a5276", "#e55039", "#1DD1A1"];

const TestimonialsCard = ({ content, name, idx }) => {
  const initials = name?.charAt(0)?.toUpperCase() || "?";
  const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];

  return (
    <div className="rounded-xl px-5 py-4 border border-gray-200 hover:shadow-md transition-all" style={{ background: '#faf8f0' }}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: avatarColor }}>
            {initials}
          </div>
          <div>
            <p className="font-bold text-xs text-gray-900">{name}</p>
            <p className="text-[9px] text-gray-400">Pet Owner</p>
          </div>
        </div>
        <div className="flex gap-0.5">
          {[1,2,3,4,5].map(i => <span key={i} className="text-sm text-amber-400">★</span>)}
        </div>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed">"{content}"</p>
    </div>
  );
};

const Testimonials = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { testimonials = [] } = profileData;

  const valid = testimonials?.filter(t => t?.testimonial?.trim()) || [];
  if (valid.length === 0) return null;

  return (
    <div className="px-5 py-6 overflow-hidden">
      <h2 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#2a4a2a' }}>Testimonials</h2>
      <div className="space-y-3">
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} idx={index} />
        ))}
      </div>
      <p className="text-[11px] text-gray-500 mt-4 text-center">Testimonials are provided by the pet sitter and are not verified by Tailsurf.</p>
    </div>
  );
};

export default Testimonials
