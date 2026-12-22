import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";

const steps = [
  { num: "1", title: "Sign up free", desc: "Create your account in 30 seconds" },
  { num: "2", title: "Add your services", desc: "List what you offer and set your prices" },
  { num: "3", title: "Share your link", desc: "Add tailsurf.com/yourname to your Instagram bio" },
];

export const SetupInMinutes = () => {
  const redirectPath = useUserRedirect();

  return (
    <div className="w-full py-12 lg:py-28 px-6 sm:px-10" style={{ background: '#3B5AE6' }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">
          {/* Left — Phone mockup */}
          <div className="relative flex-shrink-0 order-2 lg:order-1">
            <div className="relative" style={{ animation: 'floatPhone 6s ease-in-out infinite' }}>
              <img
                src="./images/home/setup-phone.png"
                alt="Tailsurf profile setup"
                className="w-56 sm:w-64 lg:w-72 drop-shadow-2xl rounded-3xl"
              />
              {/* Floating step badge */}
              <div className="absolute -right-4 top-12 rounded-xl px-4 py-2 shadow-lg" style={{ background: '#FF6600', animation: 'floatPhone 4s ease-in-out infinite 0.5s' }}>
                <span className="text-xs font-bold text-white">5 min setup</span>
              </div>
            </div>
          </div>

          {/* Right text */}
          <div className="flex-1 text-center lg:text-left order-1 lg:order-2">
            <h2 className="font-bold text-3xl sm:text-5xl lg:text-[56px] leading-[1.1] tracking-tight" style={{ color: '#C8F169' }}>
              Set up your page in minutes
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              No tech skills needed. Answer a few questions, add your services, and your professional profile is ready to share.
            </p>

            {/* Steps */}
            <div className="mt-10 space-y-5">
              {steps.map((s) => (
                <div key={s.num} className="flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm" style={{ background: '#C8F169', color: '#3B5AE6' }}>
                    {s.num}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{s.title}</h3>
                    <p className="text-white/60 text-sm mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to={redirectPath}>
              <button className="mt-10 font-semibold rounded-full text-base px-8 py-3.5 transition-all duration-200 transform hover:scale-[1.03] shadow-lg" style={{ background: '#C8F169', color: '#1a1a1a' }}>
                Get started for free
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
