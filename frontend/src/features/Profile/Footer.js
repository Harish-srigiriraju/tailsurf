import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="px-5 py-6 text-center bg-[#faf8f7]">
      <p className="text-gray-400 text-xs mb-2">Want your own page like this?</p>
      <Link to="/register">
        <button className="px-6 py-2.5 font-bold rounded-full text-white text-xs shadow hover:shadow-lg hover:scale-105 transition-all" style={{ background: '#c0705b' }}>
          Create your own Petreach
        </button>
      </Link>
      <p className="text-gray-300 text-[9px] mt-4">&copy; {year} Petreach. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
