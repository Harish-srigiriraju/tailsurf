import { Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="px-6 sm:px-8 py-8 flex flex-col items-center justify-center text-center rounded-b-3xl" style={{ background: '#faf0f4' }}>
      <p className="text-[11px] text-gray-500 leading-relaxed max-w-md mb-5">This profile is self-published using Tailsurf software. Tailsurf does not verify, endorse, or insure any provider listed on this page.</p>
      <Logo size="sm" />
      <Link to="/register" className="mt-3">
        <button className="px-8 py-3 text-sm font-bold rounded-full text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all" style={{ background: '#3B5AE6' }}>
          Start your page
        </button>
      </Link>
      <p className="text-gray-400 text-[10px] mt-4">&copy; {year} TAILSURF LLC. All Rights Reserved. · <a href="/terms" className="hover:underline">Terms</a> · <a href="/privacy" className="hover:underline">Privacy</a></p>
    </div>
  );
};

export default Footer;
