import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiUser, FiCalendar, FiClock, FiLogOut, FiBarChart2, FiChevronRight, FiCreditCard, FiTrash2, FiAlertTriangle, FiEye, FiHome, FiSettings, FiDollarSign, FiUsers, FiFileText } from "react-icons/fi";
import axios from "../../lib/axios";
import { Logo } from "../../ui/ui/Logo";
import { toastr } from "../../utils/toastr";
import { useDispatch } from "react-redux";
import { resetHomeState } from "../../store/slice/homeSliceNew";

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
                  toastr.error("Couldn't delete your account. Please email info.tailsurf@gmail.com");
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

const navGroups = [
  {
    items: [
      { icon: <FiHome />, label: "Home", to: "/dashboard", color: "#43623D", bg: "#e8f0e6" },
      { icon: <FiUser />, label: "Edit Profile", to: "/profile/edit", color: "#E8945A", bg: "#fef3e8" },
      { icon: <FiCalendar />, label: "Calendar Requests", to: "/dashboard/bookings", color: "#655CBC", bg: "#f0edf8", proOnly: true },
      { icon: <FiUsers />, label: "Clients & Pets", to: "/dashboard/clients", color: "#E8945A", bg: "#fef3e8", proOnly: true },
      { icon: <FiFileText />, label: "Report Cards", to: "/dashboard/reports", color: "#43623D", bg: "#e8f0e6", proOnly: true },
      { icon: <FiClock />, label: "Availability", to: "/dashboard/availability", color: "#3B5AE6", bg: "#e8ecfd", proOnly: true },
    ]
  },
  {
    items: [
      { icon: <FiBarChart2 />, label: "Analytics", to: "/dashboard/analytics", color: "#9B59B6", bg: "#f3ecf6", proOnly: true },
      { icon: <FiDollarSign />, label: "Payouts", to: "/dashboard/payouts", color: "#43623D", bg: "#e8f0e6", proOnly: true },
    ]
  },
  {
    items: [
      { icon: <FiSettings />, label: "Settings", to: "/dashboard/settings", color: "#6B7280", bg: "#f3f4f6" },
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
    <aside className="hidden lg:flex flex-col w-[250px] bg-white border-r border-gray-100 min-h-screen fixed left-0 top-0 z-20">
      <div className="px-5 py-4 border-b border-gray-100">
        <Logo />
      </div>

      <nav className="flex-1 px-3 pt-4">
        {(() => {
          const plan = profile?.planType || sessionStorage.getItem("plan") || "";
          const userIsPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding";
          return navGroups.map((group, gi) => (
            <div key={gi} className={gi > 0 ? "mt-5 pt-5 border-t border-gray-100" : ""}>
              {group.items.map((item) => {
                const isActive = location.pathname === item.to;
                const locked = item.proOnly && !userIsPro;
                if (locked) {
                  return (
                    <Link
                      key={item.label}
                      to="/register/billing"
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] transition-all duration-150 mb-0.5 text-gray-400 hover:bg-gray-50"
                    >
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs bg-gray-100 text-gray-400">
                        {item.icon}
                      </div>
                      <span className="flex-1">{item.label}</span>
                      <span className="text-[9px] font-bold text-[#655CBC] bg-purple-50 px-1.5 py-0.5 rounded">PRO</span>
                    </Link>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] transition-all duration-150 mb-0.5 ${
                      isActive
                        ? "bg-gray-100 text-gray-900 font-semibold"
                        : "text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs"
                      style={{ background: item.bg, color: item.color }}
                    >
                      {item.icon}
                    </div>
                    <span className="flex-1">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ));
        })()}
      </nav>

      <div className="px-3 pb-4">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg">
          <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center text-white text-[11px] font-semibold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-gray-900 truncate">@{(profile?.userName || userName).toLowerCase()}</p>
          </div>
        </div>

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
          return (
            <Link to="/profile/edit" className="block px-3 mt-2 group">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] text-gray-400 group-hover:text-gray-600 transition">Profile completeness</span>
                <span className="text-[11px] font-semibold text-gray-900">{pct}%</span>
              </div>
              <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: '#43623D' }} />
              </div>
            </Link>
          );
        })()}

        {(() => {
          const plan = profile?.planType || sessionStorage.getItem("plan") || "";
          const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding";
          return isPro ? (
            <div className="mt-3 mx-2 py-2.5 rounded-xl text-[12px] font-bold text-[#43623D] bg-[#e8f0e6] flex items-center justify-center gap-1.5">
              <span>👑</span> Pro Plan
            </div>
          ) : (
            <Link to="/register/billing" className="block mt-3 mx-2">
              <button className="w-full py-2.5 rounded-xl text-[12px] font-bold text-white bg-[#655CBC] hover:bg-[#574faa] transition-all shadow-sm flex items-center justify-center gap-1.5">
                <span>✨</span> Upgrade to Pro
              </button>
            </Link>
          );
        })()}

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 mt-2 w-full rounded-lg text-[12px] text-gray-500 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
        >
          <FiLogOut className="text-sm" />
          Log out
        </button>

      </div>
    </aside>
  );
};

export const DashboardLayout = ({ children, title, subtitle }) => {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 1024);
  React.useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  if (isMobile) {
    const userName = sessionStorage.getItem("userName") || "";
    const profileUsername = sessionStorage.getItem("claimedUsername") || userName;
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#43623D]/10 flex items-center justify-center mb-5">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#43623D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18"/></svg>
        </div>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Open on your computer</h1>
        <p className="text-sm text-gray-500 mb-6 max-w-xs leading-relaxed">
          The dashboard works best on a larger screen. Open <strong>tailsurf.com</strong> on your laptop or desktop to manage your page.
        </p>

        {profileUsername && (
          <div className="bg-gray-50 rounded-2xl p-4 mb-6 w-full max-w-[280px]">
            <p className="text-xs text-gray-400 mb-2">Your page is live at</p>
            <button
              onClick={() => { navigator.clipboard.writeText(`https://www.tailsurf.com/${profileUsername.toLowerCase()}`); toastr.success("Link copied!"); }}
              className="text-sm font-bold text-[#43623D] hover:underline"
            >
              tailsurf.com/{profileUsername.toLowerCase()}
            </button>
            <p className="text-[10px] text-gray-400 mt-1">Tap to copy</p>
          </div>
        )}

        <div className="flex flex-col gap-3 w-full max-w-[240px]">
          {profileUsername && (
            <a href={`/${profileUsername.toLowerCase()}`} className="text-sm font-semibold text-white px-6 py-3 rounded-xl text-center" style={{ background: '#43623D' }}>View my page</a>
          )}
          <a href="/" className="text-sm font-semibold text-gray-700 bg-gray-100 px-6 py-3 rounded-xl text-center">Home</a>
          <button onClick={() => { sessionStorage.clear(); window.location.href = "/"; }} className="text-sm font-medium text-gray-400 hover:text-gray-900 transition mt-1">Log out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', Inter, sans-serif" }}>
      <DashboardSidebar />

      <div className="lg:ml-[250px]">
        <div className="px-10 pt-8 pb-2">
          <h1 className="text-[28px] font-bold text-gray-900 tracking-tight">{title || "Dashboard"}</h1>
          {subtitle && <p className="text-[15px] text-gray-500 mt-1 font-normal">{subtitle}</p>}
        </div>

        <div className="px-10 py-6">
          {children}
        </div>
      </div>
    </div>
  );
};

const TodaysSchedule = ({ userId, isPro }) => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToday = async () => {
      if (!userId) return;
      try {
        const today = new Date().toISOString();
        const res = await axios.get(`/api/schedule/user/${userId}/by-date?date=${today}`);
        const appointed = (res.data || []).filter(s => s.status === "APPOINTED" || s.status === "AVAILABLE");
        appointed.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
        setSlots(appointed);
      } catch {}
      setLoading(false);
    };
    fetchToday();
  }, [userId]);

  const appointedSlots = slots.filter(s => s.status === "APPOINTED");

  if (!isPro) {
    return (
      <div className="rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
        <h3 className="text-[15px] font-semibold text-gray-900 mb-4">Today's Schedule</h3>
        <div className="bg-gray-50 rounded-xl py-8 text-center">
          <p className="text-[14px] text-gray-500">Upgrade to Pro to see your daily schedule</p>
          <Link to="/register/billing" className="text-[13px] font-semibold text-[#655CBC] mt-2 inline-block">Upgrade →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[15px] font-semibold text-gray-900">
          Today's Schedule
          {appointedSlots.length > 0 && (
            <span className="ml-2 text-[12px] font-medium text-white bg-[#43623D] px-2 py-0.5 rounded-lg">{appointedSlots.length}</span>
          )}
        </h3>
        <Link to="/dashboard/bookings" className="text-[13px] font-medium text-gray-400 hover:text-gray-900 transition">
          View all →
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-6"><div className="w-6 h-6 border-2 border-[#43623D] border-t-transparent rounded-full animate-spin" /></div>
      ) : appointedSlots.length === 0 ? (
        <div className="bg-gray-50 rounded-xl py-8 flex flex-col items-center justify-center text-center">
          <p className="text-[20px] mb-2">📅</p>
          <p className="text-[14px] font-medium text-gray-500">No appointments today</p>
          <p className="text-[12px] text-gray-400 mt-1">Enjoy your day off!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {appointedSlots.map(slot => {
            const time = slot.startTime ? new Date(slot.startTime).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "";
            const endTime = slot.endTime ? new Date(slot.endTime).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "";
            const clientName = slot.client?.name || "—";
            const petName = slot.client?.petName;
            const now = new Date();
            const slotStart = new Date(slot.startTime);
            const slotEnd = slot.endTime ? new Date(slot.endTime) : new Date(slotStart.getTime() + 3600000);
            const isNow = slotStart <= now && slotEnd >= now;
            const isPast = slotEnd < now;

            return (
              <div key={slot.id} className={`flex items-center gap-4 px-4 py-3 rounded-xl transition ${isNow ? 'bg-green-50 border border-green-200' : isPast ? 'bg-gray-50 opacity-60' : 'bg-gray-50 hover:bg-gray-100'}`}>
                <div className="text-center min-w-[60px]">
                  <p className={`text-[14px] font-semibold ${isNow ? 'text-green-700' : 'text-gray-900'}`}>{time}</p>
                  {endTime && <p className="text-[11px] text-gray-400">{endTime}</p>}
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-medium text-gray-900 truncate">{clientName}</p>
                  <p className="text-[12px] text-gray-400 truncate">
                    {[slot.serviceType, petName].filter(Boolean).join(" · ")}
                  </p>
                </div>
                {isNow && <span className="px-2 py-0.5 rounded text-[10px] font-bold text-green-700 bg-green-100">NOW</span>}
                {isPast && slot.clientId && (
                  <Link to="/dashboard/reports" className="px-2.5 py-1 rounded-lg text-[10px] font-semibold text-[#43623D] bg-[#43623D]/10 hover:bg-[#43623D]/20 transition opacity-100">
                    Write report
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Admin = () => {
  const navigate = useNavigate();
  const userName = sessionStorage.getItem("userName") || "there";
  const userId = sessionStorage.getItem("userId") || "";
  const currentPlan = sessionStorage.getItem("plan") || "";
  const isPro = currentPlan === "pro_trial" || currentPlan === "pro" || currentPlan === "pro_beta_founding";

  const [profile, setProfile] = React.useState(null);
  const actualUsername = profile?.userName || userName;
  const profileUrl = `tailsurf.com/${actualUsername.toLowerCase()}`;
  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { getuserProfileDetails } = await import("../../services/userProfileService");
        const data = await getuserProfileDetails(userId);
        setProfile(data);
        if (data?.planType) sessionStorage.setItem("plan", data.planType);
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
    { label: "Set up your page", to: "/profile/edit", done: hasProfile },
    { label: "Add your services & pricing", to: "/profile/edit", done: hasServices },
    { label: "Upload at least 4 photos", to: "/profile/edit", done: hasPhotos },
    { label: "Add a bio to your profile", to: "/profile/edit", done: hasBio },
    { label: "Add testimonials from clients", to: "/profile/edit", done: hasTestimonials },
    { label: "Connect your social media", to: "/profile/edit", done: hasSocial },
    { label: "Set your availability", to: "/dashboard/availability", done: false },
    { label: "Share your link with clients", to: `/profile/${actualUsername.toLowerCase()}`, done: false },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://api.tailsurf.com/share/${actualUsername.toLowerCase()}`).then(() => {
      toastr.success("Link copied!");
    });
  };

  return (
    <DashboardLayout title="Dashboard" subtitle="Manage your pet care business">
      {/* Greeting */}
      <div className="mb-8">
        <h2 className="text-[32px] font-bold text-gray-900 tracking-tight">
          {getGreeting()}, {profile?.firstName || userName}
        </h2>
        <p className="text-[16px] text-gray-500 mt-2">Here's what's happening with your pet care business.</p>
      </div>

      {/* Domain link bar */}
      <div className="inline-flex items-center gap-3 p-3 px-5 rounded-2xl bg-gray-50 mb-8">
        <span className="text-gray-400 text-sm">🔗</span>
        <span className="text-[15px] text-gray-900 font-mono tracking-tight truncate max-w-[300px]">{profileUrl}</span>
        <button onClick={handleCopyLink} className="px-4 py-2 rounded-xl text-[13px] font-medium text-gray-500 bg-white border border-gray-200 hover:border-gray-300 hover:text-gray-900 transition-all flex-shrink-0">
          Copy
        </button>
        <a href={`https://${profileUrl}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl text-[13px] font-medium text-white bg-gray-900 hover:bg-gray-800 transition-all flex-shrink-0">
          View profile
        </a>
      </div>

      {/* Quick actions */}
      <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-4">Quick actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { title: "Edit Profile", desc: "Update your bio, photos, and services", to: "/profile/edit", bg: "#43623D", icon: <FiUser className="text-lg" /> },
          { title: "Calendar Requests", desc: "View and manage appointments", to: "/dashboard/bookings", bg: "#655CBC", icon: <FiCalendar className="text-lg" />, proOnly: true },
          { title: "Set Availability", desc: "Tell clients when you're free", to: "/dashboard/availability", bg: "#E8945A", icon: <FiClock className="text-lg" />, proOnly: true },
          { title: "View Analytics", desc: "Track views, requests, and revenue", to: "/dashboard/analytics", bg: "#54A0FF", icon: <FiBarChart2 className="text-lg" />, proOnly: true },
        ].map((tool) => (
          <Link key={tool.title} to={tool.to} className="rounded-2xl p-5 bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200 group relative">
            {tool.proOnly && !isPro && (
              <span className="text-[10px] font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md mb-3 inline-block absolute top-4 right-4">PRO</span>
            )}
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: tool.bg + '15', color: tool.bg }}>
              {tool.icon}
            </div>
            <h4 className="text-[15px] font-semibold text-gray-900 mb-1">{tool.title}</h4>
            <p className="text-[13px] text-gray-500 leading-relaxed">{tool.desc}</p>
          </Link>
        ))}
      </div>

      {/* Two column: Checklist + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Getting started */}
        <div className="rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-gray-900">Getting started</h3>
            <span className="text-[12px] font-medium text-gray-400 bg-gray-50 px-2.5 py-1 rounded-lg">{checklist.filter(c => c.done).length} of {checklist.length}</span>
          </div>
          <div className="space-y-0.5">
            {checklist.map((item, i) => (
              <Link key={i} to={item.to} className="flex items-center gap-3 px-2 py-3 rounded-xl hover:bg-gray-50 transition-all group">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                  item.done
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'
                }`}>
                  {item.done ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : (
                    <span className="text-[12px] font-semibold">{i + 1}</span>
                  )}
                </div>
                <span className={`text-[14px] flex-1 ${item.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{item.label}</span>
                {!item.done && <FiChevronRight className="text-gray-300 text-sm group-hover:text-gray-500 transition-all" />}
              </Link>
            ))}
          </div>
          <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.round((checklist.filter(c => c.done).length / checklist.length) * 100)}%`, background: '#43623D' }} />
          </div>
        </div>

        {/* Today's Schedule */}
        <TodaysSchedule userId={userId} isPro={isPro} />
      </div>

    </DashboardLayout>
  );
};

export default Admin;
