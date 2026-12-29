import { useNavigate, Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";
import { FiCheck, FiX, FiArrowLeft } from "react-icons/fi";

const TrialUpsell = () => {
  const navigate = useNavigate();

  const handleFree = () => {
    sessionStorage.setItem("plan", "free");
    navigate("/profile/create");
  };

  const plan = sessionStorage.getItem("plan") || "";
  const isBeta = plan === "pro_beta_founding";

  const handlePro = () => {
    if (isBeta) {
      navigate("/profile/create");
    } else {
      navigate("/register/billing");
    }
  };

  const freeFeatures = [
    { text: "Professional profile page", included: true },
    { text: "Services & pricing list", included: true },
    { text: "Photo gallery (up to 5)", included: true },
    { text: "Social media links", included: true },
    { text: "Contact form with email alerts", included: true },
    { text: "Online request calendar", included: false },
    { text: "One-click invoicing", included: false },
    { text: "Calendar requests", included: false },
    { text: "Profile analytics", included: false },
    { text: "Priority support", included: false },
  ];

  const proFeatures = [
    { text: "Professional profile page", included: true },
    { text: "Services & pricing list", included: true },
    { text: "Up to 20 photos", included: true },
    { text: "Social media links", included: true },
    { text: "Contact form with email alerts", included: true },
    { text: "Online request calendar", included: true },
    { text: "One-click invoicing", included: true },
    { text: "Calendar requests", included: true },
    { text: "Profile analytics", included: true },
    { text: "Priority support", included: true },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 sm:px-12 py-6 border-b border-gray-100">
        <Link to="/" className="flex items-center gap-1.5 text-gray-400 hover:text-gray-700 text-sm font-medium transition">
          <FiArrowLeft className="text-sm" /> Home
        </Link>
        <Logo size="md" linkTo={null} />
        <div className="w-20" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="font-bold text-3xl sm:text-4xl text-gray-900 leading-tight">
            Choose your plan
          </h1>
          <p className="text-gray-500 mt-3 text-base">
            Start free or unlock the full power of Tailsurf with Pro.
          </p>
        </div>

        {/* Plans side by side */}
        <div className="flex flex-col sm:flex-row gap-6 max-w-3xl w-full items-start">

          {/* Free Plan */}
          <div className="flex-1 flex flex-col">
            <div className="h-8" />
            <div className="bg-white shadow-lg border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col flex-1">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900">Free</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-bold text-gray-900">$0</span>
                  <span className="text-gray-400 text-sm">forever</span>
                </div>
                <p className="text-gray-400 text-sm mt-2">Get started with the basics</p>
              </div>

              <div className="flex-1 space-y-3 mb-8">
                {freeFeatures.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    {f.included ? (
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#655CBC]/10 flex items-center justify-center">
                        <FiCheck className="text-[#655CBC] text-xs" strokeWidth={3} />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
                        <FiX className="text-gray-300 text-xs" strokeWidth={2} />
                      </div>
                    )}
                    <span className={`text-sm ${f.included ? 'text-gray-700' : 'text-gray-400'}`}>{f.text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleFree}
                className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-[#655CBC] hover:opacity-90 transition-all"
              >
                Continue with Free
              </button>
            </div>
          </div>

          {/* Pro Plan — highlighted */}
          <div className="flex-1 flex flex-col">
            <div className="flex justify-center mb-2">
              <span className="px-4 py-1 rounded-full text-xs font-bold text-white" style={{ background: '#655CBC' }}>RECOMMENDED</span>
            </div>
            <div className="border-2 rounded-2xl p-6 sm:p-8 flex flex-col flex-1 relative overflow-hidden bg-white shadow-2xl shadow-[#655CBC]/10" style={{ borderColor: '#655CBC' }}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#655CBC]" />
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900">Pro</h3>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-4xl font-bold text-gray-900">$29</span>
                <span className="text-gray-400 text-sm">/ month</span>
              </div>
              <p className="text-sm mt-2" style={{ color: '#43623D' }}>
                {isBeta ? "Free for 6 months — you're a Day One Sitter!" : "Start with a free 30-day trial"}
              </p>
            </div>

            <div className="flex-1 space-y-3 mb-8">
              {proFeatures.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#655CBC]/10 flex items-center justify-center">
                    <FiCheck className="text-[#655CBC] text-xs" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-gray-700">{f.text}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handlePro}
              className="w-full py-3.5 rounded-full text-sm font-bold text-gray-900 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]"
              style={{ background: '#C8F169' }}
            >
              {isBeta ? "Get Pro free for 6 months" : "Start Pro — 30 day free trial"}
            </button>
            <p className="text-center text-gray-400 text-xs mt-3">{isBeta ? "No credit card required" : "No charge today. Cancel anytime."}</p>
          </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TrialUpsell;
