import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import ContactModal from "../../ui/modal/ContactModal";
import { FiSend } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Avatar = ({ imgURL }) => {
  const [extImg, setExtImg] = useState(null);

  useEffect(() => {
    if (imgURL) fetchImgs(imgURL).then(setExtImg).catch(() => {});
  }, [imgURL]);

  return (
    <div className="w-32 h-32 rounded-full shadow-xl overflow-hidden flex-shrink-0 ring-4 ring-white">
      {extImg ? (
        <img src={extImg} alt="Profile" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center text-3xl">🐾</div>
      )}
    </div>
  );
};

const SOCIAL_CONFIG = {
  Facebook: { icon: <FaFacebookF />, bg: "bg-[#1877F2]", hoverBg: "hover:bg-[#1460c8]" },
  Instagram: { icon: <FaInstagram />, bg: "bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]", hoverBg: "hover:opacity-80" },
  TikTok: { icon: <FaTiktok />, bg: "bg-[#010101]", hoverBg: "hover:bg-[#333]" },
};

const SocialPill = ({ link, label }) => {
  if (!link) return null;
  const s = SOCIAL_CONFIG[label] || { icon: null, bg: "bg-gray-600", hoverBg: "hover:bg-gray-500" };
  const isPlaceholder = link === '#' || link === '#!';
  const Tag = isPlaceholder ? 'span' : 'a';
  const props = isPlaceholder ? { onClick: () => alert("This is a sample profile. Create your own at tailsurf.com!"), role: "button" } : { href: link, target: "_blank", rel: "noopener noreferrer" };
  return (
    <Tag {...props}
      className={`group flex items-center gap-1.5 px-4 py-2 rounded-full ${s.bg} ${isPlaceholder ? 'opacity-90 cursor-pointer' : `${s.hoverBg} hover:shadow-lg hover:-translate-y-0.5`} transition-all duration-200`}>
      <span className="text-sm text-white">{s.icon}</span>
      <span className="text-[11px] font-semibold text-white">{label}</span>
    </Tag>
  );
};

const Contact = () => {
  const { profileData } = useSelector((state) => state.homeNew);
  const [isModalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState();
  const [messageSent, setMessageSent] = useState(false);

  const handleSendEmail = async () => {
    try {
      const response = await sendEmail(profileData.id, { name: formData.name, email: formData.email, message: formData.message });
      toastr.success(response);
      setMessageSent(true);
      setTimeout(() => setModalOpen(false), 3000);
    } catch (err) {
      toastr.error("Something went wrong");
    }
  };

  return (
    <div className="w-full pb-4">
      {/* Cover banner */}
      <div className="h-36 sm:h-44 rounded-t-2xl sm:rounded-t-3xl overflow-hidden relative" style={{
        background: 'linear-gradient(135deg, #655CBC 0%, #3B5AE6 50%, #8859A5 100%)'
      }}>
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(200,241,105,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(232,148,90,0.3) 0%, transparent 50%)'
        }} />
      </div>

      {/* Avatar centered, overlapping banner */}
      <div className="flex justify-center -mt-16 relative px-5">
        <Avatar imgURL={profileData?.profilePhoto} />
        {profileData?.isFoundingSitter && (
          <div className="absolute right-4 bottom-0 group">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-bold shadow-sm cursor-default" style={{ background: '#C8F169', color: '#2a3e26' }}>
              🐾 Day One Sitter
              <span className="ml-0.5 w-3 h-3 rounded-full bg-[#2a3e26]/20 text-[#2a3e26] text-[7px] flex items-center justify-center font-bold">i</span>
            </span>
            <div className="absolute bottom-full right-0 mb-2 w-48 bg-gray-900 text-white text-[9px] leading-relaxed px-3 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-20">
              One of the first pet sitters to join Tailsurf. Day One Sitters helped shape the platform and received early access to Pro features.
              <div className="absolute top-full right-4 w-2 h-2 bg-gray-900 rotate-45 -mt-1"></div>
            </div>
          </div>
        )}
      </div>

      {/* Name centered */}
      <div className="text-center mt-3 px-5">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
          {profileData?.firstName} {profileData?.lastName}
        </h1>
        {profileData?.city && (
          <p className="mt-1.5 text-[11px] font-semibold text-gray-700">
            📍 {profileData.city}, {profileData.state}
          </p>
        )}
      </div>

      {/* Bio centered */}
      {profileData?.bio && (
        <p className="text-sm text-gray-600 text-center mt-3 leading-relaxed max-w-md mx-auto px-5">
          {profileData.bio}
        </p>
      )}

      {/* Stats row */}
      <div className="flex justify-center gap-6 mt-5 px-5">
        {profileData?.profileViews > 0 && (
          <div className="text-center">
            <div className="text-xl font-bold text-[#655CBC]">{profileData.profileViews}</div>
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Views</div>
          </div>
        )}
        {profileData?.testimonials?.length > 0 && (
          <div className="text-center">
            <div className="text-xl font-bold text-[#655CBC]">5.0</div>
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Rating</div>
          </div>
        )}
        {profileData?.serviceCatalog?.length > 0 && (
          <div className="text-center">
            <div className="text-xl font-bold text-[#655CBC]">{profileData.serviceCatalog.length}</div>
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Services</div>
          </div>
        )}
        {profileData?.photoGallery?.length > 0 && (
          <div className="text-center">
            <div className="text-xl font-bold text-[#655CBC]">{profileData.photoGallery.length}</div>
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Photos</div>
          </div>
        )}
      </div>

      {/* CTA + share */}
      <div className="flex items-stretch gap-3 mt-6 px-5 sm:px-8">
        <button
          onClick={() => setModalOpen(true)}
          className="flex-1 py-4 text-base font-bold rounded-2xl text-white shadow-lg hover:shadow-xl hover:opacity-95 transition-all"
          style={{ background: '#3B5AE6' }}
        >
          Contact
        </button>
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            toastr.success("Link copied!");
          }}
          className="w-16 rounded-2xl bg-[#3B5AE6]/10 flex items-center justify-center text-[#3B5AE6] hover:bg-[#3B5AE6]/20 transition-all"
        >
          <FiSend className="text-lg" />
        </button>
      </div>

      {/* Social pills */}
      <div className="flex justify-center gap-1.5 sm:gap-2 mt-5 flex-wrap px-5">
        <SocialPill link={profileData?.socialMediaUrls?.facebook} label="Facebook" />
        <SocialPill link={profileData?.socialMediaUrls?.instagram} label="Instagram" />
        <SocialPill link={profileData?.socialMediaUrls?.tiktok} label="TikTok" />
      </div>

      {isModalOpen && (
        <ContactModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          adminName={profileData?.firstName}
          handleSend={handleSendEmail}
          formValues={(val) => setFormData(val)}
          success={messageSent}
        />
      )}
    </div>
  );
};

export default Contact;
