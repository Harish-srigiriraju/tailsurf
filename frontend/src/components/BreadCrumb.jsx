import { Link, useLocation } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const ROUTE_LABELS = {
  "dashboard": "Dashboard",
  "profile": "Profile",
  "create": "Create Profile",
  "bookings": "Calendar Requests",
  "availability": "Availability",
  "analytics": "Analytics",
  "billing": "Billing",
  "manage-plan": "Manage Plan",
};

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const crumbs = pathnames.map((segment, index) => {
    const to = "/" + pathnames.slice(0, index + 1).join("/");
    const label = ROUTE_LABELS[segment] || decodeURIComponent(segment).replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
    const isLast = index === pathnames.length - 1;
    return { to, label, isLast };
  });

  return (
    <nav className="text-sm my-4" aria-label="Breadcrumb">
      <ol className="flex items-center flex-wrap space-x-2">
        <Link to="/">
          <li className="flex items-center space-x-2">
            <span className={`text-lg font-medium transition-colors duration-200 hover:text-[#655CBC] ${crumbs.length === 0 ? 'text-[#655CBC] font-semibold' : 'text-gray-600'}`}>Home</span>
            {crumbs.length > 0 && <FaChevronRight className="text-gray-400 text-xs" />}
          </li>
        </Link>
        {crumbs.map((crumb, i) => (
          crumb.isLast ? (
            <li key={i} className="flex items-center">
              <span className="text-lg font-semibold text-[#655CBC]">{crumb.label}</span>
            </li>
          ) : (
            <Link key={i} to={crumb.to}>
              <li className="flex items-center space-x-2">
                <span className="text-lg font-medium transition-colors duration-200 hover:text-[#655CBC] text-gray-600">{crumb.label}</span>
                <FaChevronRight className="text-gray-400 text-xs" />
              </li>
            </Link>
          )
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
