const sitters = [
  { name: "Luna M.", role: "Dog Walker", city: "Austin, TX", img: "./images/home/testimonial1.jpg" },
  { name: "Marcus T.", role: "Pet Sitter", city: "Brooklyn, NY", img: "./images/home/testimonial2.jpg" },
  { name: "Sarah K.", role: "Cat Sitter", city: "Portland, OR", img: "./images/home/testimonial3.jpg" },
  { name: "James R.", role: "Dog Boarder", city: "Denver, CO", img: "./images/home/testimonial4.jpg" },
  { name: "Priya S.", role: "Dog Walker", city: "Seattle, WA", img: "./images/home/sample-profile.jpg" },
  { name: "Alex C.", role: "Pet Sitter", city: "Miami, FL", img: "./images/home/testimonial1.jpg" },
  { name: "Jordan P.", role: "Cat Sitter", city: "Chicago, IL", img: "./images/home/testimonial2.jpg" },
  { name: "Mia W.", role: "Dog Walker", city: "Nashville, TN", img: "./images/home/testimonial3.jpg" },
];

const MiniCard = ({ sitter }) => (
  <div className="flex-shrink-0 w-64 rounded-[20px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white">
    <div className="h-20" style={{ background: sitter.color || '#655CBC' }} />
    <div className="px-5 pb-5 -mt-8">
      <img src={sitter.img} alt={sitter.name} className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-sm" />
      <h4 className="font-bold text-gray-900 text-base mt-2">{sitter.name}</h4>
      <p className="text-gray-400 text-xs">{sitter.role}</p>
      <p className="text-gray-300 text-[10px] mt-0.5">{sitter.city}</p>
      <div className="flex gap-0.5 mt-2">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-yellow-400 text-xs">&#9733;</span>
        ))}
      </div>
    </div>
  </div>
);

// Assign colors to sitters
const colors = ['#655CBC', '#43623D', '#3B5AE6', '#655CBC', '#43623D', '#3B5AE6', '#655CBC', '#43623D'];
sitters.forEach((s, i) => { s.color = colors[i % colors.length]; });

export const Service = () => {
  const doubled = [...sitters, ...sitters];

  return (
    <div className="w-full py-16 lg:py-24 overflow-hidden" style={{ background: '#F3F0E8' }}>
      <div className="text-center mb-10 px-6">
        <h2 className="font-bold text-3xl sm:text-4xl lg:text-[48px] text-gray-900 tracking-tight">
          Trusted by{" "}
          <span style={{ color: '#43623D' }}>pet sitters</span>
        </h2>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #F3F0E8, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #F3F0E8, transparent)' }} />

        <div className="marquee-track flex gap-6 py-4">
          {doubled.map((s, i) => (
            <MiniCard key={i} sitter={s} />
          ))}
        </div>
      </div>
    </div>
  );
};
