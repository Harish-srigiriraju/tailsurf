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
        background: `
          radial-gradient(ellipse at 15% 30%, #0c2461 0%, transparent 50%),
          radial-gradient(ellipse at 85% 15%, #e55039 0%, transparent 45%),
          radial-gradient(ellipse at 50% 60%, #0a3d62 0%, transparent 50%),
          radial-gradient(ellipse at 75% 80%, #e58e26 0%, transparent 40%),
          radial-gradient(ellipse at 20% 80%, #1e3799 0%, transparent 45%),
          radial-gradient(ellipse at 60% 20%, #fa983a 0%, transparent 35%),
          radial-gradient(ellipse at 40% 90%, #0c2461 0%, transparent 40%),
          linear-gradient(160deg, #0a1628 0%, #1a3c5e 25%, #c0392b 50%, #e67e22 70%, #0c2461 100%)
        `
      }} />
      <div className="fixed inset-0 z-0" style={{
        background: `
          radial-gradient(circle at 30% 25%, rgba(255,255,255,0.06) 0%, transparent 25%),
          radial-gradient(circle at 70% 70%, rgba(0,0,0,0.2) 0%, transparent 30%),
          radial-gradient(circle at 55% 40%, rgba(255,120,50,0.1) 0%, transparent 20%)
        `
      }} />

      {loader ? (
        <LoaderUi />
      ) : (
        <div className="relative z-10 max-w-[680px] mx-auto pt-8 sm:pt-16 pb-4 sm:pb-8 px-0 sm:px-4">
          <div className="bg-white rounded-none sm:rounded-3xl shadow-2xl overflow-visible pt-16">
            <Contact />
            <div className="px-3 sm:px-5 pb-6 flex flex-col gap-4">
              <div className="rounded-2xl shadow-md overflow-hidden">
                <Pricing />
              </div>
              <div className="rounded-2xl shadow-md overflow-hidden">
                <Testimonials />
              </div>
              <div className="rounded-2xl shadow-md overflow-hidden">
                <ImagesNew />
              </div>
            </div>
            <Footer />
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
