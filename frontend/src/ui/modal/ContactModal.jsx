import React, { useState, useRef } from 'react';
import { FiCheck, FiX } from "react-icons/fi";
import { toastr } from '../../utils/toastr';
import HCaptcha from "@hcaptcha/react-hcaptcha";

const HCAPTCHA_SITE_KEY = process.env.REACT_APP_HCAPTCHA_SITE_KEY || "10000000-ffff-ffff-ffff-000000000001";

const ContactModal = ({ adminName, success = false, isOpen, onClose, handleSend, formValues, defaultMessage = '' }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: defaultMessage });
  const [sending, setSending] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const captchaRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    formValues(updated);
  };

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return;
    const { name, email, message } = formData;
    if (!name.trim()) return toastr.error('Name is required');
    if (!email.trim() || !validateEmail(email)) return toastr.error('Enter a valid email');
    if (!message.trim()) return toastr.error('Message is required');
    if (!captchaToken) return toastr.error('Please complete the captcha');
    setSending(true);
    await handleSend();
    setSending(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={(e) => e.stopPropagation()}>

        {!success ? (
          <>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">{adminName}'s Contact Form</h3>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition">
                <FiX className="text-sm" />
              </button>
            </div>

            <form className="p-6 space-y-4" onSubmit={handleSubmit}>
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
                <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Jane Smith"
                  className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-300" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Email address <span className="text-red-400">*</span></label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="jane@email.com"
                  className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-300" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Message <span className="text-red-400">*</span></label>
                <textarea name="message" rows="3" value={formData.message} onChange={handleChange} placeholder="Hi! I'd love to request a dog walking session..."
                  className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition resize-none placeholder:text-gray-300" />
              </div>

              <div className="flex justify-center">
                <HCaptcha
                  sitekey={HCAPTCHA_SITE_KEY}
                  onVerify={(token) => setCaptchaToken(token)}
                  onExpire={() => setCaptchaToken(null)}
                  ref={captchaRef}
                  size="compact"
                />
              </div>

              <button type="submit" disabled={sending || !captchaToken}
                className={`w-full py-3 text-sm font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
                  sending || !captchaToken
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-[#3B5AE6] text-white hover:opacity-90 shadow-md hover:shadow-lg'
                }`}>
                {sending ? (
                  <><svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg> Sending...</>
                ) : `Send to ${adminName}`}
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 p-10">
            <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: '#e8f0e6' }}>
              <FiCheck className="text-2xl" style={{ color: '#43623D' }} strokeWidth={3} />
            </div>
            <h4 className="text-gray-900 font-bold text-[16px]">Message sent!</h4>
            <p className="text-gray-400 text-[13px] text-center max-w-xs">
              {adminName} will get back to you as soon as possible.
            </p>
            <p className="text-gray-300 text-[10px] text-center max-w-xs mt-2">
              This form is powered by Petreach, a website tool for pet sitters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
