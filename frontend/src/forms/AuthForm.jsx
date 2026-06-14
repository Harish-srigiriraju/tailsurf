import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { isValidEmail, isStrongPassword, sanitize } from "../utils/validators";
import { toastr } from "../utils/toastr";
import { authService } from "../services/authService";
import { getuserProfileDetails } from "../services/userProfileService";
import { setIsNewUser } from "../store/slice/authSlice";

import { InputPP } from "../features/Custom/InputPP";
import { Button } from "../ui/ui/Button";
import GoogleLoginButton from "./GoogleAuth";
import { AuthToggle } from "../ui/ui/AuthToggleUi";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useRef } from "react";

const HCAPTCHA_SITE_KEY = process.env.REACT_APP_HCAPTCHA_SITE_KEY || "10000000-ffff-ffff-ffff-000000000001";

export const AuthForm = () => {
  const actbtn = useSelector((state) => state.auth.btnType);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", couponCode: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [activeBtn, setActiveBtn] = useState(actbtn);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const captchaRef = useRef(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const claimedUsername = searchParams.get("username");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: sanitize(value) }));
  };

  const validate = () => {
    const required = (field, msg) => !form[field].trim() && msg;
    const newErrors = {
      email: !isValidEmail(form.email) && "Invalid email format.",
      password: !form.password.trim()
        ? "Password is required."
        : activeBtn === 1 && !isStrongPassword(form.password)
        ? "Password must include 5+ characters."
        : null,
      ...(activeBtn === 1 && {
        firstName: required("firstName", "First name is required."),
        lastName: required("lastName", "Last name is required."),
      }),
    };

    const filteredErrors = Object.fromEntries(Object.entries(newErrors).filter(([_, v]) => v));
    setErrors(filteredErrors);
    return Object.keys(filteredErrors).length === 0;
  };

  const handleSignup = async () => {
    if (honeypot) { return; }
    if (!validate()) return;
    if (!captchaToken) {
      toastr.error("Please complete the captcha verification");
      return;
    }
    if (!form.couponCode.trim()) {
      toastr.error("A coupon code is required to sign up during beta");
      return;
    }
    if (form.couponCode.trim() !== "PETSITTER10") {
      toastr.error("Invalid coupon code. Contact us for beta access.");
      return;
    }
    if (!agreedToTerms) {
      toastr.error("Please agree to the Terms of Service and Privacy Policy");
      return;
    }
    setLoading(true);
    try {
      const response = await authService.signup(form);
      toastr.success("Sign-up successful, please login");
      if (response) setActiveBtn(0);
    } catch (err) {
      const errMsg = err.response?.data || "";
      if (errMsg.toLowerCase().includes("email already")) {
        toastr.error("You already have an account with this email. Please sign in instead.");
      } else {
        toastr.error(errMsg || "Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await authService.login({ email: form.email, password: form.password });
      toastr.success("Sign-in successful");
      sessionStorage.setItem("userId", response.userId);

      const userType = await getuserProfileDetails(response.userId);
      const isNew = !userType?.bio;
      dispatch(setIsNewUser(isNew));
      sessionStorage.setItem("isNewUser", isNew);
      sessionStorage.setItem("userName", form.firstName || userType?.firstName);
      if (userType?.planType) sessionStorage.setItem("plan", userType.planType);

      // New users go through username claim flow; existing users go to profile
      if (isNew) {
        if (claimedUsername) sessionStorage.setItem("claimedUsername", claimedUsername);
        navigate("/register/username");
      } else {
        navigate("/profile");
      }
    } catch (err) {
      toastr.error("Username or password is incorrect");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <AuthToggle activeBtn={activeBtn} setActiveBtn={setActiveBtn} />

      <h2 className="font-extrabold text-3xl text-gray-900 mt-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {activeBtn === 0 ? "Welcome back 👋" : "Create your account"}
      </h2>
      <p className="text-gray-500 text-sm mt-2 mb-8">
        {activeBtn === 0 ? "Log in to your Petreach" : "Sign up to get started — it's free"}
      </p>

      {/* Google Auth — disabled during beta */}

      {activeBtn === 1 && (
        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
          tabIndex={-1}
          autoComplete="off"
        />
      )}

      {activeBtn === 1 && (
        <div className="flex items-center gap-4">
          <InputPP label="First Name" name="firstName" value={form.firstName} onChange={handleChange} error={errors.firstName} className="w-full text-sm py-1" />
          <InputPP label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} error={errors.lastName} className="w-full text-sm py-1" />
        </div>
      )}

      <div className={activeBtn === 1 ? "flex flex-col gap-0" : "flex flex-col gap-0"}>
        <InputPP label="Email" name="email" value={form.email} onChange={handleChange} error={errors.email} className="w-full text-sm py-1" />
        <InputPP label="Password" type="password" name="password" value={form.password} onChange={handleChange} error={errors.password} className="w-full text-sm py-1" />
      </div>

      {activeBtn === 1 && (
        <div className="mt-3">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-gray-500 text-sm font-medium">Coupon code <span className="text-red-400">*</span></span>
            <span className="text-[10px] font-semibold text-[#655CBC] bg-purple-50 px-2 py-0.5 rounded-full">BETA — Invite Only</span>
          </div>
          <input
            type="text"
            name="couponCode"
            value={form.couponCode}
            onChange={(e) => setForm(prev => ({ ...prev, couponCode: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') }))}
            placeholder="Enter coupon code"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition placeholder:text-gray-400 font-mono tracking-wider"
          />
          {form.couponCode === "PETSITTER10" && (
            <div className="flex items-center gap-2 mt-2 text-green-600 text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
              <span className="font-semibold">6 months free Pro — Day One Sitter!</span>
            </div>
          )}
        </div>
      )}

      {activeBtn === 1 && (
        <div className="mt-4">
          <HCaptcha
            sitekey={HCAPTCHA_SITE_KEY}
            onVerify={(token) => setCaptchaToken(token)}
            onExpire={() => setCaptchaToken(null)}
            ref={captchaRef}
          />
        </div>
      )}

      {activeBtn === 1 ? (
        <label className="flex items-start gap-3 mt-4 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-gray-300 text-[#655CBC] focus:ring-[#655CBC] cursor-pointer flex-shrink-0"
          />
          <span className="text-gray-500 text-sm leading-relaxed">
            I agree to Petreach's <a href="/terms" className="text-[#655CBC] hover:underline">Terms of Service</a> and <a href="/privacy" className="text-[#655CBC] hover:underline">Privacy Policy</a>
          </span>
        </label>
      ) : (
        <p className="text-gray-400 mt-3 text-xs">
          By signing in, you agree to Petreach's <a href="/terms" className="text-[#655CBC] hover:underline">Terms</a> and <a href="/privacy" className="text-[#655CBC] hover:underline">Privacy Policy</a>
        </p>
      )}

      <Button onClick={activeBtn === 1 ? handleSignup : handleSignIn} className="mt-5 w-full text-sm !rounded-full" disabled={loading || (activeBtn === 1 && !agreedToTerms)}>
        {loading ? (activeBtn === 1 ? "Signing up..." : "Signing in...") : activeBtn === 1 ? "Sign Up" : "Continue"}
      </Button>

      <p className="text-center text-gray-400 text-xs mt-6">
        Need help? <a href="mailto:support@petreach.io" className="text-[#655CBC] hover:underline">Contact Support</a>
      </p>
    </div>
  );
};
