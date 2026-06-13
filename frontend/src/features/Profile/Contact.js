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
        } catch (err) {
          console.error("Error fetching image:", err);
        }
      }
    };
    fetchExtImages();
  }, [imgURL]);

  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-0.5 flex justify-center items-center overflow-hidden mx-auto lg:mx-0">
      <img
        src={extImg}
        alt="Profile"
        className="w-full h-full object-cover rounded-full"
      />
    </div>
  );
};

const ImageButton = ({ link, imgURL, btnText }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Visit ${btnText}`}
    className={`${!link&&'hidden'} group relative flex items-center justify-start px-3 pr-4 w-32 sm:w-36 h-9 sm:h-10 rounded-full border border-white/30 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:shadow-xl hover:scale-105`}
  >
    <div className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110">
      <img
        src={imgURL}
        alt=""
        className="w-3.5 sm:w-5 h-3.5 sm:h-5 transition-all duration-300 group-hover:brightness-125"
      />
    </div>
    <span className="ml-2 text-xs font-semibold text-white transition-all duration-300 group-hover:text-white">
      {btnText}
    </span>
  </a>
);


const Contact = () => {
  const { profileData } = useSelector((state) => state.homeNew);

  const [isModalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState();
  const [messageSent, setMessageSent] = useState(false);

  const handleSendEmail = async () => {
    const emailData = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };
    try {
      const response = await sendEmail(profileData.id, emailData);
      toastr.success(response);
      setMessageSent(true);
      setTimeout(() => {
        setModalOpen(false);
      }, 3000);
    } catch (err) {
      console.log("error happened", err);
      toastr.error("Something went wrong");
    }
  };

  return (
    <div className="bg-[#3C2D4D] text-white w-full">
      <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 py-8 lg:py-12 flex flex-col lg:flex-row lg:items-start gap-6">
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start">
          <Avatar imgURL={profileData?.profilePhoto} />

          <div className="w-full text-center lg:text-left mt-4">
            <div className="w-full lg:flex items-center lg:justify-between">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold underline underline-offset-8 decoration-[#970AFF]">
                {profileData?.firstName} {profileData?.lastName}
              </h1>

              <button
                onClick={() => setModalOpen(true)}
                className="hidden lg:flex flex-shrink-0 px-6 py-2 text-white text-sm font-semibold rounded-full bg-gradient-to-r from-[#980AFF] via-[#A83BF8] to-[#B460F2] shadow-md hover:opacity-90 transition-all duration-300"
              >
                Contact {profileData?.firstName}
              </button>
            </div>

            <p className="text-xs sm:text-sm mt-1.5 font-bold">
              {profileData?.serviceCatalog?.length > 0
                ? profileData.serviceCatalog.slice(0, 3).map(s => s.serviceName?.substring(0, 25)).join(" / ").toUpperCase()
                : "PET SITTER"}
            </p>

            <p className="font-afacad text-start mt-3 text-sm leading-relaxed">
              {profileData?.bio}
            </p>

            {profileData?.city && (
              <div className="flex flex-wrap justify-center lg:justify-start mt-3 text-xs gap-2">
                <span>
                  {profileData.city}, {profileData.state} (
                  {profileData.zipCode})
                </span>
              </div>
            )}

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-4">
              <ImageButton
                link={profileData?.socialMediaUrls?.facebook}
                imgURL={"/images/profile/facebook.png"}
                btnText="Facebook"
              />
              <ImageButton
                link={profileData?.socialMediaUrls?.instagram}
                imgURL={"/images/profile/instagram.png"}
                btnText="Instagram"
              />
              <ImageButton
                link={profileData?.socialMediaUrls?.tiktok}
                imgURL={"/images/profile/tiktok.png"}
                btnText="TikTok"
              />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex lg:hidden justify-center items-center mt-4 lg:mt-0">
          <button
            onClick={() => setModalOpen(true)}
            className="px-6 py-2 text-white text-sm font-semibold rounded-full bg-gradient-to-r from-[#980AFF] via-[#A83BF8] to-[#B460F2] shadow-md hover:opacity-90 transition-all duration-300"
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
