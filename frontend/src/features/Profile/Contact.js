import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import ContactModal from "../../ui/modal/ContactModal";

const Avatar = ({ imgURL }) => {
  const [extImg, setExtImg] = useState(null);

  useEffect(() => {
    const fetchExtImages = async () => {
      if (imgURL) {
        try {
          const extImgUrl = await fetchImgs(imgURL);
          setExtImg(extImgUrl);
        } catch (err) {}
      }
    };
    fetchExtImages();
  }, [imgURL]);

  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-0.5 flex justify-center items-center overflow-hidden mx-auto">
      <img src={extImg} alt="Profile" className="w-full h-full object-cover rounded-full" />
    </div>
  );
};

const ImageButton = ({ link, imgURL, btnText }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className={`${!link && 'hidden'} group flex items-center gap-2 px-3 pr-4 h-9 rounded-full border border-white/30 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:scale-105`}
  >
    <img src={imgURL} alt="" className="w-4 h-4 group-hover:brightness-125 transition" />
    <span className="text-xs font-semibold text-white">{btnText}</span>
  </a>
);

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
    <div className="bg-[#3C2D4D] text-white w-full">
      <div className="px-6 py-8 flex flex-col items-center text-center">
        <Avatar imgURL={profileData?.profilePhoto} />

        <h1 className="text-xl sm:text-2xl font-bold mt-4 underline underline-offset-4 decoration-[#970AFF]">
          {profileData?.firstName} {profileData?.lastName}
        </h1>

        <p className="text-xs mt-1 font-bold text-white/70">
          {profileData?.serviceCatalog?.length > 0
            ? profileData.serviceCatalog.slice(0, 3).map(s => s.serviceName?.substring(0, 25)).join(" / ").toUpperCase()
            : "PET SITTER"}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-white/80 max-w-md">
          {profileData?.bio}
        </p>

        {profileData?.city && (
          <p className="mt-2 text-xs text-white/50">
            {profileData.city}, {profileData.state} ({profileData.zipCode})
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <ImageButton link={profileData?.socialMediaUrls?.facebook} imgURL="/images/profile/facebook.png" btnText="Facebook" />
          <ImageButton link={profileData?.socialMediaUrls?.instagram} imgURL="/images/profile/instagram.png" btnText="Instagram" />
          <ImageButton link={profileData?.socialMediaUrls?.tiktok} imgURL="/images/profile/tiktok.png" btnText="TikTok" />
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="mt-5 px-6 py-2 text-sm font-semibold rounded-full bg-gradient-to-r from-[#980AFF] via-[#A83BF8] to-[#B460F2] shadow-md hover:opacity-90 transition-all"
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
