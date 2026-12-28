import { useEffect, useState, useRef } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  formatHeader,
  formatPhoneNumber,
  formatPhoneNumberNew,
} from "../utils/formators";
import { phoneRegex } from "../utils/validators";
import { updateSlotBooking } from "../services/booking/manageBookings/updateSlotService";
import { createClientBooking } from "../services/booking/createClientBooking";
import { creatPreviewInvoice } from "../services/booking/invoice/previewInvoiceService";
import { setInvoicePreviewVal } from "../store/slice/invoiceSlice";
import { setBookingForm } from "../store/slice/bookingSlice";
import { FiChevronLeft, FiCalendar, FiClock, FiUser, FiMail, FiPhone, FiMapPin, FiEdit3 } from "react-icons/fi";
import { toastr } from "../utils/toastr";

const Field = ({ label, icon, required, error, children }) => (
  <div>
    <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-1.5">
      {icon && <span className="text-gray-400">{icon}</span>}
      {label}
      {required && <span className="text-red-400">*</span>}
    </label>
    {children}
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

const Input = ({ error, value, ...props }) => (
  <input
    {...props}
    value={value ?? ""}
    className={`w-full px-4 py-3 bg-white border ${error ? 'border-red-300 focus:border-red-400' : 'border-gray-200 focus:border-[#655CBC]'} rounded-xl text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:ring-2 focus:ring-[#655CBC]/10`}
  />
);

export const BookingFormData = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bookingData = useSelector((state) => state.bookingForm);

  const [form, setForm] = useState({
    name: "",
    email: "",
    contactNumber: "",
    petName: "",
    petType: "",
    address: "",
    serviceLocation: "",
    specialInstruction: "",
  });

  const [errors, setErrors] = useState({});
  const [serviceValues, setServiceValues] = useState([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hp, setHp] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const captchaRef = useRef(null);
  const HCAPTCHA_SITE_KEY = process.env.REACT_APP_HCAPTCHA_SITE_KEY;
  const slotId = sessionStorage.getItem("timeId");
  const serviceDetails = sessionStorage.getItem("serviceType");

  const initialized = useRef(false);
  useEffect(() => {
    if (!initialized.current && bookingData) {
      initialized.current = true;
      const hasData = bookingData.name || bookingData.email || bookingData.petName;
      if (hasData) {
        setForm({
          name: bookingData.name || "",
          email: bookingData.email || "",
          contactNumber: bookingData.contactNumber || "",
          petName: bookingData.petName || "",
          petType: bookingData.petType || "",
          address: bookingData.address || "",
          serviceLocation: bookingData.serviceLocation || "",
          specialInstruction: bookingData.specialInstruction || "",
        });
      }
    }
  }, [bookingData]);

  useEffect(() => {
    if (serviceDetails) setServiceValues(JSON.parse(serviceDetails));
  }, [serviceDetails]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "contactNumber") value = formatPhoneNumberNew(value);
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  };

  const validate = () => {
    const err = {};
    if (!form.name?.trim()) err.name = "Name is required";
    if (!form.email?.trim()) err.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Invalid email";
    if (!form.contactNumber?.trim())
      err.contactNumber = "Contact number is required";
    else if (!phoneRegex.test(form.contactNumber))
      err.contactNumber = "Enter a valid number";
    if (!form.petName?.trim()) err.petName = "Pet name is required";
    if (!form.petType?.trim()) err.petType = "Pet type is required";
    if (!form.address?.trim()) err.address = "Address is required";
    if (!form.serviceLocation?.trim())
      err.serviceLocation = "Service location is required";
    return err;
  };

  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (hp) return;
    if (!captchaToken) {
      setSubmitError("Please complete the captcha verification above.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError("Please fill in all required fields.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await createClientBooking(slotId, form, captchaToken);
      dispatch(setBookingForm(form));
      sessionStorage.setItem("bookingEmail", form.email);

      try {
        const invoicePreview = await creatPreviewInvoice(response?.id, response?.userProfileId);
        dispatch(setInvoicePreviewVal(invoicePreview));
      } catch (invoiceErr) {
        console.error("Invoice preview failed, proceeding anyway", invoiceErr);
      }

      navigate("/booking/invoice");
    } catch (err) {
      console.error("Booking failed", err);
      const errMsg = err?.response?.data || err?.message || "Something went wrong";
      const msg = typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg);
      setSubmitError(msg.includes("not available") ? "This time slot is no longer available. Please go back and select a different date." : msg);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full">
      {/* Error banner */}
      {submitError && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5 flex items-start gap-2.5">
          <span className="text-red-500 text-sm mt-0.5 flex-shrink-0">⚠</span>
          <p className="text-sm text-red-700">{submitError}</p>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Complete Your Request</h2>
        <p className="text-gray-500 text-sm mt-1">Fill in your details to send your request</p>
      </div>

      {/* Date/Time card */}
      <div className="flex items-center gap-4 bg-[#f8f6ff] border border-[#655CBC]/15 rounded-2xl px-5 py-4 mb-8">
        <Link to="/booking/slot" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition flex-shrink-0">
          <FiChevronLeft className="text-sm" />
        </Link>
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2">
            <FiCalendar className="text-[#655CBC]" />
            <span className="text-sm font-semibold text-gray-900">{formatHeader(bookingData.date)}</span>
          </div>
          {bookingData.time && (
            <div className="flex items-center gap-2">
              <FiClock className="text-[#655CBC]" />
              <span className="text-sm text-gray-600">{bookingData.time}</span>
            </div>
          )}
        </div>
      </div>

      <form className="w-full" onSubmit={handleSubmit}>
        <input
          type="text"
          name="website"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Section: Your Info */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#655CBC]/10 flex items-center justify-center"><FiUser className="text-[#655CBC] text-[10px]" /></div>
            Your Information
          </h3>
          <div className="space-y-4">
            <Field label="Full Name" icon={<FiUser className="text-xs" />} required error={errors.name}>
              <Input name="name" placeholder="Enter your full name" value={form.name} onChange={handleChange} error={errors.name} />
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Email" icon={<FiMail className="text-xs" />} required error={errors.email}>
                <Input name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} error={errors.email} />
              </Field>
              <Field label="Contact Number" icon={<FiPhone className="text-xs" />} required error={errors.contactNumber}>
                <Input name="contactNumber" placeholder="(123) 456-7890" value={form.contactNumber} onChange={handleChange} error={errors.contactNumber} />
              </Field>
            </div>
          </div>
        </div>

        {/* Section: Pet Info */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#FF6600]/10 flex items-center justify-center text-[10px]">🐾</div>
            Pet Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Pet Name" required error={errors.petName}>
              <Input name="petName" placeholder="e.g. Max, Bella, Luna" value={form.petName} onChange={handleChange} error={errors.petName} />
            </Field>
            <Field label="Pet Type" required error={errors.petType}>
              <Input name="petType" placeholder="e.g. Dog, Cat, Bird" value={form.petType} onChange={handleChange} error={errors.petType} />
            </Field>
          </div>
        </div>

        {/* Section: Location */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#43623D]/10 flex items-center justify-center"><FiMapPin className="text-[#43623D] text-[10px]" /></div>
            Location
          </h3>
          <div className="space-y-4">
            <Field label="Your Address" icon={<FiMapPin className="text-xs" />} required error={errors.address}>
              <Input name="address" placeholder="Enter your home address" value={form.address} onChange={handleChange} error={errors.address} />
            </Field>
            <Field label="Service Location" required error={errors.serviceLocation}>
              <Input name="serviceLocation" placeholder="Where should the service take place?" value={form.serviceLocation} onChange={handleChange} error={errors.serviceLocation} />
            </Field>
          </div>
        </div>

        {/* Section: Instructions */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#655CBC]/10 flex items-center justify-center"><FiEdit3 className="text-[#655CBC] text-[10px]" /></div>
            Special Instructions <span className="text-gray-400 font-normal normal-case tracking-normal text-[10px]">(optional)</span>
          </h3>
          <textarea
            name="specialInstruction"
            rows="3"
            placeholder="Any dietary needs, medication schedules, favorite toys, or other important details..."
            value={form.specialInstruction}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#655CBC] focus:ring-2 focus:ring-[#655CBC]/10 resize-none"
          />
        </div>

        {/* Captcha */}
        <div className="flex justify-center mb-6">
          <HCaptcha
            sitekey={HCAPTCHA_SITE_KEY}
            onVerify={(token) => setCaptchaToken(token)}
            onExpire={() => setCaptchaToken(null)}
            ref={captchaRef}
            size="compact"
          />
        </div>

        {/* Legal disclaimer */}
        <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer select-none mb-6 border border-gray-100">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#655CBC] focus:ring-[#655CBC] cursor-pointer flex-shrink-0"
          />
          <span className="text-xs text-gray-500 leading-relaxed">
            I confirm that I am at least 18 years old. I understand and agree that: (1) Tailsurf is a <strong>software tool only</strong> that enables pet sitters to create profile pages and manage their own business — Tailsurf is not a pet care provider, marketplace, agency, or referral service; (2) Tailsurf does <strong>not employ, endorse, vet, screen, insure, or background-check</strong> any pet sitter on the platform; (3) this request is made <strong>directly to the pet sitter</strong>, not to Tailsurf; (4) I am <strong>solely responsible</strong> for independently evaluating this pet sitter's qualifications, experience, and suitability before entrusting them with my pet; (5) Tailsurf assumes <strong>no liability whatsoever</strong> for any injury, loss, damage, or death arising from pet care services arranged through this tool. I agree to Tailsurf's{" "}
            <a href="/terms" target="_blank" className="text-[#655CBC] hover:underline font-medium">Terms of Service</a> and{" "}
            <a href="/privacy" target="_blank" className="text-[#655CBC] hover:underline font-medium">Privacy Policy</a>.
          </span>
        </label>

        {/* Submit */}
        <button
          type="submit"
          disabled={!agreedToTerms || loading}
          onClick={() => { setSubmitError(""); }}
          className={`w-full text-base font-bold px-6 py-4 rounded-full shadow-md transition-all duration-200 ${
            agreedToTerms && !loading
              ? "bg-[#C8F169] hover:opacity-90 hover:shadow-lg hover:scale-[1.01] text-[#2a3e26]"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Submitting..." : "Continue to Review"}
        </button>
        <div className="h-20" />
      </form>
    </section>
  );
};
