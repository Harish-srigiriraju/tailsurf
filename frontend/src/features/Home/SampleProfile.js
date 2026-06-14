import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";

export const SampleProfile = () => {
  const redirectPath = useUserRedirect();

  return (
    <div className="w-full px-6 sm:px-10 bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center pt-20 lg:pt-28 mb-14">
          <h2 className="font-bold text-3xl sm:text-4xl lg:text-[56px] text-gray-900 leading-tight tracking-tight">
            This is what your clients{" "}
            <span style={{ color: '#43623D' }}>will see</span>
          </h2>
          <p className="text-gray-500 text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
            A beautiful profile at petreach.io/yourname with your services, pricing, photo gallery, testimonials, and request calendar.
          </p>
        </div>

        {/* Two-phone showcase */}
        <div className="relative rounded-[40px] overflow-hidden py-16 lg:py-24 px-8" style={{ background: '#655CBC', perspective: '1200px' }}>

          {/* Corner pet photos */}
          <div className="absolute top-6 left-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(-8deg)', animation: 'float 7s ease-in-out infinite' }}>
            <img src="./images/home/pet3.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-6 right-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(6deg)', animation: 'float 8s ease-in-out infinite reverse' }}>
            <img src="./images/home/pet4.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-6 left-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(5deg)', animation: 'float 6s ease-in-out infinite 1s' }}>
            <img src="./images/home/pet1.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-6 right-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(-5deg)', animation: 'float 9s ease-in-out infinite 0.5s' }}>
            <img src="./images/home/pet2.jpg" alt="" className="w-full h-full object-cover" />
          </div>

          {/* Two phones */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-0 relative">

            {/* Phone 1 — Full hero profile */}
            <div className="relative z-10" style={{ transform: 'rotate(-6deg) translateX(30px)', animation: 'floatPhone 6s ease-in-out infinite' }}>
              <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 260, height: 480 }}>
                {/* Hero photo */}
                <div className="relative h-[55%]">
                  <img src="./images/home/sample-profile.jpg" alt="" className="w-full h-full object-cover" style={{ background: '#d5c8e8' }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                </div>
                {/* Profile info */}
                <div className="bg-white px-5 -mt-6 relative rounded-t-3xl pt-5 pb-4">
                  <h3 className="text-lg font-black text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>Sarah Reel</h3>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5 font-semibold">Dog Walker / Sitter</p>
                  <p className="text-[8px] text-gray-600 mt-2 leading-relaxed">Hi! I'm Sarah. Being a pet owner myself I know the importance of leaving your furry friends in good hands.</p>
                  <p className="text-[8px] text-gray-500 mt-2 flex items-center gap-1">📍 New York City, New York</p>
                  <div className="flex gap-1.5 mt-3">
                    <span className="w-5 h-5 rounded-full bg-[#1877F2] flex items-center justify-center text-white text-[7px] font-bold">f</span>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[7px] font-bold" style={{ background: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)' }}>◎</span>
                    <span className="w-5 h-5 rounded-full bg-black flex items-center justify-center text-white text-[7px] font-bold">♪</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone 2 — Profile sections */}
            <div className="relative z-20" style={{ transform: 'rotate(4deg) translateX(-30px) translateY(20px)', animation: 'floatPhone 6s ease-in-out infinite 1.5s' }}>
              <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 260, height: 480 }}>
                <div className="overflow-y-auto h-full" style={{ scrollbarWidth: 'none' }}>
                  {/* Header with avatar */}
                  <div className="bg-white px-4 pt-5 pb-3 flex items-start gap-3">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0" style={{ border: '2px solid #655CBC' }}>
                      <img src="./images/home/sample-profile.jpg" alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="pt-1">
                      <h3 className="text-sm font-black text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>Sarah Reel</h3>
                      <p className="text-[8px] text-[#655CBC] uppercase tracking-wider font-bold">Dog Walker / Sitter</p>
                      <p className="text-[7px] text-gray-500 mt-1 leading-relaxed">Hi! I'm Sarah. Being a pet owner myself I know the importance of leaving your furry friends in good hands.</p>
                      <p className="text-[7px] text-gray-500 mt-1">📍 New York City, NY (10024)</p>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="px-3 py-3">
                    <div className="flex gap-2">
                      {[
                        { name: "Dog Walk", price: "$25 / 30 min" },
                        { name: "Drop in Visits", price: "$100 / day" },
                        { name: "Overnight House Sta...", price: "$80 / day" },
                      ].map((s, i) => (
                        <div key={i} className="flex-1 bg-white rounded-xl p-2 border border-gray-100 shadow-sm">
                          <p className="text-[8px] font-bold text-gray-900">{s.name}</p>
                          <span className="inline-block mt-1 text-[7px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: '#655CBC' }}>{s.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonials */}
                  <div className="bg-[#f3eef8] px-3 py-3">
                    <h4 className="text-xs font-bold text-gray-800 mb-2" style={{ fontFamily: 'Georgia, serif' }}>Testimonials</h4>
                    <div className="bg-white rounded-xl px-3 py-3 shadow-sm">
                      <div className="flex gap-0.5 mb-1 justify-center">{[1,2,3,4].map(i => <span key={i} className="text-amber-400 text-xs">★</span>)}</div>
                      <p className="text-[8px] text-gray-600 text-center leading-relaxed">Hi! I'm Sarah. Being a pet owner myself I know the importance of leaving your furry friends in good hands.</p>
                    </div>
                  </div>

                  {/* Gallery */}
                  <div className="px-3 py-3">
                    <h4 className="text-xs font-bold text-gray-800 mb-2" style={{ fontFamily: 'Georgia, serif' }}>Gallery</h4>
                    <div className="flex gap-1.5">
                      {["./images/home/pet1.jpg", "./images/home/pet2.jpg", "./images/home/pet3.jpg", "./images/home/pet4.jpg"].map((src, i) => (
                        <div key={i} className="flex-1 rounded-lg overflow-hidden shadow-sm">
                          <img src={src} alt="" className="w-full h-20 object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="mt-12 pb-20 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to={redirectPath}>
            <button className="font-semibold text-gray-900 rounded-full text-base px-8 py-3.5 transition-all duration-200 transform hover:scale-[1.03] shadow-sm" style={{ background: '#C8F169' }}>
              Create your free profile
            </button>
          </Link>
          <Link to="/profile/sarah-3">
            <button className="font-semibold text-gray-900 rounded-full text-base px-8 py-3.5 border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200">
              See a sample profile →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
