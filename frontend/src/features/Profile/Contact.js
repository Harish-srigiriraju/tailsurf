import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import ContactModal from "../../ui/modal/ContactModal";
import { FiSend } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const Avatar = ({ imgURL }) => {
  const [extImg, setExtImg] = useState(null);

  useEffect(() => {
    if (imgURL) fetchImgs(imgURL).then(setExtImg).catch(() => {});
  }, [imgURL]);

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

const SOCIAL_ICONS = {
  Facebook: <FaFacebookF />,
  Instagram: <FaInstagram />,
  TikTok: <FaTiktok />,
};

const SocialIcon = ({ link, label }) => {
  if (!link) return null;
  const icon = SOCIAL_ICONS[label];
  if (!icon) return null;
  const isPlaceholder = link === '#' || link === '#!';
  const Tag = isPlaceholder ? 'span' : 'a';
  const props = isPlaceholder ? { onClick: () => alert("This is a sample profile. Create your own at tailsurf.com!"), role: "button" } : { href: link, target: "_blank", rel: "noopener noreferrer" };
  return (
    <Tag {...props}
      className="w-12 h-12 rounded-full flex items-center justify-center text-gray-800 hover:bg-black/10 hover:scale-110 transition-all duration-200 cursor-pointer">
      <span className="text-2xl">{icon}</span>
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
    <div className="w-full px-6 sm:px-8 pt-8 pb-8">
      <div className="flex flex-col items-center text-center">
        <Avatar imgURL={profileData?.profilePhoto} />

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mt-4" style={{ fontFamily: "'DM Sans', 'Inter', sans-serif" }}>
          {profileData?.firstName} {profileData?.lastName}
        </h1>

        {profileData?.isFoundingSitter && (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold mt-2 cursor-default" style={{ background: '#C8F169', color: '#2a3e26' }}>
            🐾 Day One Sitter
          </span>
        )}

        {profileData?.city && (
          <p className="mt-2 text-sm font-medium" style={{ color: '#3d5a3d' }}>
            {profileData.city}, {profileData.state}
          </p>
        )}

        {profileData?.bio && (
          <p className="text-[15px] mt-3 leading-relaxed font-normal" style={{ color: '#3d5a3d' }}>
            {profileData.bio}
          </p>
        )}

        <div className="flex items-center gap-6 mt-5">
          <SocialIcon link={profileData?.socialMediaUrls?.instagram} label="Instagram" />
          <SocialIcon link={profileData?.socialMediaUrls?.tiktok} label="TikTok" />
          <SocialIcon link={profileData?.socialMediaUrls?.facebook} label="Facebook" />
        </div>
      </div>

      <button
        onClick={() => setModalOpen(true)}
        className="w-full mt-6 py-4 text-base font-bold rounded-2xl text-white shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-200"
        style={{ background: '#655CBC' }}
      >
        Contact {profileData?.firstName}
      </button>

      <button
        onClick={() => {
          navigator.clipboard.writeText(window.location.href);
          toastr.success("Link copied!");
        }}
        className="w-full mt-2 py-3 text-sm font-semibold rounded-2xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
      >
        <FiSend className="text-sm" /> Share profile
      </button>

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
