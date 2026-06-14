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
    <div className="w-28 h-28 rounded-full bg-white p-1.5 shadow-xl overflow-hidden flex-shrink-0">
      {extImg ? (
        <img src={extImg} alt="Profile" className="w-full h-full object-cover rounded-full" />
      ) : (
        <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-3xl">🐾</div>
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
  return (
    <a href={link} target="_blank" rel="noopener noreferrer"
      className={`group flex items-center gap-1.5 px-4 py-2 rounded-full ${s.bg} ${s.hoverBg} hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}>
      <span className="text-sm text-white">{s.icon}</span>
      <span className="text-[11px] font-semibold text-white">{label}</span>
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
    <div className="w-full pb-4 px-5">
      {/* Avatar overlapping top */}
      <div className="flex justify-center -mt-16">
        <Avatar imgURL={profileData?.profilePhoto} />
      </div>

      {/* Name + subtitle centered */}
      <div className="text-center mt-3">
        <h1 className="text-xl font-bold text-gray-900">
          {profileData?.firstName} {profileData?.lastName}
        </h1>
        {profileData?.isFoundingSitter && (
          <span className="inline-flex items-center gap-1 mt-1.5 px-3 py-1 rounded-full text-[10px] font-bold" style={{ background: 'linear-gradient(135deg, #f5e6ff 0%, #fff0e6 100%)', color: '#8859A5' }}>
            <span>🐾</span> Founding Pet Sitter
          </span>
        )}
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-0.5">
          {profileData?.serviceCatalog?.length > 0
            ? profileData.serviceCatalog.slice(0, 2).map(s => s.serviceName?.substring(0, 15)).join(" · ")
            : "PET SITTER"}
        </p>
        {profileData?.city && (
          <p className="mt-1.5 text-[11px] font-semibold text-gray-700">
            📍 {profileData.city}, {profileData.state}
          </p>
        )}
      </div>

      {/* Bio centered */}
      {profileData?.bio && (
        <p className="text-sm text-gray-600 text-center mt-3 leading-relaxed max-w-md mx-auto">
          {profileData.bio}
        </p>
      )}

      {/* CTA + share — matching reference exactly */}
      <div className="flex items-stretch gap-3 mt-6 px-4">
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
      <div className="flex justify-center gap-2 mt-5">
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
