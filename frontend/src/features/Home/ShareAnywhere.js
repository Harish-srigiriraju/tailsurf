import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";
import { FaInstagram, FaFacebookF, FaGoogle } from "react-icons/fa";
import { FiMessageCircle, FiCreditCard } from "react-icons/fi";

const platforms = [
  { icon: <FaInstagram className="text-2xl" />, name: "Instagram Bio", color: "#E1306C", bg: "#FCE4EC" },
  { icon: <FaFacebookF className="text-xl" />, name: "Facebook Page", color: "#1877F2", bg: "#E3F2FD" },
  { icon: <FiMessageCircle className="text-xl" />, name: "Text to Clients", color: "#43E97B", bg: "#E8F5E9" },
  { icon: <FaGoogle className="text-xl" />, name: "Google Business Profile", color: "#EA4335", bg: "#FBE9E7" },
  { icon: <FiCreditCard className="text-xl" />, name: "Business Card", color: "#655CBC", bg: "#EEEAFF" },
];

export const ShareAnywhere = () => {
  const redirectPath = useUserRedirect();

  return (
    <div className="w-full py-20 lg:py-28 px-6 sm:px-10" style={{ background: '#FF6600' }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left text */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] tracking-tight" style={{ color: '#FFFFFF' }}>
              Share your Petreach anywhere you like!
            </h2>
            <p className="mt-6 text-lg leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Add your petreach.io link to your Instagram bio, Facebook page, Google Business profile, or text it directly to clients. One link, everywhere.
            </p>
            <Link to={redirectPath}>
              <button className="mt-8 font-semibold rounded-full text-base px-8 py-3.5 transition-all duration-200 transform hover:scale-[1.03]" style={{ background: '#C8F169', color: '#2a3e26' }}>
                Get started for free
              </button>
            </Link>
          </div>

          {/* Right — stacked platform cards */}
          <div className="relative flex-shrink-0 w-full max-w-[320px] sm:max-w-sm lg:max-w-md mx-auto lg:mx-0">
            <div className="relative">
              {platforms.map((p, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 sm:gap-4 bg-white rounded-2xl px-4 sm:px-5 py-3 sm:py-4 shadow-lg mb-3 transition-all duration-300 hover:translate-x-2 hover:shadow-xl cursor-default"
                  style={{
                    transform: `translateX(${i * 8}px)`,
                  }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: p.bg, color: p.color }}>
                    {p.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
                    <p className="text-gray-400 text-xs font-mono">petreach.io/yourname</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
