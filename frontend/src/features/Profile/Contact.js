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
    <div className="w-28 h-28 sm:w-32 sm:h-32 overflow-hidden flex-shrink-0">
      {extImg ? (
        <img src={extImg} alt="Profile" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center text-3xl">🐾</div>
      )}
    </div>
  );
};

const SOCIAL_CONFIG = {
  Facebook: { icon: <FaFacebookF />, bg: "bg-[#1877F2]/10", hover: "hover:bg-[#1877F2]", text: "text-[#1877F2]" },
  Instagram: { icon: <FaInstagram />, bg: "bg-[#E1306C]/10", hover: "hover:bg-gradient-to-r hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]", text: "text-[#E1306C]" },
  TikTok: { icon: <FaTiktok />, bg: "bg-[#010101]/10", hover: "hover:bg-[#010101]", text: "text-[#010101]" },
};

const SocialPill = ({ link, label }) => {
  if (!link) return null;
  const s = SOCIAL_CONFIG[label] || { icon: null, bg: "bg-gray-100", hover: "hover:bg-gray-800", text: "text-gray-600" };
  return (
    <a href={link} target="_blank" rel="noopener noreferrer"
      className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full ${s.bg} ${s.hover} hover:text-white hover:scale-105 hover:shadow-md transition-all duration-200`}>
      <span className={`text-sm ${s.text} group-hover:text-white transition`}>{s.icon}</span>
      <span className={`text-[11px] font-semibold ${s.text} group-hover:text-white transition`}>{label}</span>
    </a>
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
    <div className="w-full pt-6 pb-4 px-5">
      {/* Profile header — photo left, info right */}
      <div className="flex items-start gap-4">
        <Avatar imgURL={profileData?.profilePhoto} />
        <div className="flex-1 min-w-0 pt-1">
          <h1 className="text-lg font-bold text-gray-900 leading-tight">
            {profileData?.firstName} {profileData?.lastName}
          </h1>
          <p className="text-[10px] font-bold text-gray-800 uppercase tracking-wider mt-0.5">
            {profileData?.serviceCatalog?.length > 0
              ? profileData.serviceCatalog.slice(0, 2).map(s => s.serviceName?.substring(0, 15)).join(" · ")
              : "PET SITTER"}
          </p>
          {profileData?.city && (
            <p className="mt-1.5 text-[11px] text-gray-500 flex items-center gap-1">
              <span>📍</span> {profileData.city}, {profileData.state}
            </p>
          )}

          {/* Social pills */}
          <div className="flex items-center gap-2 mt-3">
            <SocialPill link={profileData?.socialMediaUrls?.facebook} label="Facebook" />
            <SocialPill link={profileData?.socialMediaUrls?.instagram} label="Instagram" />
            <SocialPill link={profileData?.socialMediaUrls?.tiktok} label="TikTok" />
          </div>
        </div>
      </div>

      {/* Bio */}
      {profileData?.bio && (
        <div className="mt-4 bg-[#fef7f1] rounded-xl border border-[#E8945A]/20 px-5 py-4">
          <p className="text-[10px] font-bold text-[#E8945A] uppercase tracking-widest mb-2">About</p>
          <p className="text-sm text-gray-700 leading-relaxed">{profileData.bio}</p>
        </div>
      )}

      {/* CTA below about */}
      <div className="flex items-center gap-2 mt-4 max-w-xs">
        <button
          onClick={() => setModalOpen(true)}
          className="flex-1 py-2.5 text-sm font-bold rounded-full text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
          style={{ background: '#43623D' }}
        >
          ✉️ Contact {profileData?.firstName}
        </button>
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            toastr.success("Link copied!");
          }}
          className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:scale-105 transition-all"
        >
          <FiSend className="text-sm" />
        </button>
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
