import { Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="px-5 py-8 flex flex-col items-center justify-center text-center bg-white">
      <Logo size="sm" />
      <Link to="/register" className="mt-4">
        <button className="px-8 py-3 text-sm font-bold rounded-full text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all" style={{ background: '#3B5AE6' }}>
          Start your page
        </button>
      </Link>
      <p className="text-gray-400 text-[10px] mt-4">Profile powered by Petreach — a website tool for pet sitters</p>
      <p className="text-gray-300 text-[9px] mt-1">&copy; {year} Petreach. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
