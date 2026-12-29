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
  Instagram: { icon: <FaInstagram />, color: '#fff', bg: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', radius: '22%' },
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
  const isGradient = config.bg.includes('gradient');
  return (
    <Tag {...props}
      className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-50 hover:bg-gray-100 hover:scale-105 transition-all duration-200 cursor-pointer">
      <span className="w-7 h-7 flex items-center justify-center flex-shrink-0"
        style={{ background: config.bg, color: config.color, borderRadius: config.radius || '50%' }}>
        <span className="text-sm">{config.icon}</span>
      </span>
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
