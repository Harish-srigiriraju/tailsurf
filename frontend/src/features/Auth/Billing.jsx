import { Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";
import { FiArrowLeft, FiLock } from "react-icons/fi";

const Billing = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center px-6 sm:px-12 py-6 border-b border-gray-100">
        <Logo />
      </div>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center mx-auto mb-6">
            <FiLock className="text-2xl text-[#655CBC]" />
          </div>
          <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">Pro upgrades coming soon</h1>
          <p className="text-gray-500 mt-4 leading-relaxed">
            We're working on setting up payments. Pro plan upgrades aren't available just yet, but you can still use all the free features to build your profile.
          </p>
          <p className="text-gray-400 text-sm mt-3">
            Have a beta coupon code? Enter it when you sign up to get Pro free.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
            <Link to="/register/trial">
              <button className="px-6 py-3 rounded-full text-sm font-semibold text-[#655CBC] border-2 border-[#655CBC] hover:bg-purple-50 transition-all flex items-center gap-2">
                <FiArrowLeft className="text-sm" /> Back to plans
              </button>
            </Link>
            <Link to="/dashboard">
              <button className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#655CBC] hover:opacity-90 transition-all">
                Go to dashboard
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
