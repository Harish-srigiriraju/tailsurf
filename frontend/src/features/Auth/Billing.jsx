import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";
import { FiArrowLeft, FiCheck, FiShield } from "react-icons/fi";
import axios from "../../lib/axios";
import { toastr } from "../../utils/toastr";

const Billing = () => {
  const [loading, setLoading] = useState(false);
  const plan = sessionStorage.getItem("plan") || "free";
  const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding";

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/stripe/checkout");
      if (res.data?.url) {
        window.location.href = res.data.url;
      }
    } catch (err) {
      toastr.error("Couldn't start checkout. Please try again.");
      setLoading(false);
    }
  };

  const handleManageBilling = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/stripe/portal");
      if (res.data?.url) {
        window.location.href = res.data.url;
      }
    } catch (err) {
      toastr.error("Couldn't open billing. Please try again.");
      setLoading(false);
    }
  };

  if (isPro) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="flex items-center px-6 sm:px-12 py-6 border-b border-gray-100">
          <Logo />
        </div>
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-6">
              <FiCheck className="text-2xl text-green-600" />
            </div>
            <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">You're on Pro</h1>
            <p className="text-gray-500 mt-4 leading-relaxed">
              You have access to all Pro features including calendar requests, invoicing, and analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
              <button
                onClick={handleManageBilling}
                disabled={loading}
                className="px-6 py-3 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition-all"
              >
                {loading ? "Loading..." : "Manage billing"}
              </button>
              <Link to="/dashboard">
                <button className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 transition-all">
                  Go to dashboard
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center px-6 sm:px-12 py-6 border-b border-gray-100">
        <Logo />
      </div>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-lg w-full">
          <div className="text-center mb-10">
            <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">Upgrade to Pro</h1>
            <p className="text-gray-500 mt-3 leading-relaxed">
              Everything you need to grow your pet care business.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-gray-900">$29</span>
              <span className="text-gray-500">/ month</span>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "Profile page",
                "Services & pricing list",
                "Unlimited photo gallery",
                "Social media links",
                "Contact form with email alerts",
                "Online request calendar",
                "One-click invoicing",
                "Analytics",
                "Priority support",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                    <FiCheck className="text-xs text-green-600" />
                  </div>
                  <span className="text-[14px] text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleUpgrade}
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 transition-all disabled:opacity-50"
            >
              {loading ? "Redirecting to checkout..." : "Start Pro — $29/month"}
            </button>

            <div className="flex items-center justify-center gap-2 mt-4">
              <FiShield className="text-xs text-gray-400" />
              <p className="text-xs text-gray-400">Secure checkout powered by Stripe. Cancel anytime.</p>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link to="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 transition">
              <span className="flex items-center justify-center gap-1"><FiArrowLeft className="text-xs" /> Back to dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
