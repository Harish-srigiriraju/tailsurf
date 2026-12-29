import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { getuserProfileDetails } from "../services/userProfileService";
import { sendEmail } from "../services/sendEmailsService";
import { fetchImgs } from "../services/userProfileService";
import { toastr } from "../utils/toastr";
import { Logo } from "../ui/ui/Logo";
import { FiArrowLeft, FiCheck } from "react-icons/fi";
import HCaptcha from "@hcaptcha/react-hcaptcha";

const HCAPTCHA_SITE_KEY = process.env.REACT_APP_HCAPTCHA_SITE_KEY;

const ContactSitter = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [profilePicUrl, setProfilePicUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const [agreedToDisclaimer, setAgreedToDisclaimer] = useState(false);
  const captchaRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getuserProfileDetails(username);
        setProfile(data);
        if (data.profilePhotoUrl) {
          setProfilePicUrl(data.profilePhotoUrl);
        } else if (data.profilePhoto) {
          const url = await fetchImgs(data.profilePhoto);
          if (url) setProfilePicUrl(url);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };
    if (username) load();
  }, [username]);

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return;
    if (!form.name.trim()) return toastr.error("Name is required");
    if (!form.email.trim() || !validateEmail(form.email)) return toastr.error("Enter a valid email");
    if (!form.message.trim()) return toastr.error("Message is required");
    if (!captchaToken) return toastr.error("Please complete the captcha");
    if (!agreedToDisclaimer) return toastr.error("Please agree to the disclaimer");

    setSending(true);
    try {
      await sendEmail(profile.id, { name: form.name, email: form.email, message: form.message }, captchaToken);
      setSent(true);
    } catch (err) {
      toastr.error("Couldn't send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-[3px] border-[#655CBC] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-6">
        <div className="text-center">
          <p className="text-3xl mb-3">🐾</p>
          <h1 className="text-lg font-bold text-gray-900">Pet sitter not found</h1>
          <Link to="/" className="text-sm text-[#655CBC] hover:underline mt-3 inline-block">Go home</Link>
        </div>
      </div>
    );
  }

  const sitterName = profile.firstName || "this sitter";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Logo size="sm" />
          <Link
            to={`/${profile.userName || username}`}
            className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1.5 transition"
          >
            <FiArrowLeft className="text-xs" /> Back to profile
          </Link>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-6 py-10">
        {sent ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-5" style={{ background: '#e8f0e6' }}>
              <FiCheck className="text-3xl" style={{ color: '#43623D' }} strokeWidth={3} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Message sent!</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-xs mx-auto">
              {sitterName} will get back to you as soon as possible.
            </p>
            <p className="text-gray-400 text-xs mt-4">
              This message was sent directly to {sitterName}. tailsurf is a software tool and is not part of this arrangement.
            </p>
            <Link
              to={`/${profile.userName || username}`}
              className="inline-block mt-6 px-6 py-2.5 text-sm font-semibold rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
            >
              Back to profile
            </Link>
          </div>
        ) : (
          <>
            {/* Sitter info */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0" style={{ boxShadow: '0 0 0 3px #655CBC' }}>
                {profilePicUrl ? (
                  <img src={profilePicUrl} alt={sitterName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center text-xl">🐾</div>
                )}
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Contact {sitterName}</h1>
                <p className="text-sm text-gray-500">Send a message directly to {sitterName}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Your name <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Smith"
                  maxLength={50}
                  className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Email address <span className="text-red-400">*</span></label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@email.com"
                  maxLength={100}
                  className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Message <span className="text-red-400">*</span></label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={`Hi ${sitterName}! I'd love to request a pet care session...`}
                  rows="4"
                  maxLength={1000}
                  className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition resize-none placeholder:text-gray-400"
                />
                <p className="text-[10px] text-gray-400 mt-1 text-right">{form.message.length}/1000</p>
              </div>

              <div className="flex justify-center py-2">
                <HCaptcha
                  sitekey={HCAPTCHA_SITE_KEY}
                  onVerify={(token) => setCaptchaToken(token)}
                  onExpire={() => setCaptchaToken(null)}
                  ref={captchaRef}
                  size="compact"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer select-none bg-gray-50 rounded-xl p-4 border border-gray-100">
                <input
                  type="checkbox"
                  checked={agreedToDisclaimer}
                  onChange={(e) => setAgreedToDisclaimer(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#655CBC] focus:ring-[#655CBC] cursor-pointer flex-shrink-0"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I confirm that I am at least 18 years old. I understand that tailsurf is a software tool only — tailsurf does not employ, endorse, screen, or background-check any pet sitter. Any arrangement I make is solely between me and the pet sitter. tailsurf assumes no liability for any pet care services.{" "}
                  <a href="/terms" target="_blank" className="text-[#655CBC] hover:underline font-medium">Terms</a> · <a href="/privacy" target="_blank" className="text-[#655CBC] hover:underline font-medium">Privacy</a>
                </span>
              </label>

              <button
                type="submit"
                disabled={sending || !captchaToken || !agreedToDisclaimer}
                className={`w-full py-3.5 text-sm font-bold rounded-xl transition-all duration-200 ${
                  sending || !captchaToken || !agreedToDisclaimer
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-[#655CBC] text-white hover:opacity-90 shadow-md hover:shadow-lg'
                }`}
              >
                {sending ? "Sending..." : `Send to ${sitterName}`}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactSitter;
