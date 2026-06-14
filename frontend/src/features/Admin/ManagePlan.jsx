import React, { useEffect, useState } from "react";
import { DashboardLayout } from "./Admin";
import { getuserProfileDetails } from "../../services/userProfileService";
import { toastr } from "../../utils/toastr";
import { FiCheck, FiX } from "react-icons/fi";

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
        toastr.success("Plan cancelled. You're now on the Free plan.");
        setProfile(prev => ({ ...prev, planType: "free", isFoundingSitter: false }));
        setShowCancel(false);
      } else {
        toastr.error("Failed to cancel plan. Please contact support.");
      }
    } catch (e) {
      toastr.error("Something went wrong. Please contact support.");
    }
  };

  const handleUpgrade = () => {
    window.location.href = "/register/trial";
  };

  return (
    <DashboardLayout title="Manage Plan" subtitle="View and manage your subscription">
      <div className="max-w-2xl">
        {/* Current plan card */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="text-sm font-bold text-gray-900">Current Plan</h2>
          </div>
          <div className="px-6 py-6">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold ${isPro ? 'bg-[#43623D]' : 'bg-gray-400'}`}>
                {isPro ? '👑' : '🐾'}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {isPro ? 'Pro Plan' : 'Free Plan'}
                </h3>
                <p className="text-sm text-gray-500">
                  {isFounding ? 'Founding Sitter — 6 months free' :
                   isPro ? '$29/month' : 'Forever free'}
                </p>
              </div>
              <span className={`ml-auto text-xs font-bold px-3 py-1 rounded-full ${
                isCancelled ? 'bg-yellow-50 text-yellow-700' :
                isPro ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {isCancelled ? 'Cancelling' : isPro ? 'Active' : 'Current'}
              </span>
            </div>

            {/* Features */}
            <div className="space-y-2.5 mb-6">
              {[
                { text: "Professional profile page", free: true, pro: true },
                { text: "Services & pricing list", free: true, pro: true },
                { text: "Contact form with email alerts", free: true, pro: true },
                { text: "Unlimited photo gallery", free: false, pro: true },
                { text: "Online booking calendar", free: false, pro: true },
                { text: "One-click invoicing", free: false, pro: true },
                { text: "Profile analytics", free: false, pro: true },
                { text: "Priority support", free: false, pro: true },
              ].map((f, i) => {
                const included = isPro ? f.pro : f.free;
                return (
                  <div key={i} className="flex items-center gap-3">
                    {included ? (
                      <FiCheck className="text-green-500 text-sm flex-shrink-0" />
                    ) : (
                      <FiX className="text-gray-300 text-sm flex-shrink-0" />
                    )}
                    <span className={`text-sm ${included ? 'text-gray-700' : 'text-gray-400'}`}>{f.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            {isPro && isCancelled ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-yellow-800 mb-1">Plan cancellation scheduled</p>
                <p className="text-xs text-yellow-700">
                  Your Pro features remain active until <span className="font-bold">{new Date(expiresAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>. After that you'll be moved to the Free plan.
                </p>
              </div>
            ) : isPro ? (
              <div>
                {!showCancel ? (
                  <button
                    onClick={() => setShowCancel(true)}
                    className="text-sm text-red-500 hover:text-red-600 hover:underline transition"
                  >
                    Cancel plan
                  </button>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="text-sm font-semibold text-red-800 mb-1">Are you sure?</p>
                    <p className="text-xs text-red-600 mb-4">
                      Your Pro features will remain active until the end of your billing period. After that, you'll be downgraded to the Free plan.
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 text-xs font-semibold text-white bg-red-500 rounded-full hover:bg-red-600 transition"
                      >
                        Yes, cancel my plan
                      </button>
                      <button
                        onClick={() => setShowCancel(false)}
                        className="px-4 py-2 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition"
                      >
                        Keep my plan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={handleUpgrade}
                className="px-6 py-2.5 text-sm font-bold text-white bg-[#43623D] rounded-full shadow-sm hover:opacity-90 transition-all"
              >
                Upgrade to Pro — $29/month
              </button>
            )}
          </div>
        </div>

        {/* Billing info */}
        {isPro && (
          <div className="mt-4 bg-white rounded-2xl border border-gray-200 px-6 py-5">
            <h2 className="text-sm font-bold text-gray-900 mb-3">Billing</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Plan</span>
                <span className="font-semibold text-gray-900">{isFounding ? 'Founding Sitter (Free until trial ends)' : 'Pro — $29/month'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Status</span>
                <span className={`font-semibold ${isCancelled ? 'text-yellow-600' : 'text-green-600'}`}>
                  {isCancelled ? `Active until ${new Date(expiresAt).toLocaleDateString()}` : 'Active'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Support</span>
                <a href="mailto:harish.wb@gmail.com" className="font-semibold text-[#655CBC] hover:underline">Contact us</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManagePlan;
