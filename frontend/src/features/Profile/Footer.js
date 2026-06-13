import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="bg-gradient-to-r from-[#655CBC] to-[#AA7FFF] px-5 py-6 text-center">
      <p className="text-white/70 text-xs mb-2">Want your own page like this?</p>
      <h3 className="text-white text-base font-bold mb-3">Create your own Petreach</h3>
      <Link to="/register">
        <button className="px-5 py-2 bg-white text-[#655CBC] font-bold rounded-full text-xs shadow hover:shadow-lg hover:scale-105 transition-all">
          Get Started — It's Free
        </button>
      </Link>
      <p className="text-white/30 text-[9px] mt-4">&copy; {year} Petreach. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
