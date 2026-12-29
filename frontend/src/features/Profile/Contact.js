import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import { FiSend } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Avatar = ({ imgURL, resolvedUrl }) => {
  const [extImg, setExtImg] = useState(resolvedUrl || null);

  useEffect(() => {
    if (resolvedUrl) { setExtImg(resolvedUrl); return; }
    if (imgURL) fetchImgs(imgURL).then(setExtImg).catch(() => {});
  }, [imgURL, resolvedUrl]);

  return (
    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden flex-shrink-0" style={{ boxShadow: '0 0 0 4px #655CBC' }}>
      {extImg ? (
        <img src={extImg} alt="Profile" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center text-4xl">🐾</div>
      )}
    </div>
  );
};

const SOCIAL_CONFIG = {
  Facebook: { icon: <FaFacebookF />, color: '#fff', bg: '#1877F2' },
  Instagram: { svg: true },
  TikTok: { icon: <FaTiktok />, color: '#fff', bg: '#010101' },
  Rover: { icon: <span style={{ fontSize: 14 }}>🐾</span>, color: '#fff', bg: '#00A857' },
};

const SocialIcon = ({ link, label }) => {
  if (!link) return null;
  const config = SOCIAL_CONFIG[label];
  if (!config) return null;
  const isPlaceholder = link === '#' || link === '#!';
  const Tag = isPlaceholder ? 'span' : 'a';
  const props = isPlaceholder ? { onClick: () => {}, role: "button" } : { href: link, target: "_blank", rel: "noopener noreferrer" };
  return (
    <Tag {...props}
      className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-50 hover:bg-gray-100 hover:scale-105 transition-all duration-200 cursor-pointer">
      {config.svg ? (
        <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ig-grad" x1="6.5" y1="41.5" x2="41.5" y2="6.5" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FED576"/><stop offset=".26" stopColor="#F47133"/><stop offset=".52" stopColor="#BC3081"/><stop offset=".76" stopColor="#4C63D2"/>
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#ig-grad)"/>
          <path d="M24 14.4c3.1 0 3.5 0 4.7.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.7s0 3.5-.1 4.7c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.7.1s-3.5 0-4.7-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.7s0-3.5.1-4.7c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.7-.1m0-2.4c-3.2 0-3.6 0-4.8.1-1.3.1-2.1.2-2.9.5-.8.3-1.5.7-2.1 1.4-.7.7-1.1 1.3-1.4 2.1-.3.8-.5 1.6-.5 2.9-.1 1.3-.1 1.6-.1 4.8s0 3.6.1 4.8c.1 1.3.2 2.1.5 2.9.3.8.7 1.5 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.5 1.3.1 1.6.1 4.8.1s3.6 0 4.8-.1c1.3-.1 2.1-.2 2.9-.5.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.5-2.9.1-1.3.1-1.6.1-4.8s0-3.6-.1-4.8c-.1-1.3-.2-2.1-.5-2.9-.3-.8-.7-1.5-1.4-2.1-.7-.7-1.3-1.1-2.1-1.4-.8-.3-1.6-.5-2.9-.5-1.3-.1-1.6-.1-4.8-.1z" fill="#fff"/>
          <circle cx="24" cy="24" r="5.2" stroke="#fff" strokeWidth="2.2" fill="none"/>
          <circle cx="30.8" cy="17.2" r="1.3" fill="#fff"/>
        </svg>
      ) : (
        <span className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: config.bg, color: config.color }}>
          <span className="text-sm">{config.icon}</span>
        </span>
      )}
      <span className="text-sm font-semibold text-gray-800">{label}</span>
    </Tag>
  );
};

const Contact = () => {
  const { profileData } = useSelector((state) => state.homeNew);
  const navigate = useNavigate();

  const profileUsername = profileData?.userName || profileData?.firstName?.toLowerCase() || "";

  return (
    <div className="w-full px-6 sm:px-8 pt-8 pb-8">
      <div className="flex flex-col items-center text-center">
        <Avatar imgURL={profileData?.profilePhoto} resolvedUrl={profileData?.profilePhotoUrl} />

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-4" style={{ fontFamily: "'DM Sans', 'Inter', sans-serif", color: '#1a1a1a' }}>
          {profileData?.firstName} {profileData?.lastName}
        </h1>

        {profileData?.city && (
          <p className="mt-2 text-sm font-medium text-gray-500">
            {profileData.city}, {profileData.state}{profileData.zipCode ? ` ${profileData.zipCode}` : ""}
          </p>
        )}

        {profileData?.bio && (
          <p className="text-[15px] mt-3 leading-relaxed font-normal text-gray-600">
            {profileData.bio}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
          <SocialIcon link={profileData?.socialMediaUrls?.facebook} label="Facebook" />
          <SocialIcon link={profileData?.socialMediaUrls?.instagram} label="Instagram" />
          <SocialIcon link={profileData?.socialMediaUrls?.rover} label="Rover" />
          <SocialIcon link={profileData?.socialMediaUrls?.tiktok} label="TikTok" />
        </div>
      </div>

      <button
        onClick={() => {
          if (Boolean(profileData?.unclaimed)) {
            toastr.info(`${profileData?.firstName} hasn't set up messaging yet. Check back soon!`);
          } else {
            navigate(`/contact/${profileUsername}`);
          }
        }}
        className="w-full mt-6 py-4 text-base font-bold rounded-2xl text-white shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-200"
        style={{ background: '#655CBC' }}
      >
        Contact {profileData?.firstName}
      </button>

      <button
        onClick={() => {
          const username = profileData?.userName || window.location.pathname.split("/").pop();
          const shareUrl = `https://api.tailsurf.com/share/${username}`;
          if (navigator.share) {
            navigator.share({ title: `${profileData?.firstName || username} on tailsurf`, url: shareUrl }).catch(() => {});
          } else {
            navigator.clipboard.writeText(shareUrl);
          }
          toastr.success("Link copied!");
        }}
        className="w-full mt-2 py-3 text-sm font-semibold rounded-2xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
      >
        <FiSend className="text-sm" /> Share profile
      </button>
    </div>
  );
};

export default Contact;
