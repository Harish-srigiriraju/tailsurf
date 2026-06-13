import { useSelector } from "react-redux"

const TestimonialsCard = ({ content, name, idx }) => {
  const accents = ["#9c6bc4", "#7c4dbd", "#b388d9", "#6a3fa0"];
  const accent = accents[idx % accents.length];

  return (
    <div className="bg-white rounded-2xl px-5 py-4 border border-purple-100 hover:shadow-md transition-all">
      <div className="flex gap-1 mb-2">
        {[1,2,3,4,5].map(i => <span key={i} style={{ color: accent }} className="text-sm">★</span>)}
      </div>
      <p className="text-sm text-[#544F5A] leading-relaxed">"{content}"</p>
      <div className="flex items-center gap-2 mt-3">
        <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style={{ background: accent }}>
          {name?.charAt(0)?.toUpperCase() || "?"}
        </div>
        <p className="font-bold text-xs text-[#3C2D4D]">{name}</p>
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
    <div className="bg-[#ddd5ee] px-5 py-6">
      <h2 className="text-xs font-bold text-[#6a3fa0] uppercase tracking-widest mb-4">What Clients Say</h2>
      <div className="space-y-2.5">
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} idx={index} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials
