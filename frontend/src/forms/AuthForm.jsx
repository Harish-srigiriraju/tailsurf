import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { isValidEmail, isStrongPassword, sanitize } from "../utils/validators";
import { toastr } from "../utils/toastr";
import { authService } from "../services/authService";
import { getuserProfileDetails } from "../services/userProfileService";
import axios from "../lib/axios";
import { setIsNewUser } from "../store/slice/authSlice";

import { InputPP } from "../features/Custom/InputPP";
import { Button } from "../ui/ui/Button";
import GoogleLoginButton from "./GoogleAuth";
import { AuthToggle } from "../ui/ui/AuthToggleUi";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useRef } from "react";

const HCAPTCHA_SITE_KEY = process.env.REACT_APP_HCAPTCHA_SITE_KEY;

export const AuthForm = () => {
  const actbtn = useSelector((state) => state.auth.btnType);
  const [searchParamsInit] = useSearchParams();
  const usernameFromUrl = searchParamsInit.get("username") || "";
  const claimUsername = searchParamsInit.get("claim") || "";
  const isClaim = !!claimUsername;
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", couponCode: "", username: usernameFromUrl || claimUsername });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [activeBtn, setActiveBtn] = useState((usernameFromUrl || isClaim) ? 1 : actbtn);
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const captchaRef = useRef(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const claimedUsername = usernameFromUrl;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "password" ? value : sanitize(value) }));
  };

  const validate = () => {
    const required = (field, msg) => !form[field].trim() && msg;
    const newErrors = {
      email: !isValidEmail(form.email) && "Invalid email format.",
      password: !form.password.trim()
        ? "Password is required."
        : activeBtn === 1 && !isStrongPassword(form.password)
        ? "Password must be at least 8 characters."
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
    if (selectedPlan === "pro") {
      if (!form.couponCode.trim()) {
        toastr.error("Enter a coupon code for Pro access during beta");
        return;
      }
      if (form.couponCode.trim() !== "PETSITTER10") {
        toastr.error("Invalid coupon code. Email info.tailsurf@gmail.com for beta access.");
        return;
      }
    }
    if (!agreedToTerms) {
      toastr.error("Please agree to the Terms of Service and Privacy Policy");
      return;
    }
    setLoading(true);
    try {
      const signupData = selectedPlan === "free" ? { ...form, couponCode: "", captchaToken } : { ...form, captchaToken };
      const response = await authService.signup(signupData);
      toastr.success("Account created! Sign in to get started.");
      if (selectedPlan === "pro" && form.couponCode.trim() === "PETSITTER10") {
        sessionStorage.setItem("plan", "pro_beta_founding");
      }
      if (form.username.trim()) {
        sessionStorage.setItem("claimedUsername", form.username);
      }
      if (response) setActiveBtn(0);
    } catch (err) {
      const errMsg = err.response?.data || "";
      if (errMsg.toLowerCase().includes("unable to create") || errMsg.toLowerCase().includes("email already")) {
        toastr.error("Unable to create account. Please try a different email or sign in.");
      } else {
        toastr.error(errMsg || "Couldn't create your account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClaim = async () => {
    if (honeypot) return;
    if (!form.email.trim() || !isValidEmail(form.email)) {
      toastr.error("Please enter a valid email address");
      return;
    }
    if (!form.password.trim() || !isStrongPassword(form.password)) {
      toastr.error("Password must be at least 8 characters with uppercase, lowercase, and a number");
      return;
    }
    if (!captchaToken) {
      toastr.error("Please complete the captcha verification");
      return;
    }
    if (!agreedToTerms) {
      toastr.error("Please agree to the Terms of Service and Privacy Policy");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("/auth/claim", {
        username: claimUsername,
        email: form.email,
        password: form.password,
        firstName: form.firstName,
        lastName: form.lastName,
      }, { headers: { "X-Captcha-Token": captchaToken } });
      const parts = res.data.split(":");
      if (parts[0] === "CLAIMED") {
        const userId = parts[1];
        const jwt = parts[2];
        sessionStorage.setItem("jwt_token", jwt);
        sessionStorage.setItem("userId", userId);
        sessionStorage.setItem("userName", claimUsername);
        toastr.success("Your page is now yours! Customize it.");
        navigate("/profile/edit");
      }
    } catch (err) {
      toastr.error(err.response?.data || "Could not claim this page. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!validate()) return;
    setLoading(true);
    const savedUsername = sessionStorage.getItem("claimedUsername");
    const savedPlan = sessionStorage.getItem("plan");
    sessionStorage.clear();
    if (savedUsername) sessionStorage.setItem("claimedUsername", savedUsername);
    if (savedPlan) sessionStorage.setItem("plan", savedPlan);
    try {
      const response = await authService.login({ email: form.email, password: form.password });
      toastr.success("Welcome back!");
      sessionStorage.setItem("userId", response.userId);

      const userType = await getuserProfileDetails(response.userId);
      try {
        const planCheck = await axios.get(`/api/users/${response.userId}/check-plan`);
        if (planCheck?.data?.planType) sessionStorage.setItem("plan", planCheck.data.planType);
      } catch {}
      const hasProfile = !!userType?.bio || !!userType?.userName;
      dispatch(setIsNewUser(!hasProfile));
      sessionStorage.setItem("isNewUser", !hasProfile);
      sessionStorage.setItem("userName", userType?.userName || userType?.firstName || form.firstName);
      if (userType?.planType && !sessionStorage.getItem("plan")) sessionStorage.setItem("plan", userType.planType);

      if (hasProfile) {
        navigate("/dashboard");
      } else {
        const hasUsername = sessionStorage.getItem("claimedUsername") || userType?.userName;
        if (hasUsername) {
          if (userType?.userName) sessionStorage.setItem("claimedUsername", userType.userName);
          const plan = sessionStorage.getItem("plan") || "";
          const isAlreadyPro = plan === "pro_beta_founding" || plan === "pro_trial" || plan === "pro";
          navigate(isAlreadyPro ? "/profile/create" : "/register/trial");
        } else {
          navigate("/register/username");
        }
      }
    } catch (err) {
      const status = err?.response?.status;
      const msg = err?.response?.data?.message;
      if (status === 429) {
        toastr.error(msg || "Account temporarily locked. Try again in 15 minutes.");
      } else if (status === 401 || status === 403) {
        toastr.error("Email or password is incorrect");
      } else if (!err?.response) {
        toastr.error("Can't reach the server. Please try again in a moment.");
      } else {
        toastr.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <AuthToggle activeBtn={activeBtn} setActiveBtn={setActiveBtn} />

      <h2 className="font-extrabold text-2xl sm:text-3xl text-gray-900 mt-5 sm:mt-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {isClaim ? "Claim your page" : activeBtn === 0 ? "Welcome back" : "Create your account"}
      </h2>
      <p className="text-gray-500 text-sm mt-1.5 mb-5 sm:mb-8">
        {isClaim
          ? <>Your page is ready at <span className="font-semibold text-gray-700">tailsurf.com/{claimUsername}</span>. Sign up to make it yours.</>
          : activeBtn === 0 ? "Login to your account" : "Sign up to get started — it's free"}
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
        <>
          <div className="flex items-center gap-4">
            <InputPP label="First Name" name="firstName" value={form.firstName} onChange={handleChange} error={errors.firstName} className="w-full text-sm py-1" maxLength={30} />
            <InputPP label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} error={errors.lastName} className="w-full text-sm py-1" maxLength={30} />
          </div>
          <div className="mb-1">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Username <span className="text-gray-400 font-normal text-xs">(your tailsurf.com link)</span>
            </label>
            <div className={`flex items-center border-2 rounded-xl px-4 py-2.5 transition ${isClaim ? 'border-[#655CBC]/30 bg-[#655CBC]/5' : 'border-gray-200 focus-within:border-[#655CBC] focus-within:ring-1 focus-within:ring-[#655CBC]/20'}`}>
              <span className="text-gray-400 text-sm font-mono whitespace-nowrap">tailsurf.com/</span>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={(e) => setForm(prev => ({ ...prev, username: e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30) }))}
                placeholder="username"
                maxLength={30}
                readOnly={isClaim}
                className={`bg-transparent border-none outline-none text-sm font-mono font-semibold flex-1 ml-0.5 placeholder:text-gray-400 w-full ${isClaim ? 'text-[#655CBC] cursor-default' : 'text-gray-900'}`}
              />
            </div>
          </div>
        </>
      )}

      <div className={activeBtn === 1 ? "flex flex-col gap-0" : "flex flex-col gap-0"}>
        <InputPP label="Email" name="email" value={form.email} onChange={handleChange} error={errors.email} className="w-full text-sm py-1" />
        <InputPP label="Password" type="password" name="password" value={form.password} onChange={handleChange} error={errors.password} className="w-full text-sm py-1" />
      </div>


      {activeBtn === 1 && !isClaim && (
        <div className="mt-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Choose your plan</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setSelectedPlan("pro")}
              className={`flex-1 relative rounded-xl border-2 p-3 text-left transition-all ${
                selectedPlan === "pro"
                  ? "border-[#655CBC] bg-[#655CBC]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {selectedPlan === "pro" && (
                <div className="absolute top-2 right-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#655CBC" stroke="white" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="8 12 11 15 16 9" strokeWidth="2.5"/></svg>
                </div>
              )}
              <p className="text-sm font-bold text-gray-900">Pro</p>
              <p className="text-xs text-gray-500 mt-0.5">$29/mo after trial</p>
              <p className="text-[10px] text-[#655CBC] font-semibold mt-1">Calendar, invoicing, analytics</p>
            </button>
            <button
              type="button"
              onClick={() => { setSelectedPlan("free"); setForm(prev => ({ ...prev, couponCode: "" })); }}
              className={`flex-1 relative rounded-xl border-2 p-3 text-left transition-all ${
                selectedPlan === "free"
                  ? "border-[#655CBC] bg-[#655CBC]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {selectedPlan === "free" && (
                <div className="absolute top-2 right-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#655CBC" stroke="white" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="8 12 11 15 16 9" strokeWidth="2.5"/></svg>
                </div>
              )}
              <p className="text-sm font-bold text-gray-900">Free</p>
              <p className="text-xs text-gray-500 mt-0.5">$0 forever</p>
              <p className="text-[10px] text-gray-400 font-semibold mt-1">Profile page + contact form</p>
            </button>
          </div>

          {selectedPlan === "pro" && (
            <div className="mt-3">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Beta access code
                <span className="text-[10px] font-semibold text-[#655CBC] bg-purple-50 px-2 py-0.5 rounded-full ml-2">BETA</span>
              </label>
              <input
                type="text"
                name="couponCode"
                value={form.couponCode}
                onChange={(e) => setForm(prev => ({ ...prev, couponCode: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') }))}
                placeholder="Enter your code"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-400 font-mono tracking-wider"
              />
              {form.couponCode === "PETSITTER10" && (
                <p className="flex items-center gap-1.5 mt-1.5 text-green-600 text-xs font-medium">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  6 months free Pro
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {activeBtn === 1 ? (
        <div className="mt-4 p-4 bg-gray-50 rounded-2xl border border-gray-200">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#655CBC] focus:ring-[#655CBC] cursor-pointer flex-shrink-0"
            />
            <span className="text-gray-600 text-xs leading-relaxed">
              I confirm I am <strong>at least 18 years old</strong>. I understand that Tailsurf is a <strong>website-building tool only</strong> — Tailsurf does <strong>not screen, verify, or guarantee</strong> any pet sitter or pet owner on the platform. I am responsible for <strong>vetting my own clients</strong> before providing services. I agree to the <a href="/terms" className="text-[#655CBC] hover:underline">Terms of Service</a> and <a href="/privacy" className="text-[#655CBC] hover:underline">Privacy Policy</a>.
            </span>
          </label>
          <div className="mt-3 flex items-center justify-between">
            <HCaptcha
              sitekey={HCAPTCHA_SITE_KEY}
              onVerify={(token) => setCaptchaToken(token)}
              onExpire={() => setCaptchaToken(null)}
              ref={captchaRef}
              size="compact"
            />
          </div>
        </div>
      ) : (
        <p className="text-gray-500 mt-3 text-xs">
          By signing in, you agree to Tailsurf's <a href="/terms" className="text-[#655CBC] underline font-medium">Terms of Service</a> and <a href="/privacy" className="text-[#655CBC] underline font-medium">Privacy Policy</a>, including any updates since you last signed in.
        </p>
      )}

      <button
        onClick={isClaim ? handleClaim : activeBtn === 1 ? handleSignup : handleSignIn}
        disabled={loading || (activeBtn === 1 && !agreedToTerms)}
        className="mt-5 w-full text-base font-semibold rounded-full py-3.5 transition-all duration-200 disabled:cursor-not-allowed"
        style={{
          background: (loading || (activeBtn === 1 && !agreedToTerms)) ? '#E5E7EB' : isClaim ? '#43623D' : '#655CBC',
          color: (loading || (activeBtn === 1 && !agreedToTerms)) ? '#9CA3AF' : '#FFFFFF',
        }}
      >
        {loading ? (isClaim ? "Claiming..." : activeBtn === 1 ? "Signing up..." : "Signing in...") : isClaim ? "Claim my page" : activeBtn === 1 ? "Sign Up" : "Continue"}
      </button>

      <p className="text-center text-gray-400 text-xs mt-6">
        {activeBtn === 0 && <><a href="/forgot-password" className="text-[#655CBC] hover:underline">Forgot password?</a> · </>}
        Need help? <a href="mailto:info.tailsurf@gmail.com" className="text-[#655CBC] hover:underline">info.tailsurf@gmail.com</a>
      </p>
    </div>
  );
};
