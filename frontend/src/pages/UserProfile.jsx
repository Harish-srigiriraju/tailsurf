import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getuserProfileDetails } from "../services/userProfileService";
import { setProfileData } from "../store/slice/homeSliceNew";
import Contact from "../features/Profile/Contact";
import Pricing from "../features/Profile/Pricing";
import Testimonials from "../features/Profile/Testimonials";
import { ImagesNew } from "../features/Profile/ImagesNew";
import Footer from "../features/Profile/Footer";
import { LoaderUi } from "../ui/ui/Loader";
import { useParams } from "react-router-dom";
import { setUpdateNewData } from "../store/slice/profileSlice";
import { setProfilePic } from "../store/slice/formSlice";
import ProfileHeader from "../features/Profile/ProfileHeader";
import { analyticsService } from "../services/analyticsService";

const UserProfile = () => {
  const [loader, setLoader] = useState(true);
  const [extID, setExtID] = useState("");
  const { storeName } = useParams();

  const dispatch = useDispatch();
  const store_slug = window.location.pathname.split("/")[2];
  const profileData = useSelector((state) => state.homeNew);

  const userId = sessionStorage.getItem("userId");

  useEffect(() => {
    const currentUrl = window.location.href;
    const match = currentUrl.match(/-(\d+)$/);
    const lastNumber = match ? match[1] : null;
    setExtID(lastNumber);
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      const profileId = userId || extID;
      if (!profileId) {
        setLoader(false);
        return;
      }
      setLoader(true);
      try {
        const data = await getuserProfileDetails(profileId);
        dispatch(setProfileData(data));
        dispatch(setUpdateNewData(data));
        dispatch(setProfilePic(data.profilePhoto));
        sessionStorage.setItem("userName", data.firstName);
        sessionStorage.setItem("userId", data.id);
        // Track profile view for public visits (not the owner viewing their own)
        if (extID && extID !== userId) {
          analyticsService.trackProfileView(data.id);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoader(false);
      }
    };

    fetchProfile();
  }, [dispatch, extID, store_slug, userId]);

  return (
    <>
      {loader ? (
        <LoaderUi />
      ) : (
        <>
          {/* <ProfileHeader/> */}
          <Contact />
          <Pricing />
          <Testimonials />
          <ImagesNew />
          <Footer />
          {/* Growth CTA — encourages visitors to create their own page */}
          <div className="bg-white py-6 flex justify-center">
            <a
              href="/"
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 rounded-full hover:bg-gray-200 hover:shadow-sm transition-all duration-200 group"
            >
              <img src="/images/home/dog1.png" alt="" className="w-5 h-5 object-contain opacity-60 group-hover:opacity-100 transition" />
              <span className="text-sm font-semibold text-gray-600 group-hover:text-gray-900 transition">
                Create your own Petreach
              </span>
            </a>
          </div>
        </>
      )}
    </>
  );
};

export default UserProfile;
