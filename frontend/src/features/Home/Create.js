import { Link, useNavigate } from "react-router-dom";
import { isAuthenticated } from "../../utils/auth";
import useUserRedirect from "../../hooks/useUserRedirect";
import { FaSignInAlt, FaUserPlus, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setBtnType } from "../../store/slice/authSlice";
import { Logo } from "../../ui/ui/Logo";


export const Create = () => {
  const redirectPath = useUserRedirect();
  const navigate = useNavigate();
  const isUserLoggedIn = isAuthenticated();
  const [menuOpen, setMenuOpen] = useState(false);
  const [username, setUsername] = useState("");
  const is_New_User = sessionStorage.getItem("isNewUser");
  const dispatch = useDispatch();

  const handleClaim = (e) => {
    e.preventDefault();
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
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {isUserLoggedIn ? (
              <>
                {is_New_User === 'true' ? (
                  <Link to='/profile/create'><button className="text-[14px] font-semibold px-6 py-2.5 rounded-full bg-[#3B5AE6] text-white hover:bg-[#2d4ac4] transition">Create Profile</button></Link>
                ) : (
                  <Link to='/dashboard'><button className="text-[14px] font-semibold px-6 py-2.5 rounded-full bg-[#3B5AE6] text-white hover:bg-[#2d4ac4] transition">Dashboard</button></Link>
                )}
              </>
            ) : (
              <>
                <Link to="/register"><button className="text-[14px] font-medium text-gray-700 px-5 py-2.5 rounded-full hover:bg-gray-100 transition" onClick={() => dispatch(setBtnType(0))}>Log in</button></Link>
                <Link to="/register"><button className="text-[14px] font-semibold px-6 py-2.5 rounded-full bg-[#3B5AE6] text-white hover:bg-[#2d4ac4] transition" onClick={() => dispatch(setBtnType(1))}>Sign up free</button></Link>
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
            {is_New_User === 'true' ? (
              <Link to='/profile/create' onClick={() => setMenuOpen(false)}><button className="flex items-center gap-2 text-white text-base rounded-full px-6 py-2.5 bg-[#3B5AE6] transition w-full">Create Profile</button></Link>
            ) : (
              <Link to='/dashboard' onClick={() => setMenuOpen(false)}><button className="flex items-center gap-2 text-white text-base rounded-full px-6 py-2.5 bg-[#3B5AE6] transition w-full">Dashboard</button></Link>
            )}
          </div>
        ) : (
          <>
            <Link to="/register"><button onClick={() => { setMenuOpen(false); dispatch(setBtnType(0)); }} className="flex items-center gap-2 text-gray-700 text-base border border-gray-200 rounded-full px-6 py-2.5 hover:bg-gray-50 transition w-full"><FaSignInAlt /> Log In</button></Link>
            <Link to="/register"><button onClick={() => { setMenuOpen(false); dispatch(setBtnType(1)); }} className="flex items-center gap-2 text-white text-base rounded-full px-6 py-2.5 bg-[#3B5AE6] transition w-full"><FaUserPlus /> Sign Up</button></Link>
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
              <span style={{ color: '#C8F169' }}>Grow your pet services business.</span>
            </h1>

            <p className="text-white/70 text-lg mt-6 max-w-lg mx-auto lg:mx-0">
              One page for your services, pricing, calendar, and invoicing. Set up in minutes, share everywhere.
            </p>

            {/* Claim input */}
            <form onSubmit={handleClaim} className="mt-8 flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center bg-white rounded-full px-5 py-3.5 flex-1 w-full shadow-sm border border-gray-200">
                <span className="text-gray-600 text-sm font-mono font-semibold whitespace-nowrap">tailsurf.com/</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ''))}
                  placeholder="yourname"
                  className="bg-transparent border-none outline-none text-gray-900 text-sm font-mono flex-1 ml-0.5 placeholder:text-gray-400 w-full"
                />
              </div>
              <button
                type="submit"
                className="whitespace-nowrap font-semibold rounded-full text-sm px-7 py-3.5 transition-all duration-200 transform hover:scale-[1.03] w-full sm:w-auto shadow-sm"
                style={{ background: '#C8F169', color: '#1a1a1a' }}
              >
                Claim your free link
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
          </div>

          {/* Right side — Phone mockup */}
          <div className="relative flex-shrink-0 hidden lg:block" style={{ width: 520, height: 580, perspective: '1200px' }}>

            {/* Single phone — profile sections */}
            <div
              className="absolute rounded-[36px] border-[6px] border-gray-800 overflow-hidden shadow-2xl"
              style={{
                width: 280,
                height: 540,
                top: 10,
                left: '50%',
                transform: 'translateX(-50%) rotateY(-6deg) rotateX(2deg)',
                transformStyle: 'preserve-3d',
                boxShadow: '20px 30px 60px rgba(0,0,0,0.35), -5px -5px 30px rgba(101,92,188,0.2)',
                animation: 'floatPhone 6s ease-in-out infinite',
              }}
            >
              <div className="overflow-y-auto h-full p-2 pt-8 flex flex-col gap-2" style={{ scrollbarWidth: 'none', background: '#655CBC' }}>
                {/* Lime card container */}
                <div className="rounded-2xl p-2 flex flex-col gap-2" style={{ background: '#d4f59f' }}>
                  {/* Contact section */}
                  <div className="rounded-xl overflow-hidden" style={{ background: '#faf8f0', border: '1.5px solid #3a4a2a', boxShadow: '2px 3px 0px #3a4a2a' }}>
                    <div className="flex flex-col items-center px-3 py-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden" style={{ boxShadow: '0 0 0 2px #655CBC' }}>
                        <img src="./images/home/sample-profile.jpg" alt="" className="w-full h-full object-cover" />
                      </div>
                      <h3 className="text-[11px] font-bold text-gray-900 mt-1.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>Sarah Reel</h3>
                      <span className="inline-block mt-0.5 text-[4px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: '#C8F169', color: '#2a3e26' }}>🐾 Day One Sitter</span>
                      <p className="text-[5px] text-gray-500 mt-0.5">New York City, New York</p>
                      <p className="text-[5px] text-gray-600 mt-1 leading-relaxed text-center">Hi! I'm Sarah. Being a pet owner myself I know the importance of leaving your furry friends in good hands.</p>
                      <div className="flex gap-2 mt-1.5">
                        <span className="text-gray-800 text-[8px]">◎</span>
                        <span className="text-gray-800 text-[8px]">f</span>
                      </div>
                      <div className="w-full mt-1.5 py-1.5 text-[6px] font-bold rounded-lg text-white text-center" style={{ background: '#655CBC' }}>Contact Sarah</div>
                    </div>
                  </div>

                  {/* Services section */}
                  <div className="rounded-xl overflow-hidden" style={{ background: '#faf8f0', border: '1.5px solid #3a4a2a', boxShadow: '2px 3px 0px #3a4a2a' }}>
                    <div className="px-2.5 py-2.5">
                      <p className="text-[5px] font-bold uppercase tracking-wider mb-1" style={{ color: '#2a4a2a' }}>Services</p>
                      {[
                        { name: "Dog Walking", price: "$25/30min", emoji: "🐕" },
                        { name: "Drop-In Visit", price: "$20/30min", emoji: "🏡" },
                        { name: "Overnight Stay", price: "$55/night", emoji: "🌙" },
                      ].map((s, i) => (
                        <div key={i} className="bg-white rounded-lg px-2 py-1.5 mb-1 last:mb-0 flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <span className="text-[9px]">{s.emoji}</span>
                            <div>
                              <span className="text-[7px] font-bold text-gray-900 block">{s.name}</span>
                              <span className="text-[5px] text-gray-500">{s.price}</span>
                            </div>
                          </div>
                          <span className="text-[4px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ background: '#655CBC' }}>Request</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonials section */}
                  <div className="rounded-xl overflow-hidden" style={{ background: '#faf8f0', border: '1.5px solid #3a4a2a', boxShadow: '2px 3px 0px #3a4a2a' }}>
                    <div className="px-2.5 py-2.5">
                      <p className="text-[5px] font-bold uppercase tracking-wider mb-1" style={{ color: '#2a4a2a' }}>Testimonials</p>
                      <div className="bg-white rounded-lg px-2 py-1.5 mb-1">
                        <div className="flex gap-0.5 mb-0.5">{[1,2,3,4,5].map(s => <span key={s} className="text-[4px] text-amber-400">★</span>)}</div>
                        <p className="text-[5px] text-gray-700">"Sarah is absolutely amazing with our dogs!"</p>
                        <p className="text-[5px] font-bold text-gray-800 mt-0.5">Emily R.</p>
                      </div>
                      <div className="bg-white rounded-lg px-2 py-1.5">
                        <div className="flex gap-0.5 mb-0.5">{[1,2,3,4,5].map(s => <span key={s} className="text-[4px] text-amber-400">★</span>)}</div>
                        <p className="text-[5px] text-gray-700">"Best pet sitter in NYC!"</p>
                        <p className="text-[5px] font-bold text-gray-800 mt-0.5">James T.</p>
                      </div>
                    </div>
                  </div>

                  {/* Gallery section */}
                  <div className="rounded-xl overflow-hidden" style={{ background: '#faf8f0', border: '1.5px solid #3a4a2a', boxShadow: '2px 3px 0px #3a4a2a' }}>
                    <div className="px-2.5 py-2.5">
                      <p className="text-[5px] font-bold uppercase tracking-wider mb-1" style={{ color: '#2a4a2a' }}>Gallery</p>
                      <div className="flex gap-1">
                        {["./images/home/pet1.jpg", "./images/home/pet2.jpg", "./images/home/pet3.jpg", "./images/home/pet4.jpg"].map((src, i) => (
                          <div key={i} className="flex-1 bg-white p-0.5 pb-1 shadow-sm">
                            <img src={src} alt="" className="w-full h-10 object-cover rounded-sm" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification badges */}
            <div className="absolute left-0 top-10 bg-white rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 z-10 hero-notif-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ background: '#C8F169' }}>🎉</div>
              <div>
                <p className="text-[10px] font-bold text-gray-900">New request!</p>
                <p className="text-[8px] text-gray-500">Emily requested Dog Walking</p>
              </div>
            </div>

            <div className="absolute right-[-60px] top-[200px] bg-white rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 z-10 hero-notif-2 hidden lg:flex">
              <div className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-sm">⭐</div>
              <div>
                <p className="text-[10px] font-bold text-gray-900">5-star review</p>
                <p className="text-[8px] text-gray-500">"Sarah is amazing!"</p>
              </div>
            </div>

            <div className="absolute left-[100px] bottom-8 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg z-10 hero-notif-3">
              <p className="text-[8px] text-gray-500 font-semibold">This month</p>
              <p className="text-xs font-bold text-gray-900">24 requests <span style={{ color: '#43623D' }}>↑ 18%</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
