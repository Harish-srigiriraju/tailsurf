import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Footer = () => {
  const year = new Date().getFullYear();
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const isUnclaimed = Boolean(profileData?.unclaimed);

  return (
    <div className="px-6 sm:px-8 py-8 flex flex-col items-center justify-center text-center">
      <p className="text-[11px] text-gray-700 leading-relaxed max-w-md mb-5">
        {isUnclaimed
          ? "This profile was created from publicly available information. Tailsurf does not verify, endorse, or insure any provider."
          : "This profile is self-published using Tailsurf software. Tailsurf does not verify, endorse, or insure any provider listed on this page."}
      </p>
      {isUnclaimed ? (
        <Link to={`/register?claim=${profileData?.userName || ''}`}>
          <button className="px-8 py-3 text-sm font-bold rounded-full text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all" style={{ background: '#43623D' }}>
            Claim this page
          </button>
        </Link>
      ) : (
        <Link to="/register">
          <button className="px-8 py-3 text-sm font-bold rounded-full text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all" style={{ background: '#655CBC' }}>
            Start your page
          </button>
        </Link>
      )}
      {isUnclaimed && (
        <a href="mailto:info.tailsurf@gmail.com?subject=Remove%20my%20profile" className="text-[10px] text-gray-500 mt-3 hover:underline">Not you? Request removal</a>
      )}
      <p className="text-gray-600 text-[10px] mt-4">&copy; {year} TAILSURF LLC. All Rights Reserved. · <a href="/terms" className="hover:underline">Terms</a> · <a href="/privacy" className="hover:underline">Privacy</a></p>
    </div>
  );
};

export default Footer;
