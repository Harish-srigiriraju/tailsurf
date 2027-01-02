import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";
import { FiCheck, FiX } from "react-icons/fi";

const freeTier = {
  name: "Free",
  price: "0",
  subtitle: "Forever free · No credit card required",
  cta: "Start Free",
  highlighted: false,
  features: [
    { text: "Profile page", included: true },
    { text: "Services & pricing list", included: true },
    { text: "Photo gallery (up to 5)", included: true },
    { text: "Social media links", included: true },
    { text: "Contact form with email alerts", included: true },
    { text: "Online request calendar", included: false },
    { text: "Client & pet management", included: false },
    { text: "Visit report cards", included: false },
    { text: "Automated review requests", included: false },
    { text: "Vaccination tracking", included: false },
    { text: "One-click invoicing", included: false },
    { text: "Analytics", included: false },
  ],
};

const proTier = {
  name: "Pro",
  price: "29",
  subtitle: "Everything you need to grow · Cancel anytime",
  cta: "Start Pro — 30 day free trial",
  highlighted: true,
  features: [
    { text: "Profile page", included: true },
    { text: "Services & pricing list", included: true },
    { text: "Up to 20 photos", included: true },
    { text: "Social media links", included: true },
    { text: "Contact form with email alerts", included: true },
    { text: "Online request calendar", included: true },
    { text: "Client & pet management", included: true },
    { text: "Visit report cards", included: true },
    { text: "Automated review requests", included: true },
    { text: "Vaccination tracking", included: true },
    { text: "Booking reminder emails", included: true },
    { text: "Emergency care cards", included: true },
    { text: "Today's schedule dashboard", included: true },
    { text: "One-click invoicing", included: true },
    { text: "Analytics", included: true },
  ],
};

const TierCard = ({ tier, redirectPath, proPath }) => (
  <div
    className={`relative flex flex-col rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
      tier.highlighted
        ? "bg-white shadow-2xl shadow-purple-500/10 border-2 border-[#655CBC] hover:shadow-blue-500/20"
        : "bg-white shadow-lg shadow-gray-200/50 border border-gray-200 hover:shadow-xl"
    }`}
  >
    {tier.highlighted && (
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#655CBC]" />
    )}

    <div className={`px-6 sm:px-8 pt-8 pb-6`}>

      {/* Plan name */}
      <h3 className="text-lg font-bold text-gray-900 mb-1">{tier.name}</h3>
      <p className="text-gray-400 text-sm mb-5">{tier.subtitle}</p>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-4xl sm:text-5xl font-bold text-gray-900">
          ${tier.price}
        </span>
        <span className="text-gray-400 text-base font-medium">/ month</span>
      </div>

      {/* CTA */}
      <Link to={tier.highlighted ? (proPath || redirectPath) : redirectPath}>
        <button
          className={`w-full font-semibold rounded-full text-base px-6 py-3.5 transition-all duration-200 ${
            tier.highlighted
              ? "text-gray-900 shadow-lg hover:shadow-xl hover:scale-[1.02]"
              : "text-white bg-[#655CBC] hover:opacity-90"
          }`}
          style={tier.highlighted ? { background: '#C8F169' } : {}}
        >
          {tier.cta}
        </button>
      </Link>
    </div>

    {/* Divider */}
    <div className="h-px bg-gray-100 mx-6 sm:mx-8" />

    {/* Features */}
    <div className="px-6 sm:px-8 py-6 space-y-3.5 flex-1">
      {tier.features.map((f, i) => (
        <div key={i} className="flex items-center gap-3">
          {f.included ? (
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
              <FiCheck className="text-[#655CBC] text-xs" strokeWidth={3} />
            </div>
          ) : (
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
              <FiX className="text-gray-300 text-xs" strokeWidth={3} />
            </div>
          )}
          <span
            className={`text-sm ${
              f.included ? "text-gray-700" : "text-gray-400"
            }`}
          >
            {f.text}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const Free = () => {
  const redirectPath = useUserRedirect();

  return (
    <div id="pricing" className="w-full py-12 lg:py-28 px-6 sm:px-10" style={{ background: '#FFFFFF' }}>
      <div className="max-w-[820px] mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#655CBC] mb-4">
            Pricing
          </span>
          <h2 className="font-bold text-3xl lg:text-5xl text-gray-900 tracking-tight mb-3">
            Start free, grow when you're ready
          </h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto">
            Your profile is free forever. Upgrade to Pro when you need requests
            and invoicing.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-start">
          <div>
            <div className="h-8" />
            <TierCard tier={freeTier} redirectPath={redirectPath} proPath="/register/billing" />
          </div>
          <div>
            <div className="flex justify-center mb-2">
              <span className="px-4 py-1 rounded-full text-xs font-bold text-white" style={{ background: '#43623D' }}>RECOMMENDED</span>
            </div>
            <TierCard tier={proTier} redirectPath={redirectPath} proPath="/register/billing" />
          </div>
        </div>

      </div>
    </div>
  );
};
