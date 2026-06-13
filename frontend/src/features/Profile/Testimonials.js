import { useSelector } from "react-redux";

const TestimonialCard = ({ content, name }) => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-200">
    <div className="flex gap-1 mb-3">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className="text-yellow-400 text-lg">★</span>
      ))}
    </div>
    <p className="text-gray-600 text-sm leading-relaxed italic">"{content}"</p>
    <p className="font-semibold text-[#655CBC] text-sm mt-4">— {name}</p>
  </div>
);

const Testimonials = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { testimonials = [] } = profileData;

  const validTestimonials = testimonials?.filter(t => t?.testimonial?.trim()) || [];
  if (validTestimonials.length === 0) return null;

  return (
    <div className="bg-[#f3f0ff] w-full py-12 md:py-20 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-lg md:text-3xl font-semibold text-[#655CBC] mb-8 text-center">
          Testimonials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {validTestimonials.map((item, index) => (
            <TestimonialCard key={index} name={item?.customerName} content={item?.testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
