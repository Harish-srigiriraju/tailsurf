import { Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="px-5 py-8 flex flex-col items-center justify-center text-center bg-white">
      <Logo size="sm" />
      <Link to="/register" className="block w-full mt-4">
        <button className="w-full py-4 text-base font-bold rounded-2xl text-white bg-gray-900 shadow-lg hover:bg-gray-800 hover:shadow-xl hover:scale-[1.01] transition-all">
          Start your page
        </button>
      </Link>
      <p className="text-gray-400 text-[10px] mt-4">Profile powered by Petreach — a website tool for pet sitters</p>
      <p className="text-gray-300 text-[9px] mt-1">&copy; {year} Petreach. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
