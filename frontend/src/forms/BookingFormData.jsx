import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  formatHeader,
  formatPhoneNumber,
  formatPhoneNumberNew,
} from "../utils/formators";
import { phoneRegex } from "../utils/validators";
import { updateSlotBooking } from "../services/booking/manageBookings/updateSlotService";
import { creatPreviewInvoice } from "../services/booking/invoice/previewInvoiceService";
import { setInvoicePreviewVal } from "../store/slice/invoiceSlice";
import { setBookingForm } from "../store/slice/bookingSlice";
import { FaChevronLeft } from "react-icons/fa";
import { InputPP } from "../features/Custom/InputPP";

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
  const [hp, setHp] = useState("");
  const slotId = sessionStorage.getItem("timeId");
  const serviceDetails = sessionStorage.getItem("serviceType");

  useEffect(() => {
    if (bookingData) setForm(bookingData);
  }, []);

  useEffect(() => {
    if (serviceDetails) setServiceValues(JSON.parse(serviceDetails));
  }, [serviceDetails]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "contactNumber") value = formatPhoneNumberNew(value);
    setForm({ ...form, [name]: value });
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (hp) { return; }
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const bookingDetails = {
      pricingType:
        serviceValues?.priceType === "30 Minutes"
          ? "THIRTY_MIN"
          : serviceValues?.priceType,
      serviceType: serviceValues?.serviceName,
      client: { ...form },
    };

    try {
      const response = await updateSlotBooking(slotId, bookingDetails);
      const invoicePreview = await creatPreviewInvoice(
        response?.id,
        response?.userProfileId
      );
      dispatch(setInvoicePreviewVal(invoicePreview));
      dispatch(setBookingForm(form));
      navigate("/booking/invoice");
    } catch (err) {
      console.error("Error in booking or invoice generation", err);
    }
  };

  return (
    <section className="w-full px-5 py-7 border rounded-xl">
      <h3 className="text-[#2B2B2D] text-lg font-medium">
        Complete Your Request
      </h3>
      <p className="text-[#9398A2]">
        Fill in your details to send your request.
      </p>
      <div className="flex items-center gap-3 text-[#6F7681] py-5">
        <Link to="/booking/slot">
          <FaChevronLeft />
        </Link>
        <div>
          <h4>{formatHeader(bookingData.date)}</h4>
          <p>{bookingData.time}</p>
        </div>
      </div>
      <form className="w-full space-y-5">
        <input
          type="text"
          name="website"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
          tabIndex={-1}
          autoComplete="off"
        />
        <InputPP
          hideHyt="h-3"
          label="Your Name"
          name="name"
          placeholder="Enter your fullname"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          required
          className="w-full text-base py-2"
        />
        <div className="flex gap-8">
          <InputPP
            hideHyt="h-3"
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="your@gmail.com"
            required
            className="w-full text-base py-2"
          />
          <InputPP
            hideHyt="h-3"
            label="Contact Number"
            name="contactNumber"
            required={true}
            value={bookingData?.contactNumber || form.contactNumber}
            onChange={handleChange}
            onInputFormat={formatPhoneNumber} // <-- add this
            placeholder="(123) 456-7890"
            error={errors.contactNumber}
            className="w-full text-base py-2"
          />
        </div>
        <div className="flex gap-8">
          <InputPP
            hideHyt="h-3"
            label="Pet Name"
            name="petName"
            placeholder="Enter your pet's name"
            value={form.petName}
            onChange={handleChange}
            error={errors.petName}
            required
            className="w-full text-base py-2"
          />
          <InputPP
            hideHyt="h-3"
            label="Pet Type"
            name="petType"
            value={form.petType}
            onChange={handleChange}
            error={errors.petType}
            placeholder="Enter your Pet type"
            required
            className="w-full text-base py-2"
          />
        </div>
        <InputPP
          hideHyt="h-3"
          label="Pet Owner's Address"
          name="address"
          placeholder="Enter your full address"
          value={form.address}
          onChange={handleChange}
          error={errors.address}
          required
          className="w-full text-base py-2"
        />
        <InputPP
          hideHyt="h-3"
          label="Service Location"
          name="serviceLocation"
          placeholder="Enter service location"
          value={form.serviceLocation}
          onChange={handleChange}
          error={errors.serviceLocation}
          required
          className="w-full text-base py-2"
        />
        <div>
          <h2 className="text-[#49494B]">Special Instructions</h2>
          <textarea
            name="specialInstruction"
            rows="4"
            placeholder="Any special care instructions, dietary needs, or other info..."
            value={form.specialInstruction}
            onChange={handleChange}
            className="w-full text-base py-2 border rounded-md"
          />
        </div>
        <p className="text-[#9297A2] py-2">
          Optional: Include any specific details about your pet's needs.
        </p>

        <label className="flex items-start gap-3 py-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#43623D] focus:ring-[#43623D] cursor-pointer flex-shrink-0"
          />
          <span className="text-xs text-gray-500 leading-relaxed">
            I understand that Petreach is a software tool only and does not provide, guarantee, or insure any pet care services.
            The request is directly with the pet sitter, not Petreach. I have independently evaluated this pet sitter and accept
            all responsibility for this arrangement. I agree to Petreach's{" "}
            <a href="/terms" target="_blank" className="text-[#655CBC] hover:underline">Terms of Service</a> and{" "}
            <a href="/privacy" target="_blank" className="text-[#655CBC] hover:underline">Privacy Policy</a>.
          </span>
        </label>

        <button
          type="submit"
          onClick={handleSubmit}
          disabled={!agreedToTerms}
          className={`w-full text-base font-semibold px-4 py-3 rounded-full shadow-md transition-all duration-300 ${
            agreedToTerms
              ? "bg-[#C8F169] hover:opacity-90 text-[#2a3e26]"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Next
        </button>
      </form>
    </section>
  );
};
