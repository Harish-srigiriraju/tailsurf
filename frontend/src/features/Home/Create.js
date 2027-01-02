import { Link, useNavigate } from "react-router-dom";
import { isAuthenticated } from "../../utils/auth";
import useUserRedirect from "../../hooks/useUserRedirect";
import { FaSignInAlt, FaUserPlus, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { setBtnType } from "../../store/slice/authSlice";
import { Logo } from "../../ui/ui/Logo";


export const Create = () => {
  const redirectPath = useUserRedirect();
  const navigate = useNavigate();
  const isUserLoggedIn = isAuthenticated();
  const [menuOpen, setMenuOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [stickyUsername, setStickyUsername] = useState("");
  const [showSticky, setShowSticky] = useState(false);
  const heroFormRef = useRef(null);
  const is_New_User = sessionStorage.getItem("isNewUser");
  const dispatch = useDispatch();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (heroFormRef.current) observer.observe(heroFormRef.current);
    return () => observer.disconnect();
  }, []);

  const handleClaim = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    if (isUserLoggedIn) {
      if (is_New_User === 'true') {
        navigate("/register/username");
      } else {
        navigate("/dashboard");
      }
    } else {
      navigate(`/register?username=${encodeURIComponent(username)}`);
    }
  };

  return (
    <div className="w-full relative overflow-hidden" style={{ background: '#43623D' }}>
      {/* Navbar — floating pill inside hero like Linktree */}
      <div className="relative z-20 max-w-[1300px] mx-auto px-4 sm:px-8 pt-5">
        <nav className="flex items-center justify-between bg-white rounded-full px-4 sm:px-7 py-2.5 shadow-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          <div className="flex items-center gap-8 sm:gap-10">
            <Logo size="lg" linkTo={null} />
            <div className="hidden lg:flex items-center gap-7">
              <a href="#features" className="text-[15px] font-medium text-gray-900 hover:text-gray-500 transition">Features</a>
              <a href="#pricing" className="text-[15px] font-medium text-gray-900 hover:text-gray-500 transition">Pricing</a>
              <a href="/blog" className="text-[15px] font-medium text-gray-900 hover:text-gray-500 transition">Blog</a>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {isUserLoggedIn ? (
              <Link to='/dashboard'><button className="text-[14px] font-semibold px-6 py-2.5 rounded-full bg-[#655CBC] text-white hover:bg-[#574faa] transition">Dashboard</button></Link>
            ) : (
              <>
                <Link to="/register"><button className="text-[14px] font-medium text-gray-700 px-5 py-2.5 rounded-full hover:bg-gray-100 transition" onClick={() => dispatch(setBtnType(0))}>Log in</button></Link>
                <Link to="/register"><button className="text-[14px] font-semibold px-6 py-2.5 rounded-full bg-[#655CBC] text-white hover:bg-[#574faa] transition" onClick={() => dispatch(setBtnType(1))}>Sign up free</button></Link>
              </>
            )}
          </div>

          <button className="lg:hidden text-gray-700 text-xl" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm transition-opacity duration-300 z-30 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} onClick={() => setMenuOpen(false)} />
      <div className={`fixed top-0 right-0 w-3/4 max-w-[320px] h-full bg-white p-6 flex flex-col gap-4 transform transition-transform duration-500 ease-in-out z-40 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="text-gray-900 text-xl font-semibold mb-4">Menu</div>
        {isUserLoggedIn ? (
          <div className="flex flex-col gap-3">
            <Link to='/dashboard' onClick={() => setMenuOpen(false)}><button className="flex items-center gap-2 text-white text-base rounded-full px-6 py-2.5 bg-[#655CBC] transition w-full">Dashboard</button></Link>
          </div>
        ) : (
          <>
            <Link to="/register"><button onClick={() => { setMenuOpen(false); dispatch(setBtnType(0)); }} className="flex items-center gap-2 text-gray-700 text-base border border-gray-200 rounded-full px-6 py-2.5 hover:bg-gray-50 transition w-full"><FaSignInAlt /> Log In</button></Link>
            <Link to="/register"><button onClick={() => { setMenuOpen(false); dispatch(setBtnType(1)); }} className="flex items-center gap-2 text-white text-base rounded-full px-6 py-2.5 bg-[#655CBC] transition w-full"><FaUserPlus /> Sign Up</button></Link>
          </>
        )}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1300px] mx-auto px-6 sm:px-10 pt-8 sm:pt-12 pb-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-8">
          {/* Left side */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-white text-3xl sm:text-5xl lg:text-[64px] font-bold leading-[1.05] tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
              Get your own page.{" "}
              <span style={{ color: '#C8F169' }}>Grow your pet care business.</span>
            </h1>

            <p className="text-white/70 text-lg mt-6 max-w-lg mx-auto lg:mx-0">
              Build your page for dog walking, boarding, pet sitting, drop-in visits and more. Set up in minutes.
            </p>

            {/* Claim input */}
            <form ref={heroFormRef} onSubmit={handleClaim} className="mt-8 flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center bg-white rounded-full px-5 py-3.5 flex-1 w-full shadow-sm border border-gray-200">
                <span className="text-gray-600 text-sm font-mono font-semibold whitespace-nowrap">tailsurf.com/</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30))}
                  placeholder="username"
                  maxLength={30}
                  className="bg-transparent border-none outline-none text-gray-900 text-sm font-mono flex-1 ml-0.5 placeholder:text-gray-400 w-full"
                />
              </div>
              <button
                type="submit"
                className="whitespace-nowrap font-semibold rounded-full text-sm px-7 py-3.5 transition-all duration-200 transform hover:scale-[1.03] w-full sm:w-auto shadow-sm"
                style={{ background: '#C8F169', color: '#1a1a1a' }}
              >
                Claim your page
              </button>
            </form>

            {/* Social proof */}
            <div className="flex items-center gap-3 mt-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <span style={{ color: '#C8F169' }} className="text-sm">&#10003;</span>
                <span className="text-white/80 text-sm">Trusted by pet sitters everywhere</span>
                <div className="flex -space-x-1.5 ml-1">
                  {[1, 2, 3, 4].map((n) => (
                    <img key={n} src={`./images/home/testimonial${n}.jpg`} alt="" className="w-6 h-6 rounded-full border border-white/30 object-cover" />
                  ))}
                </div>
              </div>
            </div>

            {/* Service categories */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-8 justify-center lg:justify-start">
              {[
                { name: "Dog Walking", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="7" r="2"/><path d="M7 11c-1.5.5-2.5 2-2.5 3.5V17h2l1-2.5"/><path d="M11 11c1.5.5 2.5 2 2.5 3.5V17h-2l-1-2.5"/><circle cx="17" cy="10" r="1.5"/><path d="M17 12v2l1.5 3M17 14l-1.5 3"/></svg> },
                { name: "Boarding", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 11l9-6 9 6"/><rect x="5" y="11" width="14" height="10" rx="1"/><rect x="9" y="15" width="4" height="6"/></svg> },
                { name: "Drop-In Visits", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 11l9-6 9 6"/><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M10 16h2"/><path d="M19 7V4h-3"/><path d="M19 4l-4 4"/></svg> },
                { name: "House Sitting", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 11l9-6 9 6"/><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M17 4a3 3 0 010 4"/><path d="M19 3a5 5 0 010 6"/></svg> },
                { name: "Day Care", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="10" r="4"/><path d="M12 4V3M12 18v-1M6 10H5M19 10h1M7.8 5.8L7 5M16.2 5.8l.8-.8"/></svg> },
                { name: "Training", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="8" r="2.5"/><path d="M6 18v-2c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5v2"/><path d="M16 9l2 2 4-4"/></svg> },
              ].map((s) => (
                <div key={s.name} className="flex items-center gap-1.5 text-white/60">
                  <span className="text-white/50">{s.icon}</span>
                  <span className="text-xs font-medium">{s.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side — Phone mockup */}
          <div className="relative flex-shrink-0 hidden lg:block" style={{ width: 480, height: 520, perspective: '1200px' }}>

            {/* Single phone — profile */}
            <div
              className="absolute rounded-[36px] border-[6px] border-gray-800 overflow-hidden shadow-2xl"
              style={{
                width: 270,
                height: 460,
                top: 0,
                left: '50%',
                transform: 'translateX(-50%) rotateY(-6deg) rotateX(2deg)',
                transformStyle: 'preserve-3d',
                boxShadow: '20px 30px 60px rgba(0,0,0,0.35), -5px -5px 30px rgba(101,92,188,0.2)',
                animation: 'floatPhone 6s ease-in-out infinite',
              }}
            >
              <div className="overflow-hidden h-full" style={{ scrollbarWidth: 'none', background: '#655CBC' }}>
                {/* Hero photo — fills top like Beacons */}
                <div className="relative" style={{ height: 120 }}>
                  <img src="./images/home/sample-profile.jpg" alt="Sample pet sitter profile on tailsurf" className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, #655CBC)' }} />
                </div>

                {/* Name + social overlay */}
                <div className="flex flex-col items-center -mt-3 relative z-10 px-3">
                  <h3 className="text-[14px] font-extrabold text-white" style={{ fontFamily: "'DM Sans', sans-serif", textShadow: '0 1px 8px rgba(0,0,0,0.3)' }}>Sarah Reel</h3>
                  <p className="text-[6px] text-white/70 mt-[1px]">Dog Walker & Pet Sitter · NYC</p>
                  <div className="flex gap-2 mt-1">
                    <span className="text-white/80 text-[8px]">◎</span>
                    <span className="text-white/80 text-[8px]">♪</span>
                    <span className="text-white/80 text-[8px]">f</span>
                    <span className="text-white/80 text-[8px]">✉</span>
                  </div>
                </div>

                {/* Lime card with sections */}
                <div className="mx-1.5 mt-2 rounded-xl overflow-hidden" style={{ background: '#d4f59f' }}>
                  {/* Contact button */}
                  <div className="px-2 pt-2 pb-1">
                    <div className="w-full py-[5px] text-[7px] font-extrabold rounded-lg text-white text-center" style={{ background: '#43623D' }}>Contact Sarah</div>
                  </div>

                  {/* Services — no gaps, dense */}
                  <div className="px-2 pb-1">
                    <p className="text-[5px] font-bold uppercase tracking-wider mb-[3px]" style={{ color: '#2a4a2a' }}>Services</p>
                    {[
                      { name: "Dog Walking", price: "$25/30min", emoji: "🐕" },
                      { name: "Drop-In Visit", price: "$20/visit", emoji: "🏡" },
                      { name: "Overnight Stay", price: "$55/night", emoji: "🌙" },
                    ].map((s, i) => (
                      <div key={i} className="rounded-md px-1.5 py-[4px] mb-[2px] last:mb-0 flex items-center justify-between" style={{ background: 'rgba(255,255,255,0.7)' }}>
                        <div className="flex items-center gap-1">
                          <span className="text-[8px]">{s.emoji}</span>
                          <div>
                            <span className="text-[6px] font-bold text-gray-900 block leading-tight">{s.name}</span>
                            <span className="text-[4px] text-gray-500">{s.price}</span>
                          </div>
                        </div>
                        <span className="text-[4px] font-bold px-1.5 py-[2px] rounded-full text-white" style={{ background: '#655CBC' }}>Request</span>
                      </div>
                    ))}
                  </div>

                  {/* Testimonials */}
                  <div className="px-2 pb-1">
                    <p className="text-[5px] font-bold uppercase tracking-wider mb-[3px]" style={{ color: '#2a4a2a' }}>Testimonials</p>
                    <div className="flex gap-[3px]">
                      <div className="flex-1 rounded-md px-1.5 py-[4px]" style={{ background: 'rgba(255,255,255,0.7)' }}>
                        <div className="flex gap-[1px]">{[1,2,3,4,5].map(s => <span key={s} className="text-[4px] text-amber-400">★</span>)}</div>
                        <p className="text-[4px] text-gray-700 leading-tight mt-[1px]">"Amazing with our dogs!"</p>
                        <p className="text-[4px] font-bold text-gray-900">Emily R.</p>
                      </div>
                      <div className="flex-1 rounded-md px-1.5 py-[4px]" style={{ background: 'rgba(255,255,255,0.7)' }}>
                        <div className="flex gap-[1px]">{[1,2,3,4,5].map(s => <span key={s} className="text-[4px] text-amber-400">★</span>)}</div>
                        <p className="text-[4px] text-gray-700 leading-tight mt-[1px]">"Best sitter in NYC!"</p>
                        <p className="text-[4px] font-bold text-gray-900">James T.</p>
                      </div>
                    </div>
                  </div>

                  {/* Gallery — 2x2 grid, edge to edge */}
                  <div className="px-2 pb-2">
                    <p className="text-[5px] font-bold uppercase tracking-wider mb-[3px]" style={{ color: '#2a4a2a' }}>Gallery</p>
                    <div className="grid grid-cols-4 gap-[2px]">
                      {["./images/home/pet1.jpg", "./images/home/pet2.jpg", "./images/home/pet3.jpg", "./images/home/pet4.jpg"].map((src, i) => (
                        <div key={i} className="rounded-md overflow-hidden">
                          <img src={src} alt="" className="w-full h-9 object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification badges */}
            <div className="absolute left-[-10px] top-16 bg-white rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 z-10 hero-notif-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ background: '#C8F169' }}>🎉</div>
              <div>
                <p className="text-[10px] font-bold text-gray-900">New request!</p>
                <p className="text-[8px] text-gray-500">Emily requested Dog Walking</p>
              </div>
            </div>

            <div className="absolute right-[-50px] top-[220px] bg-white rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 z-10 hero-notif-2 hidden lg:flex">
              <div className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-sm">⭐</div>
              <div>
                <p className="text-[10px] font-bold text-gray-900">5-star review</p>
                <p className="text-[8px] text-gray-500">"Sarah is amazing!"</p>
              </div>
            </div>

            <div className="absolute left-[80px] bottom-0 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg z-10 hero-notif-3">
              <p className="text-[8px] text-gray-500 font-semibold">This month</p>
              <p className="text-xs font-bold text-gray-900">24 requests <span style={{ color: '#43623D' }}>↑ 18%</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA bar */}
      {!isUserLoggedIn && (
        <div
          className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ${
            showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate(`/register?username=${encodeURIComponent(stickyUsername)}`);
              }}
              className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3"
            >
              <div className="flex items-center bg-white rounded-full px-4 py-3 flex-1 border border-gray-200 shadow-sm">
                <span className="text-gray-600 text-sm font-mono font-semibold whitespace-nowrap">tailsurf.com/</span>
                <input
                  type="text"
                  value={stickyUsername}
                  onChange={(e) => setStickyUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ''))}
                  placeholder="yourname"
                  className="bg-transparent border-none outline-none text-gray-900 text-sm font-mono flex-1 ml-0.5 placeholder:text-gray-400 w-full"
                />
              </div>
              <button
                type="submit"
                className="whitespace-nowrap font-bold rounded-full text-sm px-6 py-3 transition-all duration-200 hover:scale-[1.03] shadow-sm"
                style={{ background: '#C8F169', color: '#1a1a1a' }}
              >
                Claim your page
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
