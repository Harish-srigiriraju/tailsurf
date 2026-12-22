import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";

export const SampleProfile = () => {
  const redirectPath = useUserRedirect();

  return (
    <div className="w-full px-6 sm:px-10 bg-white">
      <style>{`
        @keyframes cardFloat1 {
          0%, 100% { transform: rotateY(-10deg) rotateX(4deg) rotateZ(-2deg) translateY(0px); }
          50% { transform: rotateY(-10deg) rotateX(4deg) rotateZ(-2deg) translateY(-16px); }
        }
        @keyframes cardFloat2 {
          0%, 100% { transform: rotateY(6deg) rotateX(-2deg) rotateZ(3deg) translateY(0px); }
          50% { transform: rotateY(6deg) rotateX(-2deg) rotateZ(3deg) translateY(-12px); }
        }
        @keyframes cardFloat3 {
          0%, 100% { transform: rotateY(-5deg) rotateX(3deg) rotateZ(2deg) translateY(0px); }
          50% { transform: rotateY(-5deg) rotateX(3deg) rotateZ(2deg) translateY(-10px); }
        }
        @keyframes cardFloat4 {
          0%, 100% { transform: rotateY(8deg) rotateX(-4deg) rotateZ(-2deg) translateY(0px); }
          50% { transform: rotateY(8deg) rotateX(-4deg) rotateZ(-2deg) translateY(-14px); }
        }
        @keyframes iconBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes petBob {
          0%, 100% { transform: rotate(var(--rot)) translateY(0px) scale(1); }
          50% { transform: rotate(var(--rot)) translateY(-10px) scale(1.03); }
        }
      `}</style>

      <div className="max-w-[1100px] mx-auto">
        <div className="text-center pt-12 lg:pt-28 mb-8 lg:mb-14">
          <h2 className="font-bold text-3xl sm:text-4xl lg:text-[56px] text-gray-900 leading-tight tracking-tight">
            This is what your clients{" "}
            <span style={{ color: '#43623D' }}>will see</span>
          </h2>
          <p className="text-gray-500 text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
            A beautiful page at tailsurf.com/yourname with your services, pricing, photo gallery, testimonials, and request calendar.
          </p>
        </div>

        {/* 3D Floating Cards Showcase */}
        <div className="relative rounded-[24px] sm:rounded-[40px] overflow-hidden px-4 sm:px-8" style={{ background: '#655CBC', perspective: '1200px', paddingTop: 60, paddingBottom: 60 }}>

          {/* Pet photos in four corners */}
          <div className="absolute top-6 left-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(-8deg)', animation: 'cardFloat3 7s ease-in-out infinite' }}>
            <img src="./images/home/pet1.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-6 right-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(6deg)', animation: 'cardFloat1 8s ease-in-out infinite 0.5s' }}>
            <img src="./images/home/pet2.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-6 left-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(5deg)', animation: 'cardFloat4 6.5s ease-in-out infinite 1s' }}>
            <img src="./images/home/pet3.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-6 right-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(-5deg)', animation: 'cardFloat2 7.5s ease-in-out infinite 1.5s' }}>
            <img src="./images/home/pet4.jpg" alt="" className="w-full h-full object-cover" />
          </div>

          {/* Cards layout — centered flex with absolute positioned cards */}
          <div className="relative mx-auto hidden lg:block" style={{ height: 560, maxWidth: 860, transformStyle: 'preserve-3d' }}>

            {/* CARD 1: Main Profile Card — tall, center-left, slight tilt */}
            <div
              className="absolute rounded-3xl overflow-hidden shadow-2xl bg-white"
              style={{
                width: 250,
                left: 40,
                top: 20,
                zIndex: 4,
                animation: 'cardFloat1 6s ease-in-out infinite',
                boxShadow: '20px 30px 60px rgba(0,0,0,0.35)',
              }}
            >
              <div className="relative h-40">
                <img src="./images/home/sample-profile.jpg" alt="" className="w-full h-full object-cover" style={{ background: '#d5c8e8' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              </div>
              <div className="px-4 -mt-4 relative pb-4 pt-2">
                <h3 className="text-base font-black text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>Sarah Reel</h3>
                <span className="inline-block mt-0.5 text-[7px] font-bold px-2 py-0.5 rounded-full" style={{ background: '#C8F169', color: '#2a3e26' }}>🐾 Day One Sitter</span>
                <p className="text-[9px] text-gray-600 mt-1.5 leading-relaxed">Hi! I'm Sarah. Being a pet owner myself I know the importance of leaving your furry friends in good hands.</p>
                <p className="text-[8px] text-gray-500 mt-1">📍 New York City, NY</p>
                <div className="flex items-stretch gap-1 mt-2.5">
                  <div className="flex-1 py-2 text-[9px] font-bold rounded-lg text-white text-center" style={{ background: '#3B5AE6' }}>Contact Sarah</div>
                  <div className="w-8 rounded-lg bg-[#3B5AE6]/10 flex items-center justify-center text-xs text-[#3B5AE6]">✈</div>
                </div>
                <div className="flex justify-center gap-1.5 mt-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#1877F2] flex items-center justify-center text-white text-[9px] font-bold">f</span>
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold" style={{ background: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)' }}>◎</span>
                  <span className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-[9px] font-bold">♪</span>
                </div>
              </div>
            </div>

            {/* CARD 2: Services Card — right side, tilted opposite */}
            <div
              className="absolute rounded-3xl overflow-hidden shadow-2xl"
              style={{
                width: 230,
                right: 60,
                top: 0,
                zIndex: 3,
                animation: 'cardFloat2 7s ease-in-out infinite 0.5s',
                boxShadow: '15px 25px 50px rgba(0,0,0,0.3)',
                background: 'linear-gradient(180deg, #d5c8e8 0%, #e8b4c8 50%, #d5c8e8 100%)',
              }}
            >
              <div className="px-4 py-4">
                <p className="text-[9px] text-gray-800 font-bold uppercase tracking-wider mb-2.5">Services</p>
                {[
                  { name: "Dog Walking", price: "$25/30min", emoji: "🐕" },
                  { name: "Drop-In Visit", price: "$20/30min", emoji: "🏡" },
                  { name: "Overnight Stay", price: "$55/night", emoji: "🌙" },
                ].map((s, i) => (
                  <div key={i} className="bg-white rounded-xl px-3 py-2 mb-1.5 last:mb-0 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">{s.emoji}</span>
                      <div>
                        <span className="text-[11px] font-bold text-gray-900 block">{s.name}</span>
                        <span className="text-[8px] text-gray-500">{s.price}</span>
                      </div>
                    </div>
                    <span className="text-[7px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: '#3B5AE6' }}>Request</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CARD 3: Testimonial Card — bottom center-right, tilted */}
            <div
              className="absolute rounded-2xl overflow-hidden shadow-2xl bg-[#f3eef8]"
              style={{
                width: 240,
                right: 40,
                bottom: 0,
                zIndex: 5,
                animation: 'cardFloat3 5.5s ease-in-out infinite 1s',
                boxShadow: '12px 20px 40px rgba(0,0,0,0.25)',
              }}
            >
              <div className="px-3.5 py-3.5">
                <p className="text-[9px] text-gray-800 font-bold uppercase tracking-wider mb-2">Testimonials</p>
                <div className="bg-white rounded-xl px-3 py-2.5 shadow-sm mb-1.5">
                  <div className="flex gap-0.5 mb-0.5">{[1,2,3,4,5].map(s => <span key={s} className="text-[10px] text-amber-400">★</span>)}</div>
                  <p className="text-[9px] text-gray-700 leading-relaxed">"Sarah is absolutely amazing with our dogs!"</p>
                  <p className="text-[9px] font-bold text-gray-800 mt-0.5">Emily R.</p>
                </div>
                <div className="bg-white rounded-xl px-3 py-2.5 shadow-sm">
                  <div className="flex gap-0.5 mb-0.5">{[1,2,3,4,5].map(s => <span key={s} className="text-[10px] text-amber-400">★</span>)}</div>
                  <p className="text-[9px] text-gray-700 leading-relaxed">"Best pet sitter in NYC. Highly recommend!"</p>
                  <p className="text-[9px] font-bold text-gray-800 mt-0.5">James T.</p>
                </div>
              </div>
            </div>

            {/* CARD 4: Gallery Card — polaroid style matching actual profile */}
            <div
              className="absolute rounded-2xl overflow-hidden shadow-2xl"
              style={{
                width: 340,
                left: 60,
                bottom: -10,
                zIndex: 5,
                animation: 'cardFloat4 6.5s ease-in-out infinite 1.5s',
                boxShadow: '12px 20px 40px rgba(0,0,0,0.25)',
                background: 'linear-gradient(135deg, #f0a0b0 0%, #e8a0c0 30%, #d0a0d8 60%, #b8a0e8 100%)',
              }}
            >
              <div className="px-4 py-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[9px] text-white font-bold uppercase tracking-widest">Gallery</p>
                  <div className="flex gap-1">
                    <span className="w-5 h-5 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-600 text-[8px]">‹</span>
                    <span className="w-5 h-5 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-600 text-[8px]">›</span>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  {["./images/home/corner1.jpg", "./images/home/corner2.jpg", "./images/home/corner3.jpg", "./images/home/corner4.jpg"].map((src, i) => (
                    <div key={i} className="flex-shrink-0 bg-white p-1 pb-3 shadow-md hover:shadow-xl transition-shadow" style={{ width: 72 }}>
                      <img src={src} alt="" className="w-full h-24 object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating social icons — right edge */}
            <div className="absolute flex flex-col gap-3 z-10" style={{ right: -10, top: '45%', transform: 'translateY(-50%)' }}>
              {[
                { bg: '#1877F2', icon: 'f' },
                { bg: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)', icon: '◎' },
                { bg: '#010101', icon: '♪' },
              ].map((s, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg border-2 border-white/30"
                  style={{ background: s.bg, animation: `iconBob 4s ease-in-out infinite ${i * 0.4}s` }}
                >
                  {s.icon}
                </div>
              ))}
            </div>


          </div>

          {/* Mobile fallback — single column of cards */}
          <div className="lg:hidden flex flex-col items-center gap-4">
            {/* Profile card */}
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-white w-full max-w-[300px]" style={{ transform: 'rotate(-2deg)' }}>
              <div className="relative h-40">
                <img src="./images/home/sample-profile.jpg" alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              </div>
              <div className="px-4 -mt-4 relative pb-4 pt-2">
                <h3 className="text-base font-black text-gray-900">Sarah Reel</h3>
                <p className="text-[9px] text-gray-600 mt-1 leading-relaxed">Hi! I'm Sarah. Being a pet owner myself I know the importance of leaving your furry friends in good hands.</p>
                <div className="mt-2 py-2 text-[9px] font-bold rounded-lg text-white text-center" style={{ background: '#3B5AE6' }}>Contact Sarah</div>
              </div>
            </div>
            {/* Services card */}
            <div className="rounded-3xl overflow-hidden shadow-2xl w-full max-w-[300px]" style={{ background: 'linear-gradient(180deg, #d5c8e8, #e8b4c8)', transform: 'rotate(2deg)' }}>
              <div className="px-4 py-4">
                <p className="text-[9px] text-gray-800 font-bold uppercase tracking-wider mb-2">Services</p>
                {[
                  { name: "Dog Walking", price: "$25/30min", emoji: "🐕" },
                  { name: "Drop-In Visit", price: "$20/30min", emoji: "🏡" },
                  { name: "Overnight Stay", price: "$55/night", emoji: "🌙" },
                ].map((s, i) => (
                  <div key={i} className="bg-white rounded-xl px-3 py-2 mb-1.5 last:mb-0 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">{s.emoji}</span>
                      <span className="text-[11px] font-bold text-gray-900">{s.name}</span>
                    </div>
                    <span className="text-[7px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: '#3B5AE6' }}>Request</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* CTA buttons */}
        <div className="mt-8 lg:mt-12 pb-12 lg:pb-20 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link to={redirectPath}>
            <button className="font-semibold text-gray-900 rounded-full text-base px-8 py-3.5 transition-all duration-200 transform hover:scale-[1.03] shadow-sm" style={{ background: '#C8F169' }}>
              Create your free profile
            </button>
          </Link>
          <Link to="/profile/sample-profile">
            <button className="font-semibold text-gray-900 rounded-full text-base px-8 py-3.5 border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200">
              See a sample profile →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
