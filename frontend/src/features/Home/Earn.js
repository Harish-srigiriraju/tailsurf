import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";
import { useEffect, useRef, useState } from "react";

const PhoneMockup = ({ children, className = "" }) => (
  <div className={`relative mx-auto ${className}`} style={{ width: 280, height: 560 }}>
    <div
      className="absolute inset-0 rounded-[40px] border-[6px] border-gray-800 overflow-hidden shadow-2xl bg-white"
      style={{ boxShadow: '20px 30px 60px rgba(0,0,0,0.25)' }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-gray-800 rounded-b-2xl z-10" />
      <div className="pt-8 h-full overflow-hidden" style={{ scrollbarWidth: 'none' }}>
        {children}
      </div>
    </div>
  </div>
);

const FeatureSection = ({ feature, index, redirectPath }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const isReversed = index % 2 === 1;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="py-16 lg:py-24">
      <div className={`max-w-[1100px] mx-auto px-6 sm:px-10 flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-20`}>
        {/* Text side */}
        <div
          className={`flex-1 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {feature.pills.map((pill, i) => (
              <span key={i} className="text-xs font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full border border-gray-300 text-gray-600">
                {pill}
              </span>
            ))}
          </div>
          <h3 className="font-bold text-2xl sm:text-3xl lg:text-[40px] text-gray-900 leading-tight tracking-tight mb-4">
            {feature.title}
          </h3>
          <p className="text-gray-500 text-base sm:text-lg leading-relaxed mb-6 max-w-lg">
            {feature.desc}
          </p>
          <Link to={redirectPath}>
            <button className="font-semibold rounded-full text-sm px-7 py-3 transition-all duration-200 hover:scale-[1.03] hover:shadow-md" style={{ background: '#43623D', color: '#fff' }}>
              {feature.cta} →
            </button>
          </Link>
        </div>

        {/* Phone side */}
        <div
          className={`flex-shrink-0 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <PhoneMockup>
            {feature.mockup}
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
};

const features = [
  {
    title: "Your page, built in minutes.",
    desc: "Create a beautiful profile with your services, pricing, photo gallery, and testimonials. Share one link everywhere — Instagram, Google, texts, business cards.",
    pills: ["PROFILE", "SERVICES", "TESTIMONIALS"],
    cta: "Create your page",
    mockup: (
      <div style={{ background: '#655CBC' }} className="h-full flex flex-col">
        <div className="relative" style={{ height: 100 }}>
          <img src="./images/home/sample-profile.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 25%, #655CBC)' }} />
        </div>
        <div className="flex flex-col items-center -mt-2 relative z-10 px-4">
          <h3 className="text-[14px] font-extrabold text-white">Sarah Reel</h3>
          <p className="text-[8px] text-white/70 mt-0.5">Dog Walker & Pet Sitter · NYC</p>
          <div className="flex gap-2.5 mt-1.5">
            <span className="text-white/80 text-[9px]">◎</span>
            <span className="text-white/80 text-[9px]">♪</span>
            <span className="text-white/80 text-[9px]">✉</span>
          </div>
        </div>
        <div className="mx-2.5 mt-3 rounded-xl overflow-hidden flex-1 flex flex-col" style={{ background: '#d4f59f' }}>
          <div className="px-3 pt-3 pb-2">
            <div className="w-full py-[6px] text-[8px] font-extrabold rounded-lg text-white text-center" style={{ background: '#43623D' }}>Contact Sarah</div>
          </div>
          <div className="px-3 pb-2">
            <p className="text-[6px] font-bold uppercase tracking-wider mb-1" style={{ color: '#2a4a2a' }}>Services</p>
            {[
              { name: "Dog Walking", price: "$25/30min", emoji: "🐕" },
              { name: "Drop-In Visit", price: "$20/visit", emoji: "🏡" },
              { name: "Overnight Stay", price: "$55/night", emoji: "🌙" },
            ].map((s, i) => (
              <div key={i} className="rounded-lg px-2 py-[5px] mb-[3px] flex items-center justify-between" style={{ background: 'rgba(255,255,255,0.7)' }}>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px]">{s.emoji}</span>
                  <div>
                    <span className="text-[8px] font-bold text-gray-900 block leading-tight">{s.name}</span>
                    <span className="text-[5px] text-gray-500">{s.price}</span>
                  </div>
                </div>
                <span className="text-[5px] font-bold px-2 py-[2px] rounded-full text-white" style={{ background: '#655CBC' }}>Request</span>
              </div>
            ))}
          </div>
          <div className="px-3 pb-2">
            <p className="text-[6px] font-bold uppercase tracking-wider mb-1" style={{ color: '#2a4a2a' }}>Testimonials</p>
            <div className="flex gap-1">
              <div className="flex-1 rounded-lg px-2 py-[5px]" style={{ background: 'rgba(255,255,255,0.7)' }}>
                <div className="flex gap-[1px]">{[1,2,3,4,5].map(s => <span key={s} className="text-[5px] text-amber-400">★</span>)}</div>
                <p className="text-[5px] text-gray-700 leading-tight mt-0.5">"Amazing with our dogs!"</p>
                <p className="text-[4px] font-bold text-gray-900 mt-0.5">Emily R.</p>
              </div>
              <div className="flex-1 rounded-lg px-2 py-[5px]" style={{ background: 'rgba(255,255,255,0.7)' }}>
                <div className="flex gap-[1px]">{[1,2,3,4,5].map(s => <span key={s} className="text-[5px] text-amber-400">★</span>)}</div>
                <p className="text-[5px] text-gray-700 leading-tight mt-0.5">"Best sitter in NYC!"</p>
                <p className="text-[4px] font-bold text-gray-900 mt-0.5">James T.</p>
              </div>
            </div>
          </div>
          <div className="px-3 pb-3 flex-1 flex flex-col">
            <p className="text-[6px] font-bold uppercase tracking-wider mb-1" style={{ color: '#2a4a2a' }}>Gallery</p>
            <div className="grid grid-cols-4 gap-1 flex-1">
              {["./images/home/pet1.jpg", "./images/home/pet2.jpg", "./images/home/pet3.jpg", "./images/home/pet4.jpg"].map((src, i) => (
                <div key={i} className="rounded-md overflow-hidden">
                  <img src={src} alt="" className="w-full h-full object-cover" style={{ minHeight: 32 }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Clients book directly from your calendar.",
    desc: "Set your availability, and clients pick an open slot and send a request. No more back-and-forth texting. You approve, they're confirmed.",
    pills: ["CALENDAR", "REQUESTS", "AVAILABILITY"],
    cta: "Set up your calendar",
    mockup: (
      <div className="h-full bg-white px-4 pt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] text-gray-400 font-semibold">SARAH'S AVAILABILITY</p>
            <p className="text-[14px] font-bold text-gray-900">January 2027</p>
          </div>
          <div className="flex gap-1.5">
            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500">‹</span>
            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500">›</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-3">
          {['S','M','T','W','T','F','S'].map((d,i) => (
            <div key={i} className="text-center text-[8px] text-gray-400 font-semibold py-1">{d}</div>
          ))}
          {[null,null,null,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31].map((n, i) => (
            <div key={i} className={`text-center text-[9px] py-1.5 rounded-lg font-semibold ${
              !n ? '' : n === 8 || n === 15 || n === 22 ? 'text-white' : [5,6,12,13,19,20,26,27].includes(n) ? 'text-gray-300' : 'text-gray-600'
            }`} style={n === 8 || n === 15 || n === 22 ? { background: '#C8F169', color: '#2a3e26' } : {}}>
              {n || ''}
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-3">
          <p className="text-[9px] font-bold text-gray-900 mb-2">Available slots — Jan 8</p>
          {["9:00 AM – 11:00 AM", "2:00 PM – 4:00 PM", "5:00 PM – 7:00 PM"].map((slot, i) => (
            <div key={i} className="flex items-center justify-between py-2 px-3 rounded-xl mb-1.5 bg-gray-50">
              <span className="text-[9px] font-semibold text-gray-700">{slot}</span>
              <span className="text-[7px] font-bold px-3 py-1 rounded-full text-white" style={{ background: '#655CBC' }}>Book</span>
            </div>
          ))}
        </div>
        <div className="mt-3 bg-green-50 rounded-xl p-3 border border-green-200">
          <div className="flex items-center gap-2">
            <span className="text-sm">✅</span>
            <div>
              <p className="text-[9px] font-bold text-green-800">Request sent!</p>
              <p className="text-[7px] text-green-600">Sarah will confirm your slot soon</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Professional invoices in one click.",
    desc: "Generate and send branded invoices after every job. Track who's paid and who hasn't. No more chasing payments over text.",
    pills: ["INVOICING", "PAYMENTS", "TRACKING"],
    cta: "Start invoicing",
    mockup: (
      <div className="h-full bg-white px-4 pt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] text-gray-400 font-semibold">INVOICE</p>
            <p className="text-[14px] font-bold text-gray-900">#INV-2027-001</p>
          </div>
          <span className="text-[8px] font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">Paid</span>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img src="./images/home/sample-profile.jpg" alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-900">Sarah Reel</p>
              <p className="text-[7px] text-gray-500">Pet Care Professional</p>
            </div>
          </div>
          <p className="text-[8px] text-gray-500">Bill to: <span className="font-semibold text-gray-700">Emily Richardson</span></p>
          <p className="text-[7px] text-gray-400">Jan 8, 2027</p>
        </div>
        <div className="space-y-0 mb-3">
          {[
            { item: "Dog Walking (2 hrs)", price: "$50.00" },
            { item: "Drop-In Visit", price: "$20.00" },
            { item: "Overnight Stay", price: "$55.00" },
          ].map((row, i) => (
            <div key={i} className="flex justify-between py-2.5 px-1 border-b border-gray-100 last:border-0">
              <span className="text-[9px] text-gray-600">{row.item}</span>
              <span className="text-[9px] font-bold text-gray-900">{row.price}</span>
            </div>
          ))}
        </div>
        <div className="rounded-xl p-3 mb-3" style={{ background: '#655CBC' }}>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-white">Total</span>
            <span className="text-[16px] font-extrabold text-white">$125.00</span>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 bg-gray-50 rounded-xl p-2.5 text-center">
            <p className="text-[7px] text-gray-400 font-semibold">THIS MONTH</p>
            <p className="text-[13px] font-bold text-gray-900">$1,240</p>
            <p className="text-[7px] font-semibold text-green-500">↑ 18%</p>
          </div>
          <div className="flex-1 bg-gray-50 rounded-xl p-2.5 text-center">
            <p className="text-[7px] text-gray-400 font-semibold">INVOICES</p>
            <p className="text-[13px] font-bold text-gray-900">12</p>
            <p className="text-[7px] font-semibold text-green-500">3 pending</p>
          </div>
        </div>
      </div>
    ),
  },
];

export const Earn = () => {
  const redirectPath = useUserRedirect();

  return (
    <div id="features" className="w-full bg-white">
      {/* Section header */}
      <div className="text-center pt-16 lg:pt-28 pb-4 px-6">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#655CBC] mb-4">Features</span>
        <h2 className="font-bold text-3xl sm:text-4xl lg:text-[48px] text-gray-900 tracking-tight leading-tight">
          Everything you need to grow{" "}
          <span style={{ color: '#43623D' }}>your pet care business</span>
        </h2>
      </div>

      {/* Feature sections */}
      {features.map((feature, index) => (
        <FeatureSection key={index} feature={feature} index={index} redirectPath={redirectPath} />
      ))}
    </div>
  );
};
