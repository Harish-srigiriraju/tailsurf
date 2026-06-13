import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import { fetchImgs } from "../../services/userProfileService";
import ContactModal from "../../ui/modal/ContactModal";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Avatar = ({ imgURL }) => {
  const [extImg, setExtImg] = useState(null);
  useEffect(() => {
    if (imgURL) fetchImgs(imgURL).then(setExtImg).catch(() => {});
  }, [imgURL]);

  return (
    <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full bg-gradient-to-r from-[#655CBC] to-[#AA7FFF] p-1 flex justify-center items-center overflow-hidden mx-auto lg:mx-0">
      {extImg ? (
        <img src={extImg} alt="Profile" className="w-full h-full object-cover rounded-full" />
      ) : (
        <div className="w-full h-full rounded-full bg-white/20 flex items-center justify-center text-3xl">🐾</div>
      )}
    </div>
  );
};

const SOCIAL_ICONS = {
  Facebook: <FaFacebookF />,
  Instagram: <FaInstagram />,
  TikTok: <FaTiktok />,
};

const SocialButton = ({ link, btnText }) => {
  if (!link) return null;
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${btnText}`}
      className="group flex items-center gap-2 px-4 pr-5 h-10 rounded-full border border-white/30 transition-all duration-300 hover:bg-white/15 hover:border-white/50 hover:scale-105"
    >
      <span className="text-white/80 text-sm group-hover:text-white transition">{SOCIAL_ICONS[btnText]}</span>
      <span className="text-xs font-semibold text-white/80 group-hover:text-white transition">{btnText}</span>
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
    <div className="bg-[#655CBC] text-white w-full">
      <div className="relative max-w-[1100px] mx-auto px-6 sm:px-8 lg:px-12 py-10 lg:py-14 flex flex-col lg:flex-row lg:items-start gap-8">
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start">
          <Avatar imgURL={profileData?.profilePhoto} />

          <div className="w-full text-center lg:text-left mt-6">
            <div className="w-full flex flex-col lg:flex-row items-center lg:items-start lg:justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold underline underline-offset-8 decoration-[#43623D]">
                {profileData?.firstName} {profileData?.lastName}
              </h1>

              <button
                onClick={() => setModalOpen(true)}
                className="hidden lg:flex flex-shrink-0 px-6 py-2.5 text-white text-sm font-semibold rounded-full bg-[#43623D] hover:bg-[#355030] shadow-md hover:opacity-90 transition-all duration-300"
              >
                Contact {profileData?.firstName}
              </button>
            </div>

            <p className="text-sm sm:text-base mt-2 font-bold truncate max-w-md">
              {profileData?.serviceCatalog?.length > 0
                ? profileData.serviceCatalog.slice(0, 3).map(s => s.serviceName?.substring(0, 25)).join(" / ").toUpperCase()
                : "PET SITTER"}
            </p>

            <p className="font-afacad text-start mt-3 text-sm lg:text-base leading-relaxed">
              {profileData?.bio}
            </p>

            {profileData?.city && (
              <div className="flex flex-wrap justify-center lg:justify-start mt-4 text-sm gap-2">
                <span>
                  {profileData.city}, {profileData.state} (
                  {profileData.zipCode})
                </span>
              </div>
            )}

            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-5">
              <SocialButton link={profileData?.socialMediaUrls?.facebook} btnText="Facebook" />
              <SocialButton link={profileData?.socialMediaUrls?.instagram} btnText="Instagram" />
              <SocialButton link={profileData?.socialMediaUrls?.tiktok} btnText="TikTok" />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex lg:hidden justify-center items-center mt-6 lg:mt-0">
          <button
            onClick={() => setModalOpen(true)}
            className="px-6 py-2.5 text-white text-sm font-semibold rounded-full bg-[#43623D] hover:bg-[#355030] shadow-md hover:opacity-90 transition-all duration-300"
          >
            Contact {profileData?.firstName}
          </button>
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
