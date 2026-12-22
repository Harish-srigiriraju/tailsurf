import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full bg-white border-t border-gray-200">
      <div className="max-w-[1200px] mx-auto py-4 px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
        <span className="text-gray-500 text-xs">
          &copy; {currentYear} Tailsurf
        </span>

        <div className="flex items-center gap-3 sm:gap-4 text-xs flex-wrap justify-center">
          <a href="/privacy" className="text-gray-500 hover:text-gray-900 transition">Privacy</a>
          <a href="/terms" className="text-gray-500 hover:text-gray-900 transition">Terms</a>
          <a href="mailto:info.tailsurf@gmail.com" className="text-gray-500 hover:text-gray-900 transition">Contact</a>
          <a href="https://www.instagram.com/tailsurf.com/" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-semibold hover:scale-105 transition-all"
            style={{ background: 'linear-gradient(135deg, #833AB4, #E1306C, #F77737)' }}>
            <FaInstagram className="text-sm" />
            Follow us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
