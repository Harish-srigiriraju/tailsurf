import { AuthForm } from "../../forms/AuthForm";
import { Logo } from "../../ui/ui/Logo";

const Register = () => {
  return (
    <div className="flex min-h-screen">
      {/* Left — Form */}
      <div className="w-full lg:w-[55%] flex flex-col px-6 sm:px-12 lg:px-20 py-8">
        <div className="mb-8"><Logo /></div>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <AuthForm />
          </div>
        </div>
      </div>

      {/* Right — Visual showcase */}
      <div className="hidden lg:flex w-[45%] relative overflow-hidden items-center justify-center" style={{ background: '#3B5AE6' }}>
        {/* Floating pet emojis */}
        <div className="absolute top-12 right-16 text-5xl" style={{ animation: 'float 7s ease-in-out infinite' }}>🐕</div>
        <div className="absolute bottom-20 left-12 text-4xl" style={{ animation: 'float 8s ease-in-out infinite reverse' }}>🐾</div>
        <div className="absolute top-1/3 left-10 text-3xl" style={{ animation: 'float 6s ease-in-out infinite 1s' }}>🦴</div>
        <div className="absolute bottom-1/3 right-10 text-3xl" style={{ animation: 'float 5s ease-in-out infinite 0.5s' }}>🐱</div>

        {/* Phone mockups */}
        <div className="relative z-10 flex items-center gap-0">
          {/* Phone 1 */}
          <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 220, transform: 'rotate(-6deg) translateX(15px)', animation: 'floatPhone 6s ease-in-out infinite' }}>
            <img src="/images/home/phone1.png" alt="Petreach profile" className="w-full" />
          </div>
          {/* Phone 2 */}
          <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 220, transform: 'rotate(4deg) translateX(-15px) translateY(20px)', animation: 'floatPhone 6s ease-in-out infinite 1.5s' }}>
            <img src="/images/home/phone2.png" alt="Petreach services" className="w-full" />
          </div>
        </div>

        {/* Floating badges */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-xl z-20" style={{ animation: 'floatPhone 5s ease-in-out infinite 0.5s' }}>
          <div className="flex items-center gap-2">
            <span className="text-yellow-400 text-xs">★★★★★</span>
            <span className="text-[11px] font-bold text-gray-800">5.0 rating</span>
          </div>
        </div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-xl z-20" style={{ animation: 'floatPhone 4s ease-in-out infinite 1s' }}>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]" style={{ background: '#43623D', color: '#fff' }}>✓</div>
            <span className="text-[11px] font-bold text-gray-800">Setup in 5 min</span>
          </div>
        </div>

        {/* Bottom text */}
        <div className="absolute bottom-6 left-0 right-0 text-center">
          <p className="text-base font-extrabold text-white">Your pet sitting business deserves the spotlight</p>
        </div>
      </div>
    </div>
  );
};

export default Register;
