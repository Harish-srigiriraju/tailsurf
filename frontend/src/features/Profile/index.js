import { useEffect } from "react"
import { useDispatch, useSelector } from 'react-redux'
import Contact from "./Contact"
import Detail from "./Detail"
import Footer from "./Footer"
import Testimonials from "./Testimonials"
import { setHomeJsonValue, setProfileData } from "../../store/slice/homeSliceNew"
import { getuserProfileDetails } from "../../services/userProfileService"
import Pricing from "./Pricing"
import { ImagesNew } from "./ImagesNew"
import { setSelectedDate, setSlotTime } from "../../store/slice/bookingSlice"

const Profile = () => {
    const dispatch = useDispatch();
    const store_slug = window.location.pathname.split('/')[2];
    const profileData = useSelector((state)=>state.homeNew)

    const userId = sessionStorage.getItem('userId')


 

    useEffect(() => {
        dispatch(setHomeJsonValue(store_slug));

        const fetchProfile = async () => {
            try {
                const data = await getuserProfileDetails(userId);
                dispatch(setProfileData(data));
                sessionStorage.setItem('userName',data.firstName)
            } catch (err) {
                // Profile load failed silently
            }
        };

        fetchProfile();
    }, []);



    return (
        <>
            <Contact />
            <Pricing />
            <Testimonials />
            <ImagesNew />
            <Footer />
        </>
    )
}

export default Profile;
