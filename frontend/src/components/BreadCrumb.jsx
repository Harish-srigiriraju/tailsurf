import { Link, useLocation } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);
  const lastSegment = pathnames[pathnames.length - 1];

  const label = lastSegment
    ? decodeURIComponent(lastSegment)
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase())
    : "";

  return (
    <nav className="text-sm my-4" aria-label="Breadcrumb">
      <ol className="flex items-center flex-wrap space-x-2">
        <Link to='/'>
          <li className="flex items-center space-x-2">
            <span className={`text-lg font-medium transition-colors duration-200 hover:text-[#655CBC] ${!lastSegment ? 'text-[#655CBC] font-semibold' : 'text-gray-600'}`}>Home</span>
            <FaChevronRight className="text-gray-400 text-xs" />
          </li>
        </Link>
        <Link to='/profile'>
          <li className="flex items-center space-x-2">
            <span className={`text-lg font-medium transition-colors duration-200 hover:text-[#655CBC] ${lastSegment === 'profile' ? 'text-[#655CBC] font-semibold' : 'text-gray-600'}`}>Profile</span>
            <FaChevronRight className="text-gray-400 text-xs" />
          </li>
        </Link>
        <Link to="/dashboard">
          <li className="flex items-center space-x-2">
            <span className={`text-lg font-medium transition-colors duration-200 hover:text-[#655CBC] ${lastSegment === 'admin' ? 'text-[#655CBC] font-semibold' : 'text-gray-600'}`}>Dashboard</span>
            <FaChevronRight className="text-gray-400 text-xs" />
          </li>
        </Link>
        {lastSegment && lastSegment !== 'profile' && lastSegment !== 'admin' && (
          <li className="flex items-center">
            <span className="text-lg font-semibold text-[#655CBC]">{label}</span>
          </li>
        )}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
