import React, { useEffect, useState } from "react";
import { DashboardLayout } from "./Admin";
import { getuserProfileDetails } from "../../services/userProfileService";
import { toastr } from "../../utils/toastr";
import { FiCheck, FiX, FiZap, FiStar, FiShield } from "react-icons/fi";

const ManagePlan = () => {
  const userId = sessionStorage.getItem("userId");
  const [profile, setProfile] = useState(null);
  const [cancelStep, setCancelStep] = useState(0); // 0=hidden, 1=pause offer, 2=reason, 3=confirm
  const [cancelReason, setCancelReason] = useState("");
  const [cancelNote, setCancelNote] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getuserProfileDetails(userId);
        setProfile(data);
      } catch (e) {
        toastr.error("Failed to load plan details");
      }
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
      const axios = (await import("../../lib/axios")).default;
      const response = await axios.post(`/api/users/${userId}/cancel-plan`);
      if (response.status === 200) {
        sessionStorage.setItem("plan", "free");
        toastr.success("Plan cancellation scheduled.");
        setProfile(prev => ({ ...prev, planCancelled: true, planExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] }));
        setCancelStep(0);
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
    { text: "Calendar requests", free: false, pro: true, icon: "📅" },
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
                    {isFounding ? `Day One Sitter — Pro free until ${profile?.planExpiresAt ? new Date(profile.planExpiresAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : 'Dec 2026'}` :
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
                  { icon: <FiZap />, label: "Plan", value: isFounding ? "Day One" : "Pro" },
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
                disabled
                className="w-full py-3 text-sm font-bold rounded-full text-gray-400 bg-gray-200 cursor-not-allowed"
              >
                Upgrade to Pro — Coming Soon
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
                { label: "Plan", value: isFounding ? `Day One Sitter — Pro until ${profile?.planExpiresAt ? new Date(profile.planExpiresAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : 'Dec 2026'}` : "Pro — $29/month" },
                { label: "Status", value: isCancelled ? `Active until ${new Date(expiresAt).toLocaleDateString()}` : "Active", color: isCancelled ? "text-yellow-600" : "text-green-600" },
                { label: "Support", value: "Contact us", link: "mailto:info.tailsurf@gmail.com" },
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
              <div className="px-6 py-5 border-t border-gray-100">
                {cancelStep === 0 && (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Cancel or pause your plan</p>
                      <p className="text-xs text-gray-400 mt-0.5">You can reactivate anytime</p>
                    </div>
                    <button onClick={() => setCancelStep(1)} className="px-4 py-2 text-xs font-semibold text-red-500 border border-red-200 rounded-full hover:bg-red-50 transition">
                      Cancel plan
                    </button>
                  </div>
                )}

                {cancelStep === 1 && (
                  <div className="bg-[#f8f6ff] border border-[#655CBC]/20 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">⏸️</span>
                      <div>
                        <p className="text-sm font-bold text-gray-900">How about pausing instead?</p>
                        <p className="text-xs text-gray-500 mt-0.5">Take a break without losing your data, requests, or profile setup.</p>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button disabled className="px-5 py-2.5 text-xs font-bold text-gray-400 bg-gray-200 rounded-full cursor-not-allowed">
                        Pause (coming soon)
                      </button>
                      <button onClick={() => setCancelStep(2)} className="px-5 py-2.5 text-xs font-semibold text-gray-500 hover:text-red-500 transition">
                        No, I want to cancel
                      </button>
                    </div>
                  </div>
                )}

                {cancelStep === 2 && (
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                    <p className="text-sm font-bold text-gray-900 mb-1">We're sorry to see you go 😢</p>
                    <p className="text-xs text-gray-500 mb-4">Help us improve — why are you cancelling?</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {["Too expensive", "Not enough features", "Switching to another tool", "Not getting clients", "Just taking a break", "Other"].map((r) => (
                        <button
                          key={r}
                          onClick={() => setCancelReason(r)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${
                            cancelReason === r
                              ? "bg-red-500 text-white border-red-500"
                              : "border-gray-200 text-gray-600 hover:border-gray-400"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={cancelNote}
                      onChange={(e) => setCancelNote(e.target.value)}
                      placeholder="Anything else you'd like us to know? (optional)"
                      className="w-full px-4 py-3 text-sm bg-white rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all resize-none"
                      rows="2"
                    />
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => { if (!cancelReason) { toastr.error("Please select a reason"); return; } setCancelStep(3); }}
                        className="px-5 py-2.5 text-xs font-semibold text-red-500 border border-red-200 rounded-full hover:bg-red-50 transition"
                      >
                        Continue to cancel
                      </button>
                      <button onClick={() => { setCancelStep(0); setCancelReason(""); setCancelNote(""); }} className="px-5 py-2.5 text-xs font-semibold text-gray-500 hover:text-gray-700 transition">
                        Never mind
                      </button>
                    </div>
                  </div>
                )}

                {cancelStep === 3 && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                    <p className="text-sm font-bold text-red-800 mb-1">Are you sure you want to leave?</p>
                    <p className="text-xs text-red-700 mb-3 leading-relaxed">
                      Your customers will no longer be able to view your availability and send requests directly — they'll have to contact you manually, which increases friction and could cost you clients.
                    </p>
                    <p className="text-xs text-red-600 mb-1">
                      After your billing period ends:
                    </p>
                    <ul className="text-xs text-red-600 mb-4 space-y-1 ml-4 list-disc">
                      <li>Customers can't check your calendar or send requests</li>
                      <li>Photo gallery limited to 4</li>
                      <li>Analytics and invoicing removed</li>
                      <li>No email notifications for new inquiries</li>
                      <li>Your profile stays live on the Free plan</li>
                    </ul>
                    <div className="flex gap-3">
                      <button onClick={handleCancel} className="px-5 py-2.5 text-xs font-bold text-white bg-red-500 rounded-full hover:bg-red-600 transition">
                        Cancel my plan
                      </button>
                      <button onClick={() => { setCancelStep(0); setCancelReason(""); setCancelNote(""); }} className="px-5 py-2.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition">
                        Keep my plan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {/* Delete Account */}
        <DeleteAccount userId={userId} />
      </div>
    </DashboardLayout>
  );
};

const DeleteAccount = ({ userId }) => {
  const [step, setStep] = useState(0);
  const [confirmText, setConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  return (
    <div className="mt-4 bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h3 className="text-sm font-bold text-gray-900">Delete Account</h3>
      </div>
      <div className="px-6 py-5">
        {step === 0 && (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Permanently delete your account and all data</p>
              <p className="text-xs text-gray-400 mt-0.5">This action cannot be undone</p>
            </div>
            <button onClick={() => setStep(1)} className="px-4 py-2 text-xs font-semibold text-red-500 border border-red-200 rounded-full hover:bg-red-50 transition">
              Delete account
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-sm font-bold text-red-800 mb-1">Are you sure?</p>
            <p className="text-xs text-red-600 leading-relaxed mb-4">
              This will permanently delete your profile, services, testimonials, photos, bookings, and all associated data. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="px-5 py-2 text-xs font-bold text-white bg-red-500 rounded-full hover:bg-red-600 transition">
                Yes, delete everything
              </button>
              <button onClick={() => setStep(0)} className="px-5 py-2 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition">
                Cancel
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-xs font-bold text-red-700 mb-2">Type DELETE to confirm</p>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
              placeholder="Type DELETE"
              className="w-full px-3 py-2 text-xs border border-red-300 rounded-lg outline-none focus:border-red-500 font-mono tracking-wider mb-3"
            />
            <div className="flex gap-3">
              <button
                onClick={async () => {
                  if (confirmText !== "DELETE") return;
                  setDeleting(true);
                  try {
                    const axios = (await import("../../lib/axios")).default;
                    await axios.delete(`/api/users/${userId}`);
                    sessionStorage.clear();
                    window.location.href = "/";
                  } catch (err) {
                    alert("Failed to delete account. Please contact info.tailsurf@gmail.com");
                    setDeleting(false);
                  }
                }}
                disabled={confirmText !== "DELETE" || deleting}
                className={`px-5 py-2 text-xs font-bold rounded-full transition ${
                  confirmText === "DELETE" && !deleting
                    ? "text-white bg-red-500 hover:bg-red-600"
                    : "text-gray-400 bg-gray-200 cursor-not-allowed"
                }`}
              >
                {deleting ? "Deleting..." : "Permanently delete"}
              </button>
              <button onClick={() => { setStep(0); setConfirmText(""); }} className="px-5 py-2 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagePlan;
