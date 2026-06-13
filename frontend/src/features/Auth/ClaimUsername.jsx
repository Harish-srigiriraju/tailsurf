import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";

const ClaimUsername = () => {
  const [username, setUsername] = useState(sessionStorage.getItem("claimedUsername") || "");
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    sessionStorage.setItem("claimedUsername", username);
    navigate("/register/trial");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left — Form */}
      <div className="w-full lg:w-[55%] flex flex-col px-6 sm:px-12 lg:px-20 py-8">
        {/* Logo */}
        <div className="mb-8"><Logo /></div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md text-center">
            <h1 className="font-bold text-3xl sm:text-4xl text-gray-900">Welcome to Petreach!</h1>
            <p className="text-gray-500 mt-3 text-base">
              Choose your Petreach username. You can always change it later.
            </p>

            <form onSubmit={handleContinue} className="mt-10">
              <div className="flex items-center border-2 border-gray-900 rounded-full px-5 py-4 text-left">
                <span className="text-gray-700 text-base font-mono font-semibold whitespace-nowrap">petreach.io/</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ''))}
                  placeholder="yourname"
                  className="bg-transparent border-none outline-none text-gray-900 text-base font-mono font-bold flex-1 ml-0.5 placeholder:text-gray-400 w-full"
                  autoFocus
                />
              </div>

              <p className="text-gray-400 text-xs mt-3">
                By continuing, you agree to receive offers, news and updates from Petreach
              </p>

              <button
                type="submit"
                disabled={!username.trim()}
                className="mt-6 w-full py-4 rounded-full text-base font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: username.trim() ? '#1a1a1a' : '#e5e7eb', color: username.trim() ? '#fff' : '#9ca3af' }}
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Right — Visual */}
      <div className="hidden lg:flex w-[45%] relative overflow-hidden items-center justify-center" style={{ background: 'linear-gradient(135deg, #43623D 0%, #655CBC 50%, #3B5AE6 100%)' }}>
        <div className="absolute top-8 left-8 w-20 h-20 rounded-full" style={{ background: '#C8F169', opacity: 0.6 }} />
        <div className="absolute bottom-12 right-12 w-28 h-28 rounded-full" style={{ background: '#655CBC', opacity: 0.5 }} />

        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 w-72">
          <div className="flex items-center gap-3 mb-4">
            <img src="/images/home/sample-profile.jpg" alt="" className="w-12 h-12 rounded-full object-cover border-2 border-[#655CBC]" />
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Sarah's Pet Care</h3>
              <p className="text-gray-400 text-xs">Dog Walker / Pet Sitter</p>
            </div>
          </div>
          {["Dog Walking — $25/30min", "Drop-In Visit — $20/30min", "Overnight Stay — $55/night"].map((s, i) => (
            <div key={i} className="bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-700 text-center mb-2 border border-gray-100">
              {s}
            </div>
          ))}
          <div className="mt-2 bg-gray-50 rounded-full px-4 py-2 flex items-center justify-center">
            <span className="text-xs text-gray-400 font-mono">petreach.io/</span>
            <span className="text-xs text-[#655CBC] font-mono font-bold">sarahspetcare</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClaimUsername;
