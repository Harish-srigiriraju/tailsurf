import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";
import { FiCheck, FiCreditCard } from "react-icons/fi";

const Billing = () => {
  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [zip, setZip] = useState("");
  const [loading, setLoading] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [showCouponInput, setShowCouponInput] = useState(false);

  const VALID_COUPON = "PETSITTER10";
  const isCouponValid = coupon.toUpperCase() === VALID_COUPON;

  const trialEndDate = new Date();
  const trialDays = couponApplied ? 180 : 30;
  trialEndDate.setDate(trialEndDate.getDate() + trialDays);
  const formattedDate = trialEndDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const handleApplyCoupon = () => {
    if (isCouponValid) {
      setCouponApplied(true);
      sessionStorage.setItem("couponCode", VALID_COUPON);
      sessionStorage.setItem("plan", "pro_beta_founding");
    }
  };

  const handleStartTrial = async (e) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Integrate with Stripe backend to create subscription
    // For now, simulate success and proceed
    setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("plan", "pro_trial");
      navigate("/profile/create");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center px-6 sm:px-12 py-6 border-b border-gray-100">
        <Logo />
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-12 py-10">
        <Link to="/register/trial" className="text-[#655CBC] text-sm font-medium hover:underline flex items-center gap-1 mb-6">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          Back to plans
        </Link>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left — Form */}
          <div className="flex-1">
            <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">Start your free trial</h1>

            <div className="mt-6 space-y-3">
              {[
                "Free 30 day trial, cancel any time",
                "We'll email you 5 days before trial ends",
                "After the trial ends, you'll be charged $29/mo"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <FiCheck className="text-green-500 flex-shrink-0" strokeWidth={3} />
                  <span className="text-gray-600 text-sm">{text}</span>
                </div>
              ))}
            </div>

            {/* Payment form */}
            <form onSubmit={handleStartTrial} className="mt-10">
              <h2 className="font-bold text-lg text-gray-900 mb-4">Payment</h2>

              <div className="border border-gray-200 rounded-xl p-1">
                {/* Card option header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                  <div className="w-5 h-5 rounded-full border-2 border-[#655CBC] flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#655CBC]" />
                  </div>
                  <FiCreditCard className="text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">Card</span>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Card number"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition placeholder:text-gray-400"
                    />
                  </div>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="MM / YY"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
                      className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition placeholder:text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition placeholder:text-gray-400"
                    />
                  </div>
                  <div className="flex gap-3">
                    <select className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition text-gray-900">
                      <option>United States</option>
                    </select>
                    <input
                      type="text"
                      placeholder="ZIP code"
                      value={zip}
                      onChange={(e) => setZip(e.target.value.slice(0, 10))}
                      className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full py-4 rounded-full text-base font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-60"
                style={{ background: '#655CBC' }}
              >
                {loading ? "Processing..." : "Start your free trial"}
              </button>
            </form>
          </div>

          {/* Right — Summary */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="border border-gray-200 rounded-2xl p-6 sticky top-8">
              <h3 className="font-bold text-gray-900 text-lg mb-4">Your trial plan</h3>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <span className="text-gray-700 text-sm">Petreach Pro</span>
                  {couponApplied && (
                    <span className="ml-2 text-[10px] font-bold text-white bg-[#43623D] px-2 py-0.5 rounded-full">FOUNDING SITTER</span>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-gray-400 text-sm line-through">$29.00</span>
                  <p className="text-green-600 text-xs font-medium">Free for {couponApplied ? '6 months' : '30 days'}!</p>
                </div>
              </div>

              <div className="py-3 border-b border-gray-100">
                {couponApplied ? (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-green-50 text-green-700 text-sm font-semibold px-3 py-1.5 rounded-lg">
                      <FiCheck strokeWidth={3} className="text-xs" />
                      {VALID_COUPON}
                    </div>
                    <span className="text-green-600 text-xs font-medium">6 months free!</span>
                  </div>
                ) : showCouponInput ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                      placeholder="Enter coupon code"
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition placeholder:text-gray-400 font-mono tracking-wider"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      disabled={!isCouponValid}
                      className="px-4 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                      style={{ background: isCouponValid ? '#43623D' : '#e5e7eb', color: isCouponValid ? '#C8F169' : '#9ca3af' }}
                    >
                      Apply
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setShowCouponInput(true)} className="text-[#655CBC] text-sm hover:underline">
                    Add coupon code
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Due on {formattedDate}</span>
                <span className="text-gray-700 text-sm">$29/month</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-500 text-sm">+ Tax</span>
                <span className="text-gray-400 text-xs">local taxes may apply</span>
              </div>

              <div className="flex items-center justify-between pt-4">
                <span className="font-bold text-gray-900">Due today</span>
                <span className="font-bold text-2xl text-gray-900">$0 USD</span>
              </div>

              <p className="text-gray-400 text-xs mt-4 text-center">
                Your plan will start on {formattedDate}, unless you cancel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
