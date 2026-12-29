import { useEffect, useState } from "react";
import { useDispatch, useSelector, batch } from "react-redux";
import { Helmet } from "react-helmet-async";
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
import NotFound404 from "../components/NotFound";

const UserProfile = () => {
  const [loader, setLoader] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const { storeName } = useParams();

  const dispatch = useDispatch();
  const store_slug = window.location.pathname.split("/")[2];
  const profileData = useSelector((state) => state.homeNew);

  const userId = sessionStorage.getItem("userId");
  const isSampleProfile = store_slug === "sample-profile";
  const urlMatch = window.location.href.match(/-(\d+)$/);
  const extID = isSampleProfile ? "3" : urlMatch ? urlMatch[1] : store_slug || null;
  const profileLookup = extID || storeName;

  useEffect(() => {
    const fetchProfile = async () => {
      const profileId = profileLookup || userId;
      if (!profileId) {
        setLoader(false);
        return;
      }
      setLoader(true);
      try {
        const data = await getuserProfileDetails(profileId);
        batch(() => {
          dispatch(setProfileData(data));
          dispatch(setUpdateNewData(data));
          dispatch(setProfilePic(data.profilePhoto));
        });
        sessionStorage.setItem("bookingUserId", data.id);
        if (!userId) {
          sessionStorage.setItem("userName", data.firstName);
        }
        if (extID && extID !== userId) {
          analyticsService.trackProfileView(data.id);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
        setNotFound(true);
      } finally {
        setLoader(false);
        window.scrollTo(0, 0);
      }
    };

    fetchProfile();
  }, [dispatch, extID, store_slug, userId]);

  const profileName = profileData?.profileData
    ? `${profileData.profileData.firstName || ""} ${profileData.profileData.lastName || ""}`.trim()
    : "";
  const profileBio = profileData?.profileData?.bio || "Pet sitter on Tailsurf";
  const profileCity = profileData?.profileData?.city || "";

  return (
    <div className="min-h-screen relative overflow-hidden">
      {profileName && (
        <Helmet>
          <title>{profileData?.profileData?.seoTitle || `${profileName} — Pet Sitter | tailsurf`}</title>
          <meta name="description" content={profileData?.profileData?.seoDescription || `${profileName}${profileCity ? ` in ${profileCity}` : ""} — ${profileBio.slice(0, 150)}`} />
          <link rel="canonical" href={`https://www.tailsurf.com/${profileData?.profileData?.userName || ''}`} />
          <meta property="og:title" content={profileData?.profileData?.seoTitle || `${profileName} — Pet Sitter | tailsurf`} />
          <meta property="og:description" content={profileData?.profileData?.seoDescription || profileBio.slice(0, 200)} />
          <meta property="og:url" content={`https://www.tailsurf.com/${profileData?.profileData?.userName || ''}`} />
          <meta property="og:type" content="profile" />
          {profileData?.profileData?.profilePhotoUrl && (
            <meta property="og:image" content={profileData.profileData.profilePhotoUrl} />
          )}
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:title" content={profileData?.profileData?.seoTitle || `${profileName} — Pet Sitter | tailsurf`} />
          <meta name="twitter:description" content={profileData?.profileData?.seoDescription || profileBio.slice(0, 200)} />
          {profileData?.profileData?.profilePhotoUrl && (
            <meta name="twitter:image" content={profileData.profileData.profilePhotoUrl} />
          )}
          <script type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": profileName,
            "description": profileBio.slice(0, 300),
            ...(profileCity && { "address": { "@type": "PostalAddress", "addressLocality": profileCity, "addressRegion": profileData?.profileData?.state || "" } }),
            "url": `https://www.tailsurf.com/${profileData?.profileData?.userName || ''}`,
            ...(profileData?.profileData?.profilePhotoUrl && { "image": profileData.profileData.profilePhotoUrl }),
            ...(profileData?.profileData?.serviceCatalog?.length > 0 && {
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Pet care services",
                "itemListElement": profileData.profileData.serviceCatalog.map(s => ({
                  "@type": "Offer",
                  "itemOffered": { "@type": "Service", "name": s.serviceName },
                  "price": s.price,
                  "priceCurrency": "USD"
                }))
              }
            })
          })}</script>
        </Helmet>
      )}
      {notFound ? (
        <NotFound404 />
      ) : (
      <>
      <div className="fixed inset-0 z-0" style={{ background: '#655CBC' }} />

      {loader ? (
        <LoaderUi />
      ) : (
        <div className="relative z-10 max-w-[680px] mx-auto pt-6 sm:pt-12 pb-6 sm:pb-12 px-3 sm:px-4">
          <div className="rounded-3xl shadow-2xl overflow-hidden" style={{ background: '#d4f59f' }}>
            <div className="mx-6 sm:mx-8 mt-6 rounded-2xl overflow-hidden bg-white" style={{ border: '1.5px solid #3a4a2a', boxShadow: '3px 4px 0px #3a4a2a' }}>
              <Contact />
            </div>
            {profileData?.profileData?.serviceCatalog?.some(s => s?.serviceName?.trim()) && (
              <div className="mx-6 sm:mx-8 mt-5 rounded-2xl overflow-hidden bg-white" style={{ border: '1.5px solid #3a4a2a', boxShadow: '3px 4px 0px #3a4a2a' }}>
                <Pricing />
              </div>
            )}
            {profileData?.profileData?.testimonials?.some(t => t?.testimonial?.trim()) && (
              <div className="mx-6 sm:mx-8 mt-5 rounded-2xl overflow-hidden bg-white" style={{ border: '1.5px solid #3a4a2a', boxShadow: '3px 4px 0px #3a4a2a' }}>
                <Testimonials />
              </div>
            )}
            {profileData?.profileData?.photoGallery?.length > 0 && (
              <div className="mx-6 sm:mx-8 mt-5 rounded-2xl overflow-hidden bg-white" style={{ border: '1.5px solid #3a4a2a', boxShadow: '3px 4px 0px #3a4a2a' }}>
                <ImagesNew />
              </div>
            )}
            {profileData?.profileData?.showSitterTerms && profileData?.profileData?.sitterTerms && (
              <div className="mx-6 sm:mx-8 mt-5 rounded-2xl overflow-hidden bg-white" style={{ border: '1.5px solid #3a4a2a', boxShadow: '3px 4px 0px #3a4a2a' }}>
                <div className="px-6 py-5">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Terms & Conditions</h3>
                  <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">{profileData.profileData.sitterTerms}</p>
                </div>
              </div>
            )}
            {Boolean(profileData?.profileData?.unclaimed) && (
              <div className="mx-6 sm:mx-8 mt-5 rounded-2xl overflow-hidden" style={{ background: '#655CBC', border: '1.5px solid #3a4a2a', boxShadow: '3px 4px 0px #3a4a2a' }}>
                <div className="px-6 py-5 text-center">
                  <p className="text-white text-sm font-bold mb-1">Is this your business?</p>
                  <p className="text-white/80 text-xs mb-4">Claim this page to edit your profile, add photos, and start getting requests.</p>
                  <a href={`/register?claim=${profileData?.profileData?.userName || ''}`}>
                    <button className="px-8 py-3 text-sm font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all" style={{ background: '#C8F169', color: '#1a1a1a' }}>
                      Claim this page — it's free
                    </button>
                  </a>
                </div>
              </div>
            )}
            <Footer />
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
};

export default UserProfile;
