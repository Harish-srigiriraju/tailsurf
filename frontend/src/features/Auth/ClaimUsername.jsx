import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";
import axios from "../../lib/axios";

const RESERVED_WORDS = new Set([
  "admin", "api", "platform-admin", "register", "login", "profile", "dashboard",
  "settings", "help", "support", "about", "terms", "privacy", "contact",
  "billing", "docs", "app", "www", "mail", "ftp", "staging", "dev", "test",
  "sample-profile", "forgot-password", "reset-password", "availability", "bookings"
]);

const isValidUsername = (name) => /^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/.test(name) && !RESERVED_WORDS.has(name);

const ClaimUsername = () => {
  const [username, setUsername] = useState(sessionStorage.getItem("claimedUsername") || "");
  const [checking, setChecking] = useState(false);
  const [taken, setTaken] = useState(false);
  const [formatError, setFormatError] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!username.trim() || username.length < 3) { setTaken(false); setFormatError(""); setSuggestions([]); return; }
    if (RESERVED_WORDS.has(username)) { setFormatError("This username is reserved"); setTaken(false); setSuggestions([]); return; }
    if (!/^[a-z0-9][a-z0-9._-]*[a-z0-9]$/.test(username)) { setFormatError("Only lowercase letters, numbers, dots, hyphens allowed"); setTaken(false); setSuggestions([]); return; }
    setFormatError("");
    const timer = setTimeout(async () => {
      setChecking(true);
      try {
        const res = await axios.get("/user/check-username?username=" + username);
        setTaken(res.data.taken);
        if (res.data.taken) {
          const base = username.replace(/[0-9]+$/, '');
          setSuggestions([
            base + ".pets",
            base + "petcare",
            base + "_sitter",
            base + "." + base.slice(0, 2),
          ].filter((s, i, arr) => arr.indexOf(s) === i));
        } else {
          setSuggestions([]);
        }
      } catch {
        setTaken(false);
        setSuggestions([]);
      } finally {
        setChecking(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [username]);

  const handleContinue = (e) => {
    e.preventDefault();
    if (!username.trim() || taken || formatError) return;
    sessionStorage.setItem("claimedUsername", username);
    const plan = sessionStorage.getItem("plan") || "";
    const isAlreadyPro = plan === "pro_beta_founding" || plan === "pro_trial" || plan === "pro";
    navigate(isAlreadyPro ? "/profile/create" : "/register/trial");
  };

  return (
    <div className="flex min-h-screen min-h-[100dvh] overflow-hidden">
      <div className="w-full lg:w-[55%] flex flex-col px-5 sm:px-12 lg:px-20 py-5 lg:py-8 overflow-y-auto">
        <div className="mb-3 lg:mb-8 flex-shrink-0"><Logo /></div>
        <div className="flex-1 flex items-start lg:items-center justify-center">
          <div className="w-full max-w-md text-center">
            <h1 className="font-bold text-2xl sm:text-4xl text-gray-900">Welcome to Tailsurf!</h1>
            <p className="text-gray-500 mt-3 text-sm sm:text-base">
              Choose your Tailsurf username. You can always change it later.
            </p>

            <form onSubmit={handleContinue} className="mt-8">
              <div className={`flex items-center border-2 rounded-xl px-5 py-4 text-left transition ${
                taken ? "border-red-300 ring-1 ring-red-200" : "border-gray-200 focus-within:border-[#655CBC] focus-within:ring-1 focus-within:ring-[#655CBC]/20"
              }`}>
                <span className="text-gray-700 text-sm sm:text-base font-mono font-semibold whitespace-nowrap">tailsurf.com/</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30))}
                  placeholder="username"
                  maxLength={30}
                  className="bg-transparent border-none outline-none text-gray-900 text-sm sm:text-base font-mono font-bold flex-1 ml-0.5 placeholder:text-gray-400 w-full"
                  autoFocus
                />
                {checking && <div className="w-4 h-4 border-2 border-[#655CBC] border-t-transparent rounded-full animate-spin flex-shrink-0" />}
                {!checking && username.length >= 3 && !taken && !formatError && <span className="text-green-500 text-sm flex-shrink-0">✓</span>}
              </div>

              {formatError && (
                <p className="text-xs text-red-500 font-semibold mt-2 text-left">{formatError}</p>
              )}

              {taken && !formatError && (
                <div className="mt-3 text-left">
                  <p className="text-xs text-red-500 font-semibold">This username is already taken</p>
                  <p className="text-[11px] text-gray-400 mt-1">Try one of these:</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {suggestions.map((s, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setUsername(s)}
                        className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-[#655CBC] font-medium hover:bg-[#655CBC]/5 transition"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!taken && !formatError && username.length >= 3 && !checking && (
                <p className="text-xs text-green-600 mt-2 text-left font-medium">Username available!</p>
              )}

              <button
                type="submit"
                disabled={!username.trim() || taken || checking || !!formatError}
                className="mt-6 w-full py-4 rounded-full text-base font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: username.trim() && !taken && !formatError ? '#655CBC' : '#e5e7eb', color: username.trim() && !taken && !formatError ? '#fff' : '#9ca3af' }}
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex w-[45%] fixed right-0 top-0 h-screen h-[100dvh] overflow-hidden items-center justify-center" style={{ background: '#655CBC' }}>
        <div className="absolute top-8 left-8 w-20 h-20 rounded-full" style={{ background: '#C8F169', opacity: 0.15 }} />
        <div className="absolute bottom-12 right-12 w-28 h-28 rounded-full" style={{ background: '#C8F169', opacity: 0.1 }} />
        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 w-72">
          <div className="flex items-center gap-3 mb-4">
            <img src="/images/home/sample-profile.jpg" alt="" className="w-12 h-12 rounded-full object-cover border-2 border-[#655CBC]" />
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Sarah's Pet Care</h3>
              <p className="text-gray-400 text-xs">Dog Walker / Pet Sitter</p>
            </div>
          </div>
          {["Dog Walking — $25/30min", "Drop-In Visit — $20/30min", "Overnight Stay — $55/night"].map((s, i) => (
            <div key={i} className="bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-700 text-center mb-2 border border-gray-100">{s}</div>
          ))}
          <div className="mt-2 bg-gray-50 rounded-full px-4 py-2 flex items-center justify-center">
            <span className="text-xs text-gray-400 font-mono">tailsurf.com/</span>
            <span className="text-xs text-[#655CBC] font-mono font-bold">{username || "username"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClaimUsername;
