import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";

const features = [
  {
    title: "Share your services",
    desc: "Create a professional profile page with your bio, photos, service catalog, and pricing. Clients can find you, trust you, and reach out, all from one beautiful page.",
    bg: "#C8F169",
    textColor: "#2a3e26",
    descColor: "rgba(42,62,38,0.7)",
    cta: "Create your profile",
    mockup: (
      <div className="relative w-48 mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-3 transform rotate-2">
          <div className="bg-[#43623D] rounded-xl h-16 flex items-end p-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/30" />
              <div><div className="w-16 h-2 bg-white/60 rounded" /><div className="w-10 h-1.5 bg-white/30 rounded mt-1" /></div>
            </div>
          </div>
          <div className="mt-2 space-y-1.5 px-1">
            <div className="bg-gray-50 rounded-lg py-2 px-3 flex justify-between items-center">
              <span className="text-[8px] font-bold text-gray-700">Dog Walking</span>
              <span className="text-[7px] font-bold px-2 py-0.5 rounded-full" style={{ background: '#C8F169', color: '#2a3e26' }}>$25</span>
            </div>
            <div className="bg-gray-50 rounded-lg py-2 px-3 flex justify-between items-center">
              <span className="text-[8px] font-bold text-gray-700">Pet Sitting</span>
              <span className="text-[7px] font-bold px-2 py-0.5 rounded-full" style={{ background: '#C8F169', color: '#2a3e26' }}>$40</span>
            </div>
          </div>
        </div>
        <div className="absolute -right-4 top-4 bg-white rounded-xl shadow-lg px-3 py-2 transform rotate-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs">⭐</span>
            <span className="text-[9px] font-bold text-gray-700">5.0</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Receive client requests",
    desc: "Clients pick an open slot and send you a request directly, no more back-and-forth texting. Your calendar syncs automatically so you never get double-booked.",
    bg: "#43623D",
    textColor: "#ffffff",
    descColor: "rgba(255,255,255,0.7)",
    cta: "Set up calendar and get requests",
    mockup: (
      <div className="relative w-48 mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 transform -rotate-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] font-bold text-gray-700">June 2026</span>
            <div className="flex gap-1">
              <span className="text-gray-300 text-[10px]">‹</span>
              <span className="text-gray-300 text-[10px]">›</span>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {['Mon','Tue','Wed','Thu','Fri'].map(d => (
              <div key={d} className="text-center text-[7px] text-gray-400 font-medium">{d}</div>
            ))}
            {[9,10,11,12,13,16,17,18,19,20].map(n => (
              <div key={n} className={`text-center text-[8px] py-1.5 rounded-lg font-bold ${n === 12 ? 'text-white' : 'text-gray-600 bg-gray-50'}`} style={n === 12 ? { background: '#C8F169', color: '#2a3e26' } : {}}>
                {n}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -left-3 bottom-2 bg-white rounded-xl shadow-lg px-3 py-2 transform -rotate-3">
          <span className="text-[8px] font-bold text-green-600">✓ Requested!</span>
        </div>
      </div>
    ),
  },
  {
    title: "Get paid faster",
    desc: "Generate professional invoices in one click after every visit. Send them directly to your clients and track who's paid. No more chasing payments.",
    bg: "#655CBC",
    textColor: "#ffffff",
    descColor: "rgba(255,255,255,0.7)",
    cta: "Start invoicing",
    mockup: (
      <div className="relative w-48 mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 transform rotate-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] font-bold text-gray-700">Invoice #001</span>
            <span className="text-[8px] font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">Paid</span>
          </div>
          <div className="space-y-2 mb-3">
            <div className="flex justify-between text-[8px]">
              <span className="text-gray-500">Dog Walking (2hrs)</span>
              <span className="font-bold text-gray-700">$50</span>
            </div>
            <div className="flex justify-between text-[8px]">
              <span className="text-gray-500">Drop-in Visit</span>
              <span className="font-bold text-gray-700">$20</span>
            </div>
            <div className="h-px bg-gray-100" />
            <div className="flex justify-between text-[9px]">
              <span className="font-bold text-gray-700">Total</span>
              <span className="font-bold text-gray-900">$70</span>
            </div>
          </div>
        </div>
        <div className="absolute -right-3 top-6 bg-white rounded-xl shadow-lg px-3 py-2 transform rotate-3">
          <span className="text-[8px] font-bold text-gray-500">💰 $1.2k this month</span>
        </div>
      </div>
    ),
  },
];

export const Earn = () => {
  const redirectPath = useUserRedirect();

  return (
    <div id="features" className="w-full py-12 lg:py-28 px-6 sm:px-10" style={{ background: '#F8F9FA' }}>
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-10 lg:mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#655CBC] mb-4">Features</span>
          <h2 className="font-bold text-3xl sm:text-4xl lg:text-[48px] text-gray-900 tracking-tight leading-tight">
            Everything you need to{" "}
            <span style={{ color: '#43623D' }}>grow</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col" style={{ background: f.bg }}>
              {/* Mockup area */}
              <div className="pt-8 pb-4 px-6">
                {f.mockup}
              </div>
              {/* Text content */}
              <div className="px-6 pb-6 flex-1 flex flex-col">
                <h3 className="font-bold text-xl mb-2" style={{ color: f.textColor }}>{f.title}</h3>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: f.descColor }}>{f.desc}</p>
                <Link to={redirectPath}>
                  <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white text-gray-900 hover:shadow-md hover:scale-105 transition-all duration-200">
                    {f.cta}
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
