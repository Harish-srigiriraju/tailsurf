import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="px-5 py-6 flex flex-col items-center justify-center text-center bg-[#f3eef8]">
      <p className="text-gray-500 text-sm font-medium mb-3">Want your own page like this?</p>
      <Link to="/register">
        <button className="px-6 py-2.5 font-bold rounded-full text-white text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all" style={{ background: '#8859A5' }}>
          Create your own Petreach
        </button>
      </Link>
      <p className="text-gray-400 text-[10px] mt-3">Profile powered by Petreach — a website tool for pet sitters</p>
      <p className="text-gray-300 text-[9px] mt-1">&copy; {year} Petreach. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
