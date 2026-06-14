import { Link } from "react-router-dom";
import useUserRedirect from "../../hooks/useUserRedirect";

export const SampleProfile = () => {
  const redirectPath = useUserRedirect();

  return (
    <div className="w-full px-6 sm:px-10 bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center pt-20 lg:pt-28 mb-14">
          <h2 className="font-bold text-3xl sm:text-4xl lg:text-[56px] text-gray-900 leading-tight tracking-tight">
            This is what your clients{" "}
            <span style={{ color: '#43623D' }}>will see</span>
          </h2>
          <p className="text-gray-500 text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
            A beautiful profile at petreach.io/yourname with your services, pricing, photo gallery, testimonials, and request calendar.
          </p>
        </div>

        {/* Vibrant showcase section */}
        <div className="relative rounded-[40px] overflow-hidden py-16 lg:py-24 px-8" style={{ background: '#655CBC' }}>
          {/* Corner pet photos */}
          <div className="absolute top-6 left-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(-8deg)', animation: 'float 7s ease-in-out infinite' }}>
            <img src="./images/home/pet3.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-6 right-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(6deg)', animation: 'float 8s ease-in-out infinite reverse' }}>
            <img src="./images/home/pet4.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-6 left-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(5deg)', animation: 'float 6s ease-in-out infinite 1s' }}>
            <img src="./images/home/pet1.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-6 right-6 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden lg:block" style={{ transform: 'rotate(-5deg)', animation: 'float 9s ease-in-out infinite 0.5s' }}>
            <img src="./images/home/pet2.jpg" alt="" className="w-full h-full object-cover" />
          </div>

          {/* Phone mockups — center */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-0 relative">
            <div className="relative z-10" style={{ transform: 'rotate(-6deg) translateX(20px)' }}>
              <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 240 }}>
                <img src="./images/home/phone1.png" alt="Petreach profile" className="w-full" style={{ animation: 'floatPhone 6s ease-in-out infinite' }} />
              </div>
            </div>
            <div className="relative z-20" style={{ transform: 'rotate(4deg) translateX(-20px) translateY(20px)' }}>
              <div className="rounded-[28px] overflow-hidden shadow-2xl border-[6px] border-gray-900 bg-white" style={{ width: 240 }}>
                <img src="./images/home/phone2.png" alt="Petreach services" className="w-full" style={{ animation: 'floatPhone 6s ease-in-out infinite 1.5s' }} />
              </div>
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="mt-12 pb-20 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to={redirectPath}>
            <button className="font-semibold text-gray-900 rounded-full text-base px-8 py-3.5 transition-all duration-200 transform hover:scale-[1.03] shadow-sm" style={{ background: '#C8F169' }}>
              Create your free profile
            </button>
          </Link>
          <Link to="/profile/sarah-3">
            <button className="font-semibold text-gray-900 rounded-full text-base px-8 py-3.5 border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200">
              See a sample profile →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
