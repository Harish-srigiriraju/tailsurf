import React, { useEffect, useState } from "react";
import { DashboardLayout } from "./Admin";
import { getuserProfileDetails } from "../../services/userProfileService";
import { toastr } from "../../utils/toastr";
import { FiCheck, FiX, FiZap, FiStar, FiShield } from "react-icons/fi";

const ManagePlan = () => {
  const userId = sessionStorage.getItem("userId");
  const [profile, setProfile] = useState(null);
  const [showCancel, setShowCancel] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getuserProfileDetails(userId);
        setProfile(data);
      } catch (e) {}
    };
    if (userId) fetch();
  }, [userId]);

  const plan = profile?.planType || sessionStorage.getItem("plan") || "free";
  const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding";
  const isFounding = profile?.isFoundingSitter || plan === "pro_beta_founding";
  const isCancelled = profile?.planCancelled;
  const expiresAt = profile?.planExpiresAt;

  const handleCancel = async () => {
    try {
      const response = await fetch(`/api/users/${userId}/cancel-plan`, { method: "POST" });
      if (response.ok) {
        sessionStorage.setItem("plan", "free");
        toastr.success("Plan cancellation scheduled.");
        setProfile(prev => ({ ...prev, planCancelled: true, planExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] }));
        setShowCancel(false);
      } else {
        toastr.error("Failed to cancel plan. Please contact support.");
      }
    } catch (e) {
      toastr.error("Something went wrong. Please contact support.");
    }
  };

  const features = [
    { text: "Professional profile page", free: true, pro: true, icon: "🐾" },
    { text: "Services & pricing list", free: true, pro: true, icon: "💰" },
    { text: "Contact form with email alerts", free: true, pro: true, icon: "📬" },
    { text: "Unlimited photo gallery", free: false, pro: true, icon: "📸" },
    { text: "Online booking calendar", free: false, pro: true, icon: "📅" },
    { text: "One-click invoicing", free: false, pro: true, icon: "🧾" },
    { text: "Profile analytics", free: false, pro: true, icon: "📊" },
    { text: "Priority support", free: false, pro: true, icon: "⚡" },
  ];

  return (
    <DashboardLayout title="Manage Plan" subtitle="View and manage your subscription">
      <div className="max-w-2xl">

        {/* Hero plan card */}
        <div className="rounded-2xl overflow-hidden" style={{
          background: isPro
            ? 'linear-gradient(135deg, #43623D 0%, #2d4a28 50%, #1a3018 100%)'
            : 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)'
        }}>
          <div className="px-7 py-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${isPro ? 'bg-white/15' : 'bg-gray-200'}`}>
                  {isPro ? '👑' : '🐾'}
                </div>
                <div>
                  <h2 className={`text-2xl font-extrabold ${isPro ? 'text-white' : 'text-gray-900'}`}>
                    {isPro ? 'Pro Plan' : 'Free Plan'}
                  </h2>
                  <p className={`text-sm ${isPro ? 'text-white/60' : 'text-gray-500'}`}>
                    {isFounding ? 'Founding Sitter — 6 months free' :
                     isPro ? '$29/month' : 'Forever free'}
                  </p>
                </div>
              </div>
              <span className={`text-xs font-bold px-4 py-1.5 rounded-full ${
                isCancelled ? 'bg-yellow-400/20 text-yellow-300' :
                isPro ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {isCancelled ? '⏳ Cancelling' : isPro ? '✓ Active' : 'Current'}
              </span>
            </div>

            {/* Stats row for Pro */}
            {isPro && (
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { icon: <FiZap />, label: "Plan", value: isFounding ? "Founding" : "Pro" },
                  { icon: <FiStar />, label: "Features", value: "8 / 8" },
                  { icon: <FiShield />, label: "Status", value: isCancelled ? "Ending" : "Active" },
                ].map((s, i) => (
                  <div key={i} className="bg-white/10 rounded-xl px-4 py-3 text-center">
                    <div className="text-white/50 text-sm mb-1 flex justify-center">{s.icon}</div>
                    <p className="text-white font-bold text-sm">{s.value}</p>
                    <p className="text-white/40 text-[10px] uppercase tracking-wider">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Cancellation banner */}
            {isCancelled && (
              <div className="bg-yellow-400/15 border border-yellow-400/30 rounded-xl px-4 py-3 mb-4">
                <p className="text-yellow-200 text-sm font-semibold">Plan ends {new Date(expiresAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
                <p className="text-yellow-200/60 text-xs mt-0.5">Pro features remain active until then</p>
              </div>
            )}

            {/* Upgrade CTA for free */}
            {!isPro && (
              <button
                onClick={() => window.location.href = "/register/trial"}
                className="w-full py-3 text-sm font-bold rounded-full text-white bg-[#43623D] shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all"
              >
                Upgrade to Pro — $29/month
              </button>
            )}
          </div>
        </div>

        {/* Features grid */}
        <div className="mt-4 bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900">What's included</h3>
            {isPro && <span className="text-[10px] font-bold text-[#43623D] bg-[#e8f0e6] px-2.5 py-1 rounded-full">ALL FEATURES</span>}
          </div>
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((f, i) => {
                const included = isPro ? f.pro : f.free;
                return (
                  <div key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${included ? 'bg-[#f8faf7]' : 'bg-gray-50 opacity-50'}`}>
                    <span className="text-base">{f.icon}</span>
                    <span className={`text-sm ${included ? 'text-gray-800 font-medium' : 'text-gray-400 line-through'}`}>{f.text}</span>
                    {included && <FiCheck className="text-[#43623D] text-sm ml-auto flex-shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Billing + actions */}
        {isPro && (
          <div className="mt-4 bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900">Billing & Support</h3>
            </div>
            <div className="px-6 py-4 space-y-3">
              {[
                { label: "Plan", value: isFounding ? "Founding Sitter (Free trial)" : "Pro — $29/month" },
                { label: "Status", value: isCancelled ? `Active until ${new Date(expiresAt).toLocaleDateString()}` : "Active", color: isCancelled ? "text-yellow-600" : "text-green-600" },
                { label: "Support", value: "Contact us", link: "mailto:harish.wb@gmail.com" },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-500">{row.label}</span>
                  {row.link ? (
                    <a href={row.link} className="text-sm font-semibold text-[#655CBC] hover:underline">{row.value}</a>
                  ) : (
                    <span className={`text-sm font-semibold ${row.color || 'text-gray-900'}`}>{row.value}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Cancel section */}
            {!isCancelled && (
              <div className="px-6 py-4 border-t border-gray-100">
                {!showCancel ? (
                  <button onClick={() => setShowCancel(true)} className="text-xs text-gray-400 hover:text-red-500 transition">
                    Cancel plan
                  </button>
                ) : (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                    <p className="text-sm font-semibold text-red-800 mb-1">Cancel your plan?</p>
                    <p className="text-xs text-red-600 mb-4">
                      Pro features stay active until end of billing period. After that you'll move to Free.
                    </p>
                    <div className="flex gap-3">
                      <button onClick={handleCancel} className="px-4 py-2 text-xs font-semibold text-white bg-red-500 rounded-full hover:bg-red-600 transition">
                        Yes, cancel
                      </button>
                      <button onClick={() => setShowCancel(false)} className="px-4 py-2 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition">
                        Keep my plan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManagePlan;
