import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import ContactModal from "../../ui/modal/ContactModal";
import { FiSend } from "react-icons/fi";

const Avatar = ({ imgURL }) => {
  const [extImg, setExtImg] = useState(null);

  useEffect(() => {
    if (imgURL) fetchImgs(imgURL).then(setExtImg).catch(() => {});
  }, [imgURL]);

  return (
    <div className="w-24 h-24 rounded-full bg-white p-1 flex justify-center items-center overflow-hidden mx-auto shadow-xl -mt-14 relative z-10">
      {extImg ? (
        <img src={extImg} alt="Profile" className="w-full h-full object-cover rounded-full" />
      ) : (
        <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-2xl">🐾</div>
      )}
    </div>
  );
};

const SocialPill = ({ link, imgURL, label }) => {
  if (!link) return null;
  return (
    <a href={link} target="_blank" rel="noopener noreferrer"
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 hover:scale-105 transition-all">
      <img src={imgURL} alt="" className="w-3.5 h-3.5" />
      <span className="text-[11px] font-semibold text-gray-600">{label}</span>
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
    <div className="w-full">
      {/* Vibrant abstract header */}
      <div className="h-40 relative overflow-hidden rounded-t-3xl">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse at 20% 50%, #1a5276 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, #e67e22 0%, transparent 40%),
            radial-gradient(ellipse at 50% 80%, #c0392b 0%, transparent 45%),
            radial-gradient(ellipse at 10% 10%, #2980b9 0%, transparent 50%),
            radial-gradient(ellipse at 90% 90%, #d4a03c 0%, transparent 40%),
            linear-gradient(135deg, #1a3c5e 0%, #c0705b 40%, #e8a87c 60%, #2471a3 100%)
          `
        }} />
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(circle at 30% 40%, rgba(255,255,255,0.1) 0%, transparent 30%),
            radial-gradient(circle at 70% 60%, rgba(0,0,0,0.15) 0%, transparent 35%)
          `
        }} />
        {/* Decorative swirl shapes */}
        <div className="absolute top-4 right-8 w-20 h-20 rounded-full border-4 border-white/10" />
        <div className="absolute bottom-6 left-6 w-12 h-12 rounded-full bg-white/5" />
        <div className="absolute top-10 left-1/3 w-8 h-8 rounded-full bg-orange-400/20" />
      </div>

      <div className="px-6 pb-6 flex flex-col items-center text-center bg-white">
        <Avatar imgURL={profileData?.profilePhoto} />

        <h1 className="text-xl font-bold text-gray-900 mt-3">
          {profileData?.firstName} {profileData?.lastName}
        </h1>

        <p className="text-xs text-gray-400 mt-1 max-w-sm leading-relaxed">
          {profileData?.bio}
        </p>

        {profileData?.city && (
          <p className="mt-1.5 text-[11px] text-gray-400">
            📍 {profileData.city}, {profileData.state}
          </p>
        )}

        <div className="flex items-center gap-2 mt-4 w-full max-w-xs">
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 py-2.5 text-sm font-bold rounded-full text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
            style={{ background: 'linear-gradient(135deg, #1a5276, #2471a3)' }}
          >
            Contact
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              toastr.success("Link copied!");
            }}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:scale-105 transition-all"
          >
            <FiSend className="text-sm" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <SocialPill link={profileData?.socialMediaUrls?.facebook} imgURL="/images/profile/facebook.png" label="Facebook" />
          <SocialPill link={profileData?.socialMediaUrls?.instagram} imgURL="/images/profile/instagram.png" label="Instagram" />
          <SocialPill link={profileData?.socialMediaUrls?.tiktok} imgURL="/images/profile/tiktok.png" label="TikTok" />
        </div>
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
