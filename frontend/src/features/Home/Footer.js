import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full bg-white border-t border-gray-200">
      <div className="max-w-[1200px] mx-auto py-8 px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src="./images/home/dog1.png" alt="logo" className="w-6 h-5 object-contain opacity-60" />
          <span className="text-gray-600 text-sm font-medium">
            &copy; {currentYear} Petreach
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <a href="/privacy" className="text-gray-600 font-medium hover:text-gray-900 transition">Privacy</a>
          <a href="/terms" className="text-gray-600 font-medium hover:text-gray-900 transition">Terms</a>
          <a href="mailto:support@petreach.io" className="text-gray-600 font-medium hover:text-gray-900 transition">Contact</a>
        </div>

        <a href="https://www.instagram.com/petreach.io/" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold hover:scale-105 hover:shadow-lg transition-all duration-200"
          style={{ background: 'linear-gradient(135deg, #833AB4, #E1306C, #F77737)' }}>
          <FaInstagram className="text-lg" />
          Follow us
        </a>
      </div>
    </div>
  );
};

export default Footer;
