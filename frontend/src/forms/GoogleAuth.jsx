import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { authService } from "../services/authService";
import { toastr } from "../utils/toastr";
import { getuserProfileDetails } from "../services/userProfileService";
import { setIsNewUser } from "../store/slice/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const GoogleAuth = ({ isSignUp = true }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSuccess = async (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);

    try {
      const response = await authService.googleAuth(
        credentialResponse.credential
      );
      toastr.success("Signin Successful");
      sessionStorage.setItem("userId", response.userId);
      /* ----- To verify New user or old user ------------- */
      const userType = await getuserProfileDetails(response.userId);
      dispatch(setIsNewUser(userType?.bio ? false : true));
      sessionStorage.setItem("isNewUser", userType?.bio ? false : true);
      sessionStorage.setItem("userName", decoded?.given_name);
      if (userType?.bio) {
        navigate("/profile");
      } else {
        navigate("/register/username");
      }
    } catch (err) {
    }
  };

  const handleError = () => {
    console.error("Google Login Failed");
  };

  return (
    <div>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        width="400"
        shape="rectangular"
        text={isSignUp ? "signup_with" : "signin_with"}
      />
    </div>
  );
};

export default GoogleAuth;
