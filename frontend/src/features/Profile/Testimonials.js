import { useSelector } from "react-redux"

const TestimonialsCard = ({ content, name }) => (
  <div className="bg-white rounded-2xl px-5 py-4 border border-gray-100 hover:shadow-sm transition-all">
    <p className="text-sm text-gray-600 leading-relaxed">"{content}"</p>
    <div className="flex items-center gap-2 mt-3">
      <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style={{ background: '#c0705b' }}>
        {name?.charAt(0)?.toUpperCase() || "?"}
      </div>
      <p className="font-semibold text-xs text-gray-800">{name}</p>
    </div>
  </div>
);

const Testimonials = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { testimonials = [] } = profileData;

  const valid = testimonials?.filter(t => t?.testimonial?.trim()) || [];
  if (valid.length === 0) return null;

  return (
    <div className="bg-white px-5 py-5">
      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">What Clients Say</h2>
      <div className="space-y-2">
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials
