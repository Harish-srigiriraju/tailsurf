import { useEffect, useState } from "react";
import Input from "../Common/Input";
import LinearButton from "../Common/LinearButton";
import Textarea from "../Common/Textarea";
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
    <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1 flex justify-center items-center overflow-hidden mx-auto lg:mx-0">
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
    className={`${!link&&'hidden'} group relative flex items-center justify-start px-4 pr-6 w-40 sm:w-44 lg:w-48 h-12 sm:h-14 rounded-full border border-white/30 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:shadow-xl hover:scale-105`}
  >
    <div className="w-9 h-9 rounded-full bg -white flex items-center justify-center transition-all duration-300 group-hover:scale-110  ">
      <img
        src={imgURL}
        alt=""
        className="w-4 sm:w-7 h-4 sm:h-7 transition-all duration-300 group-hover:brightness-125"
      />
    </div>
    <span className="ml-4 text-sm sm:text-base font-semibold text-white transition-all duration-300 group-hover:text-white">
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
      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20 flex flex-col lg:flex-row lg:items-start gap-10">
        {/* Left column */}
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start">
          <Avatar imgURL={profileData?.profilePhoto} />

          <div className="w-full text-center lg:text-left mt-6">
            <div className="w-full lg:flex items-center lg:justify-between">
              <h1 className="text-[30px] sm:text-[40px] md:text-[50px] lg:text-[58px] font-bold underline underline-offset-8 decoration-[#970AFF]">
                {profileData?.firstName} {profileData?.lastName}
              </h1>

              <div className="absolute right-32">
                <button
                  onClick={() => setModalOpen(true)}
                  className="hidden lg:flex justify-end px-10 sm:px-12 py-3 sm:py-4 text-white text-lg sm:text-xl font-semibold rounded-full bg-gradient-to-r from-[#980AFF] via-[#A83BF8] to-[#B460F2] shadow-md hover:opacity-90 transition-all duration-300"
                >
                  Contact {profileData?.firstName}
                </button>
              </div>
            </div>

            <p className="text-sm sm:text-base mt-2 font-bold">
              DOG WALKER / SITTER
            </p>

            <p className="font-afacad text-start mt-4 lg:text-xl leading-relaxed">
              {profileData?.bio}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start mt-4 text-sm gap-2">
              <span>
                {profileData?.city}, {profileData?.state} (
                {profileData?.zipCode})
              </span>
            </div>

            {/* 🔥 Social Media Premium Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-6">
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
                link={profileData?.socialMediaUrls?.rover}
                imgURL={"/images/profile/rover.png"}
                btnText="Rover"
              />
            </div>
          </div>
        </div>

        {/* Contact Button (Mobile View) */}
        <div className="w-full lg:w-1/2 flex lg:hidden justify-center items-center mt-6 lg:mt-0">
          <button
            onClick={() => setModalOpen(true)}
            className="px-10 sm:px-12 py-3 sm:py-4 text-white text-lg sm:text-xl font-semibold rounded-full bg-gradient-to-r from-[#980AFF] via-[#A83BF8] to-[#B460F2] shadow-md hover:opacity-90 transition-all duration-300"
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
