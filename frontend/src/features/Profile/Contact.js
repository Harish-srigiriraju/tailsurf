import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import ContactModal from "../../ui/modal/ContactModal";
import { FiSend } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const HeroPhoto = ({ imgURL }) => {
  const [extImg, setExtImg] = useState(null);

  useEffect(() => {
    if (imgURL) fetchImgs(imgURL).then(setExtImg).catch(() => {});
  }, [imgURL]);

  return (
    <div className="w-full aspect-[4/3] relative overflow-hidden rounded-t-3xl">
      {extImg ? (
        <>
          <img src={extImg} alt="Profile" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, transparent 40%, #faf0f4 100%)'
          }} />
        </>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-5xl" style={{
          background: 'linear-gradient(135deg, #e8deff 0%, #f0e6ff 50%, #ffe6f0 100%)'
        }}>
          🐾
        </div>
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
      className="w-10 h-10 rounded-full flex items-center justify-center text-[#655CBC]/60 hover:text-[#655CBC] hover:bg-[#655CBC]/10 transition-all duration-200 cursor-pointer">
      <span className="text-lg">{icon}</span>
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
    <div className="w-full">
      <HeroPhoto imgURL={profileData?.profilePhoto} />

      <div className="px-6 sm:px-8 -mt-4 relative pb-8">
        {profileData?.isFoundingSitter && (
          <div className="mb-3">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm cursor-default" style={{ background: '#C8F169', color: '#2a3e26' }}>
              🐾 Day One Sitter
            </span>
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
          {profileData?.firstName} {profileData?.lastName}
        </h1>

        {profileData?.city && (
          <p className="mt-1 text-sm text-gray-500">
            {profileData.city}, {profileData.state}
          </p>
        )}

        {profileData?.bio && (
          <p className="text-[15px] text-gray-600 mt-3 leading-relaxed">
            {profileData.bio}
          </p>
        )}

        <div className="flex items-center gap-2 mt-5">
          <SocialIcon link={profileData?.socialMediaUrls?.facebook} label="Facebook" />
          <SocialIcon link={profileData?.socialMediaUrls?.instagram} label="Instagram" />
          <SocialIcon link={profileData?.socialMediaUrls?.tiktok} label="TikTok" />
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="w-full mt-5 py-4 text-base font-bold rounded-2xl text-white shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-200"
          style={{ background: '#3B5AE6' }}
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
