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
    <div className="w-24 h-24 rounded-full bg-white p-1 flex justify-center items-center overflow-hidden mx-auto shadow-lg -mt-14 relative z-10">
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
      <div className="h-32 bg-gradient-to-r from-[#c0705b] via-[#d4896e] to-[#b8654f] relative">
        <div className="absolute inset-0 opacity-30" style={{ background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.15\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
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
            style={{ background: '#c0705b' }}
          >
            Contact
          </button>
          <button
            onClick={() => {
              const url = window.location.href;
              navigator.clipboard.writeText(url);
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
