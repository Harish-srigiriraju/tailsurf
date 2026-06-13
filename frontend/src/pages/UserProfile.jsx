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
    <div className="min-h-screen bg-[#f0eeee]">
      {loader ? (
        <LoaderUi />
      ) : (
        <div className="max-w-[680px] mx-auto min-h-screen bg-white shadow-2xl rounded-t-3xl mt-2 overflow-hidden">
          <Contact />
          <Pricing />
          <Testimonials />
          <ImagesNew />
          <Footer />
        </div>
      )}
    </div>
  );
};

export default UserProfile;
