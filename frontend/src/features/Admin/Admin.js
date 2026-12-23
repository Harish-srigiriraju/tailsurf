import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiUser, FiCalendar, FiClock, FiLogOut, FiBarChart2, FiChevronRight, FiCreditCard, FiTrash2, FiAlertTriangle, FiEye, FiHome, FiSettings, FiDollarSign } from "react-icons/fi";
import { Logo } from "../../ui/ui/Logo";
import { useDispatch } from "react-redux";
import { resetHomeState } from "../../store/slice/homeSliceNew";
import axios from "../../lib/axios";

const DeleteAccountButton = ({ userId }) => {
  const [step, setStep] = useState(0);
  const [confirmText, setConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  if (step === 0) {
    return (
      <button
        onClick={() => setStep(1)}
        className="flex items-center gap-2 px-3 py-2 w-full rounded-lg text-[11px] text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
      >
        <FiTrash2 className="text-xs" />
        Delete account
      </button>
    );
  }

  return (
    <div className="mx-2 mt-2">
      {step === 1 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <FiAlertTriangle className="text-red-500 text-sm" />
            <p className="text-xs font-bold text-red-700">Delete your account?</p>
          </div>
          <p className="text-[10px] text-red-600 leading-relaxed mb-3">
            This will permanently delete your profile, services, testimonials, photos, bookings, and all associated data. This action cannot be undone.
          </p>
          <div className="flex gap-2">
            <button onClick={() => setStep(2)} className="flex-1 py-1.5 text-[10px] font-bold text-white bg-red-500 rounded-lg hover:bg-red-600 transition">
              Yes, delete everything
            </button>
            <button onClick={() => setStep(0)} className="flex-1 py-1.5 text-[10px] font-semibold text-gray-500 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition">
              Cancel
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-[10px] font-bold text-red-700 mb-2">Type DELETE to confirm</p>
          <input
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
            placeholder="Type DELETE"
            className="w-full px-3 py-2 text-xs border border-red-300 rounded-lg outline-none focus:border-red-500 font-mono tracking-wider mb-2"
          />
          <div className="flex gap-2">
            <button
              onClick={async () => {
                if (confirmText !== "DELETE") return;
                setDeleting(true);
                try {
                  await axios.delete(`/api/users/${userId}`);
                  sessionStorage.clear();
                  window.location.href = "/";
                } catch (err) {
                  alert("Failed to delete account. Please contact info.tailsurf@gmail.com");
                  setDeleting(false);
                }
              }}
              disabled={confirmText !== "DELETE" || deleting}
              className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition ${
                confirmText === "DELETE" && !deleting
                  ? "text-white bg-red-500 hover:bg-red-600"
                  : "text-gray-400 bg-gray-200 cursor-not-allowed"
              }`}
            >
              {deleting ? "Deleting..." : "Permanently delete"}
            </button>
            <button onClick={() => { setStep(0); setConfirmText(""); }} className="flex-1 py-1.5 text-[10px] font-semibold text-gray-500 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Sidebar nav groups — matching Beacons structure
const navGroups = [
  {
    items: [
      { icon: <FiHome />, label: "Home", to: "/dashboard", iconBg: "#43623D", iconColor: "#fff" },
      { icon: <FiUser />, label: "Edit Profile", to: "/profile/edit", iconBg: "#FF9F43", iconColor: "#fff" },
      { icon: <FiCalendar />, label: "Calendar Requests", to: "/dashboard/bookings", iconBg: "#1DD1A1", iconColor: "#fff" },
      { icon: <FiClock />, label: "Availability", to: "/dashboard/availability", iconBg: "#54A0FF", iconColor: "#fff" },
    ]
  },
  {
    items: [
      { icon: <FiBarChart2 />, label: "Analytics", to: "/dashboard/analytics", iconBg: "#9B59B6", iconColor: "#fff" },
      { icon: <FiDollarSign />, label: "Payouts", to: "/dashboard/payouts", iconBg: "#1DD1A1", iconColor: "#fff" },
    ]
  },
  {
    items: [
      { icon: <FiCreditCard />, label: "Manage Plan", to: "/dashboard/plan", iconBg: "#E8945A", iconColor: "#fff" },
      { icon: <FiSettings />, label: "Settings", to: "/dashboard/settings", iconBg: "#6B7280", iconColor: "#fff" },
    ]
  },
];

const DashboardSidebar = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const userName = sessionStorage.getItem("userName") || "User";
  const userId = sessionStorage.getItem("userId");
  const [profile, setProfile] = React.useState(null);

  React.useEffect(() => {
    const load = async () => {
      try {
        const { getuserProfileDetails } = await import("../../services/userProfileService");
        const data = await getuserProfileDetails(userId);
        setProfile(data);
      } catch {}
    };
    if (userId) load();
  }, [userId]);

  const handleLogout = () => {
    dispatch(resetHomeState());
    sessionStorage.clear();
    window.location.href = "/";
  };

  return (
    <aside className="hidden lg:flex flex-col w-[250px] bg-white border-r border-gray-200 min-h-screen fixed left-0 top-0 z-20">
      {/* Logo — matching Beacons top-left */}
      <div className="px-5 py-4">
        <Logo />
      </div>

      {/* Nav groups */}
      <nav className="flex-1 px-3 pt-2">
        {navGroups.map((group, gi) => (
          <div key={gi} className={gi > 0 ? "mt-4 pt-4 border-t border-gray-100" : ""}>
            {group.items.map((item) => {
              const isActive = location.pathname === item.to && !item.badge;
              const handleClick = () => {};
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={handleClick}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-150 mb-1 group ${
                    isActive
                      ? "bg-[#e8f0e6] text-[#43623D] font-bold shadow-sm"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm transition-transform duration-150 group-hover:scale-110"
                    style={{ background: item.iconBg || '#f0f0f0', color: item.iconColor || '#555' }}
                  >
                    {item.icon}
                  </div>
                  <span className="flex-1">{item.label}</span>
                  <FiChevronRight className="text-gray-500 text-xs opacity-0 group-hover:opacity-100 transition" />
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom user section — matching Beacons */}
      <div className="px-3 pb-4">
        {/* User */}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#655CBC] to-[#655CBC] flex items-center justify-center text-white text-xs font-bold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-gray-900 truncate">@{(profile?.userName || userName).toLowerCase()}</p>
          </div>
        </div>

        {/* Progress bar — clickable, goes to edit profile */}
        {(() => {
          const fields = [
            profile?.bio,
            profile?.profilePhoto,
            profile?.city,
            profile?.phoneNumber,
            profile?.services?.length > 0,
            profile?.socialMediaUrls?.facebook || profile?.socialMediaUrls?.instagram || profile?.socialMediaUrls?.tiktok,
            profile?.testimonials?.length > 0,
            profile?.photoGallery?.length > 0,
          ];
          const filled = fields.filter(Boolean).length;
          const pct = Math.round((filled / fields.length) * 100);
          const barColor = pct === 100 ? '#43623D' : pct >= 60 ? '#3B5AE6' : '#FF6600';
          return (
            <Link to="/profile/edit" className="block px-3 mt-2 group">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-gray-600 group-hover:text-[#655CBC] transition">Profile completeness</span>
                <span className="text-[10px] font-bold" style={{ color: barColor }}>{pct}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: barColor }} />
              </div>
            </Link>
          );
        })()}

        {/* Plan badge — check both profile and sessionStorage */}
        {(() => {
          const plan = profile?.planType || sessionStorage.getItem("plan") || "";
          const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding";
          return isPro ? (
            <div className="mt-3 mx-2 py-2 rounded-lg text-[12px] font-bold text-[#43623D] bg-[#e8f0e6] flex items-center justify-center gap-1.5">
              <span>👑</span> PRO PLAN
            </div>
          ) : (
            <Link to="/register/billing" className="block mt-3 mx-2">
              <button className="w-full py-2 rounded-lg text-[12px] font-bold text-white bg-[#655CBC] hover:opacity-90 transition-all shadow-sm flex items-center justify-center gap-1.5">
                <span>👑</span> UPGRADE
              </button>
            </Link>
          );
        })()}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 mt-2 w-full rounded-lg text-[12px] text-gray-600 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
        >
          <FiLogOut className="text-sm" />
          Log out
        </button>

      </div>
    </aside>
  );
};

// Dashboard wrapper — used by all admin pages
export const DashboardLayout = ({ children, title, subtitle }) => {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 1024);
  React.useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  if (isMobile) {
    const userName = sessionStorage.getItem("userName") || "";
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
        <span className="text-5xl mb-5">🐾</span>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Your dashboard is on desktop</h1>
        <p className="text-sm text-gray-500 mb-2 max-w-xs">
          Your Tailsurf dashboard is designed for desktop so you can manage your business comfortably. Open <strong>tailsurf.com</strong> on your computer.
        </p>
        {userName && (
          <p className="text-sm text-gray-400 mb-1">
            Your clients can still find you on mobile at
          </p>
        )}
        {userName && (
          <button
            onClick={() => { navigator.clipboard.writeText(`https://tailsurf.com/profile/${userName.toLowerCase()}-${sessionStorage.getItem("userId")}`); alert("Link copied!"); }}
            className="text-sm font-semibold text-[#655CBC] mb-6 hover:underline"
          >
            tailsurf.com/{userName.toLowerCase()} — tap to copy
          </button>
        )}
        <div className="flex flex-col gap-3 w-full max-w-[240px]">
          <a href="/" className="text-sm font-semibold text-white bg-[#655CBC] px-6 py-3 rounded-full text-center">Back to homepage</a>
          <button onClick={() => { sessionStorage.clear(); window.location.href = "/"; }} className="text-sm font-medium text-gray-400 hover:text-red-500 transition">Log out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <DashboardSidebar />

      <div className="lg:ml-[250px]">
        {/* Page header */}
        <div className="border-b border-gray-200 px-8 py-5">
          <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>{title || "Dashboard"}</h1>
          {subtitle && <p className="text-gray-600 text-[13px] mt-0.5">{subtitle}</p>}
        </div>

        {/* Page content */}
        <div className="px-8 py-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// Main dashboard home page
const Admin = () => {
  const navigate = useNavigate();
  const userName = sessionStorage.getItem("userName") || "there";
  const userId = sessionStorage.getItem("userId") || "";
  const currentPlan = sessionStorage.getItem("plan") || "";
  const isPro = currentPlan === "pro_trial" || currentPlan === "pro" || currentPlan === "pro_beta_founding";

  const [profile, setProfile] = React.useState(null);
  const actualUsername = profile?.userName || userName;
  const profileUrl = `tailsurf.com/${actualUsername.toLowerCase()}-${userId}`;
  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { getuserProfileDetails } = await import("../../services/userProfileService");
        const data = await getuserProfileDetails(userId);
        setProfile(data);
        if (data?.planType) sessionStorage.setItem("plan", data.planType);
        const isComplete = data?.bio && data?.serviceCatalog?.length > 0 && data?.profilePhoto;
        if (!isComplete) {
          navigate("/profile/edit", { replace: true });
        }
      } catch (e) {
        console.error("Failed to load profile:", e);
      }
    };
    if (userId) fetchProfile();
  }, [userId, navigate]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const hasProfile = !!profile?.firstName;
  const hasServices = profile?.serviceCatalog?.length > 0;
  const hasPhotos = profile?.photoGallery?.length >= 4;
  const hasTestimonials = profile?.testimonials?.some(t => t?.testimonial?.trim());
  const hasSocial = !!(profile?.socialMediaUrls?.instagram || profile?.socialMediaUrls?.facebook || profile?.socialMediaUrls?.tiktok);
  const hasBio = !!profile?.bio?.trim();

  const checklist = [
    { label: "Create your profile", to: "/profile/edit", done: hasProfile },
    { label: "Add your services & pricing", to: "/profile/edit", done: hasServices },
    { label: "Upload at least 4 photos", to: "/profile/edit", done: hasPhotos },
    { label: "Add a bio to your profile", to: "/profile/edit", done: hasBio },
    { label: "Add testimonials from clients", to: "/profile/edit", done: hasTestimonials },
    { label: "Connect your social media", to: "/profile/edit", done: hasSocial },
    { label: "Set your availability", to: "/dashboard/availability", done: false },
    { label: "Share your link with clients", to: `/profile/${userName.toLowerCase()}-${userId}`, done: false },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://${profileUrl}`).then(() => {
      alert("Link copied!");
    });
  };

  return (
    <DashboardLayout title="Dashboard" subtitle="Manage your pet sitting business">
      {/* Welcome banner */}
      <div className="rounded-2xl p-6 sm:p-8 mb-6" style={{ background: '#655CBC' }}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {getGreeting()}, {userName}! 👋
            </h2>
            <p className="text-white/60 text-sm mt-1">Here's what's happening with your pet sitting business.</p>
          </div>
          <Link to={`/profile/${userName.toLowerCase()}-${userId}`} target="_blank">
            <button className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 bg-white text-[#655CBC] hover:shadow-lg">
              View my profile
            </button>
          </Link>
        </div>

        {/* Domain link bar */}
        <div className="mt-5 inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full pl-4 pr-1.5 py-1.5 gap-3">
          <div className="flex items-center gap-2">
            <span className="text-white/50 text-sm">🔗</span>
            <span className="text-white text-sm font-mono tracking-tight">{profileUrl}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopyLink}
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-all"
              title="Copy link"
            >
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" strokeWidth="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" strokeWidth="2"/></svg>
            </button>
            <a
              href={`https://${profileUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-all"
              title="Open profile"
            >
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: 'My Tailsurf', url: `https://${profileUrl}` });
                } else {
                  handleCopyLink();
                }
              }}
              className="px-4 h-8 rounded-full bg-white text-[#655CBC] text-xs font-bold hover:shadow-md transition-all"
            >
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Tools to grow — visual cards */}
      <div className="rounded-2xl border-2 border-gray-200 shadow-sm p-5 mb-6">
      <h3 className="font-bold text-gray-900 text-[15px] mb-4">Tools to grow your business</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          {
            title: "Edit Profile", desc: "Update your bio, photos, and services", to: "/profile/edit", bg: "#43623D",
            mockup: (
              <div className="bg-white rounded-xl shadow-lg p-3 w-32 transform rotate-2 group-hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#43623D]" />
                  <div><div className="w-12 h-1.5 bg-gray-200 rounded mb-1" /><div className="w-8 h-1 bg-gray-100 rounded" /></div>
                </div>
                <div className="space-y-1.5">
                  <div className="bg-gray-50 rounded-lg py-1.5 px-2 flex justify-between items-center">
                    <div className="w-10 h-1 bg-gray-200 rounded" />
                    <div className="w-6 h-3 rounded-full" style={{background: '#C8F169'}} />
                  </div>
                  <div className="bg-gray-50 rounded-lg py-1.5 px-2 flex justify-between items-center">
                    <div className="w-8 h-1 bg-gray-200 rounded" />
                    <div className="w-6 h-3 rounded-full" style={{background: '#C8F169'}} />
                  </div>
                </div>
              </div>
            ),
          },
          {
            title: "Calendar Requests", desc: "View and manage appointments", to: "/dashboard/bookings", bg: "#655CBC", proOnly: true,
            mockup: (
              <div className="bg-white rounded-xl shadow-lg p-2.5 w-32 transform -rotate-1 group-hover:rotate-0 transition-transform duration-300">
                <div className="grid grid-cols-5 gap-0.5 mb-1">
                  {[9,10,11,12,13,16,17,18,19,20].map(n => (
                    <div key={n} className={`text-center text-[6px] py-1 rounded ${n === 12 ? 'text-white font-bold' : 'bg-gray-50 text-gray-600'}`} style={n === 12 ? {background: '#C8F169', color: '#2a3e26'} : {}}>{n}</div>
                  ))}
                </div>
                <div className="bg-green-50 rounded px-1.5 py-1"><span className="text-[6px] text-green-600 font-bold">✓ 2 requested</span></div>
              </div>
            ),
          },
          {
            title: "Set Availability", desc: "Tell clients when you're free", to: "/dashboard/availability", bg: "#E8945A", proOnly: true,
            mockup: (
              <div className="bg-white rounded-xl shadow-lg p-2.5 w-32 transform rotate-1 group-hover:rotate-0 transition-transform duration-300">
                {['Mon','Tue','Wed'].map(d => (
                  <div key={d} className="flex items-center justify-between py-1 border-b border-gray-50 last:border-0">
                    <span className="text-[7px] font-medium text-gray-500">{d}</span>
                    <div className="flex gap-0.5"><div className="w-6 h-2 rounded-full" style={{background:'#C8F169'}} /><div className="w-4 h-2 rounded-full bg-gray-100" /></div>
                  </div>
                ))}
              </div>
            ),
          },
          {
            title: "View Analytics", desc: "Track views, requests, and revenue", to: "/dashboard/analytics", bg: "#C8F169", proOnly: true,
            mockup: (
              <div className="bg-white rounded-xl shadow-lg p-2.5 w-32 transform -rotate-2 group-hover:rotate-0 transition-transform duration-300">
                <div className="flex items-end gap-0.5 h-10 px-1">
                  {[3,5,4,7,6,8,5].map((h,i) => (
                    <div key={i} className="flex-1 rounded-t" style={{height:`${h*12}%`, background: i===5 ? '#43623D' : '#e8f0e6'}} />
                  ))}
                </div>
                <div className="mt-1 text-center"><span className="text-[7px] font-bold text-gray-600">142 views</span></div>
              </div>
            ),
          },
        ].map((tool) => (
          <Link key={tool.title} to={tool.to} className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group bg-white relative">
            {tool.proOnly && !isPro && (
              <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-[#655CBC] shadow-sm">PRO</span>
            )}
            <div className="h-32 flex items-center justify-center" style={{ background: tool.bg }}>
              {tool.mockup}
            </div>
            <div className="p-4 border-t border-gray-100">
              <h4 className="font-bold text-gray-900 text-[14px] mb-1">{tool.title}</h4>
              <p className="text-gray-500 text-[12px] leading-relaxed">{tool.desc}</p>
            </div>
          </Link>
        ))}
      </div>
      </div>

      {/* Two column: Checklist + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Getting started — visual checklist */}
        <div className="rounded-2xl border-2 border-gray-200 shadow-sm overflow-hidden bg-white">
          <div className="px-5 pt-5 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-[15px]">Getting started</h3>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ background: '#e8f0e6', color: '#43623D' }}>{checklist.filter(c => c.done).length} of {checklist.length}</span>
          </div>
          <div className="px-3 pb-3">
            {checklist.map((item, i) => (
              <Link key={i} to={item.to} className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-all group">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                  item.done
                    ? 'bg-[#43623D] text-white'
                    : 'bg-gray-100 text-gray-600 group-hover:bg-[#e8f0e6] group-hover:text-[#43623D]'
                }`}>
                  {item.done ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : (
                    <span className="text-[11px] font-bold">{i + 1}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-[13px] font-medium ${item.done ? 'text-gray-600 line-through' : 'text-gray-800'}`}>{item.label}</span>
                </div>
                {!item.done && <FiChevronRight className="text-gray-500 text-sm group-hover:text-[#43623D] group-hover:translate-x-0.5 transition-all" />}
              </Link>
            ))}
          </div>
          <div className="px-5 pb-4">
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.round((checklist.filter(c => c.done).length / checklist.length) * 100)}%`, background: '#43623D' }} />
            </div>
          </div>
        </div>

        {/* Activity / Overview — Linktree style */}
        <div className="rounded-2xl border-2 border-gray-200 shadow-sm overflow-hidden bg-white">
          <div className="px-5 pt-5 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-[15px]">Tailsurf activity</h3>
            <Link to="/dashboard/analytics" className="text-[12px] font-semibold hover:underline transition" style={{ color: '#655CBC' }}>
              View analytics →
            </Link>
          </div>
          {/* Stat cards row */}
          <div className="px-5 grid grid-cols-3 gap-3 mb-4">
            {[
              { label: "Views", value: "0", icon: <FiEye className="text-sm" />, bg: "#1DD1A1", color: "#fff" },
              { label: "Calendar Requests", value: "0", icon: <FiCalendar className="text-sm" />, bg: "#9B59B6", color: "#fff" },
              { label: "Revenue", value: "$0", icon: <FiBarChart2 className="text-sm" />, bg: "#54A0FF", color: "#fff" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl p-3 text-center" style={{ background: stat.bg }}>
                <div className="hidden">
                  {stat.icon}
                </div>
                <p className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-[10px] font-medium" style={{ color: stat.color, opacity: 0.6 }}>{stat.label}</p>
              </div>
            ))}
          </div>
          {/* Empty activity state */}
          <div className="px-5 pb-5">
            <div className="bg-gray-50 rounded-xl py-8 flex flex-col items-center justify-center text-center">
              <div className="text-3xl mb-3">📊</div>
              <p className="text-sm font-medium text-gray-600">No activity yet</p>
              <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Share your link to start getting views and requests</p>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback row */}
      <div className="mt-6 flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-gray-200 shadow-sm bg-white">
        <span className="text-lg">💡</span>
        <div className="flex-1">
          <p className="text-[13px] font-medium text-gray-700">Got ideas?</p>
          <p className="text-[11px] text-gray-600">We're listening! <a href="mailto:info.tailsurf@gmail.com" className="underline hover:text-[#43623D] transition">Share feedback</a></p>
        </div>
      </div>

    </DashboardLayout>
  );
};

export default Admin;
