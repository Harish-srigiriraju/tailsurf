const colors = ['#43623D', '#3B5AE6', '#655CBC', '#FF6600'];

const TestimonialCard = ({ name, role, description, image, color }) => {
  return (
    <div className="rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col" style={{ background: color }}>
      {/* Top — quote */}
      <div className="p-6 flex-1">
        <div className="flex gap-0.5 mb-3">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-yellow-300 text-sm">★</span>
          ))}
        </div>
        <p className={`text-sm leading-relaxed ${color === '#C8F169' ? 'text-gray-800' : 'text-white/90'}`}>
          "{description}"
        </p>
      </div>
      {/* Bottom — author */}
      <div className={`px-6 pb-5 flex items-center gap-3 ${color === '#C8F169' ? 'text-gray-800' : 'text-white'}`}>
        <img src={image} alt={name} className="w-10 h-10 rounded-full object-cover border-2 border-white/30 flex-shrink-0" />
        <div>
          <h4 className="font-bold text-sm">{name}</h4>
          <p className={`text-xs ${color === '#C8F169' ? 'text-gray-600' : 'text-white/60'}`}>{role}</p>
        </div>
      </div>
    </div>
  );
};

export const Other = () => {
  const testimonials = [
    {
      name: "Luna M.",
      role: "Dog Walker, Austin TX",
      description: "I set up my profile in 10 minutes and got my first request the same week. Clients love how easy it is to schedule.",
      image: "./images/home/testimonial1.jpg",
    },
    {
      name: "Marcus T.",
      role: "Pet Sitter, Brooklyn NY",
      description: "I doubled my requests in the first month. Having a real profile page gave me the credibility I was missing.",
      image: "./images/home/testimonial2.jpg",
    },
    {
      name: "Sarah K.",
      role: "Cat & Dog Sitter, Portland OR",
      description: "I used to be shy and awkward asking for money. Now automated invoices I send to customers makes it smooth, and I get paid faster.",
      image: "./images/home/testimonial3.jpg",
    },
    {
      name: "James R.",
      role: "Dog Boarder, Denver CO",
      description: "The calendar is a game changer. I don't have to text my customers each month announcing my availability or unnecessary travel plans.",
      image: "./images/home/testimonial4.jpg",
    },
  ];

  return (
    <div className="w-full py-12 lg:py-28 px-6 sm:px-10 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-8 lg:mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#655CBC] mb-4">Testimonials</span>
          <h2 className="font-bold text-3xl lg:text-5xl text-gray-900 tracking-tight">
            Trusted by Pet Sitters
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((item, index) => (
            <TestimonialCard
              key={index}
              name={item.name}
              role={item.role}
              description={item.description}
              image={item.image}
              color={colors[index % colors.length]}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
