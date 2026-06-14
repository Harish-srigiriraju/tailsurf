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
    <div className="min-h-screen relative overflow-hidden">
      {/* Full-page abstract art background */}
      <div className="fixed inset-0 z-0" style={{
        background: 'linear-gradient(135deg, #655CBC 0%, #8859A5 40%, #AA7FFF 100%)'
      }} />

      {loader ? (
        <LoaderUi />
      ) : (
        <div className="relative z-10 max-w-[680px] mx-auto pt-8 sm:pt-16 pb-4 sm:pb-8 px-0 sm:px-4 flex flex-col gap-4">
          {/* Contact card */}
          <div className="bg-white rounded-none sm:rounded-3xl shadow-2xl overflow-visible pt-16">
            <Contact />
          </div>
          {/* Content cards */}
          <div className="rounded-none sm:rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
            <Pricing />
          </div>
          <div className="rounded-none sm:rounded-2xl border border-[#8859A5]/20 shadow-sm overflow-hidden">
            <Testimonials />
          </div>
          <div className="rounded-none sm:rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
            <ImagesNew />
          </div>
          <div className="bg-white rounded-none sm:rounded-2xl shadow-sm overflow-hidden">
            <Footer />
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
