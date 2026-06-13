import { useSelector } from "react-redux"

const TestimonialsCard = ({ content, name }) => (
  <div className="bg-white rounded-xl px-4 py-3">
    <p className="text-sm text-[#544F5A] leading-relaxed">"{content}"</p>
    <p className="font-bold text-sm text-[#3C2D4D] mt-1.5">— {name}</p>
  </div>
);

const Testimonials = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { testimonials = [] } = profileData;

  const valid = testimonials?.filter(t => t?.testimonial?.trim()) || [];
  if (valid.length === 0) return null;

  return (
    <div className="bg-[#EAE3ED] px-5 py-6">
      <h2 className="text-sm font-bold text-[#3C2D4D] uppercase tracking-wider mb-3">Testimonials</h2>
      <div className="space-y-2">
        {valid.map((item, index) => (
          <TestimonialsCard key={index} name={item?.customerName} content={item?.testimonial} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials
