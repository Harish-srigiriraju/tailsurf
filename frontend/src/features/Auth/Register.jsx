import { AuthForm } from "../../forms/AuthForm";
import { Logo } from "../../ui/ui/Logo";

const Register = () => {
  return (
    <div className="flex min-h-screen min-h-[100dvh]">
      {/* Left — Form (scrollable) */}
      <div className="w-full lg:w-[55%] flex flex-col px-5 sm:px-12 lg:px-20 py-5 lg:py-8 overflow-y-auto h-screen h-[100dvh]">
        <div className="mb-3 lg:mb-8 flex-shrink-0"><Logo /></div>
        <div className="flex-1 flex items-start lg:items-center justify-center">
          <div className="w-full max-w-md pb-8">
            <AuthForm />
          </div>
        </div>
      </div>

      {/* Right — Visual showcase (fixed, desktop only) */}
      <div className="hidden lg:flex w-[45%] fixed right-0 top-0 h-screen h-[100dvh] overflow-hidden flex-col items-center justify-center py-10 px-8" style={{ background: '#655CBC' }}>
        <div className="text-center mb-8">
          <p className="text-xl font-extrabold text-white leading-snug mb-4">Your pet sitting business deserves the spotlight</p>
        </div>
        <div className="relative z-10 flex items-center gap-0 mb-8">
          <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 200, transform: 'rotate(-6deg) translateX(15px)', animation: 'floatPhone 6s ease-in-out infinite' }}>
            <img src="/images/home/phone1.png" alt="Tailsurf profile" className="w-full" />
          </div>
          <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 200, transform: 'rotate(4deg) translateX(-15px) translateY(15px)', animation: 'floatPhone 6s ease-in-out infinite 1.5s' }}>
            <img src="/images/home/phone2.png" alt="Tailsurf services" className="w-full" />
          </div>
        </div>
        <div className="rounded-2xl px-6 py-2.5 shadow-xl" style={{ background: '#FF6600', animation: 'floatPhone 4s ease-in-out infinite 1s' }}>
          <span className="text-sm font-bold text-white">Setup in 5 min</span>
        </div>
      </div>
    </div>
  );
};

export default Register;
