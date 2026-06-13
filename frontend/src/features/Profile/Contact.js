import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import ContactModal from "../../ui/modal/ContactModal";

const Avatar = ({ imgURL }) => {
  const [extImg, setExtImg] = useState(null);

  useEffect(() => {
    if (imgURL) fetchImgs(imgURL).then(setExtImg).catch(() => {});
  }, [imgURL]);

  return (
    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#AA7FFF] to-[#D5A5E3] p-1 flex justify-center items-center overflow-hidden mx-auto shadow-lg">
      {extImg ? (
        <img src={extImg} alt="Profile" className="w-full h-full object-cover rounded-full" />
      ) : (
        <div className="w-full h-full rounded-full bg-white/20 flex items-center justify-center text-2xl">🐾</div>
      )}
    </div>
  );
};

const SocialPill = ({ link, imgURL, label }) => {
  if (!link) return null;
  return (
    <a href={link} target="_blank" rel="noopener noreferrer"
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:scale-105 transition-all">
      <img src={imgURL} alt="" className="w-3.5 h-3.5 brightness-200" />
      <span className="text-[11px] font-semibold text-white/90">{label}</span>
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
    <div className="bg-gradient-to-b from-[#3C2D4D] to-[#4a3660] text-white w-full">
      <div className="px-6 py-8 flex flex-col items-center text-center">
        <Avatar imgURL={profileData?.profilePhoto} />

        <h1 className="text-xl sm:text-2xl font-bold mt-4">
          {profileData?.firstName} {profileData?.lastName}
        </h1>

        <p className="text-[11px] mt-1 font-bold text-white/50 uppercase tracking-wider">
          {profileData?.serviceCatalog?.length > 0
            ? profileData.serviceCatalog.slice(0, 3).map(s => s.serviceName?.substring(0, 25)).join(" · ").toUpperCase()
            : "PET SITTER"}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-white/70 max-w-md">
          {profileData?.bio}
        </p>

        {profileData?.city && (
          <p className="mt-2 text-[11px] text-white/40">
            📍 {profileData.city}, {profileData.state} ({profileData.zipCode})
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <SocialPill link={profileData?.socialMediaUrls?.facebook} imgURL="/images/profile/facebook.png" label="Facebook" />
          <SocialPill link={profileData?.socialMediaUrls?.instagram} imgURL="/images/profile/instagram.png" label="Instagram" />
          <SocialPill link={profileData?.socialMediaUrls?.tiktok} imgURL="/images/profile/tiktok.png" label="TikTok" />
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="mt-5 px-8 py-2.5 text-sm font-bold rounded-full bg-gradient-to-r from-[#AA7FFF] to-[#D5A5E3] shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        >
          Contact {profileData?.firstName}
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
