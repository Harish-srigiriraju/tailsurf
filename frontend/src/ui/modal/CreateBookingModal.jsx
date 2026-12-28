import React, { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";

const initialFormState = {
  name: "",
  email: "",
  petName: "",
  petType: "",
  serviceType: "",
  price: "",
  address: "",
  startTime: "",
  endTime: "",
  pricingType: "",
  specialInstruction: "",
};

export const CreateBookingModal = ({
  isOpen,
  onClose,
  onCreate,
  storeData,
  getformData,
  bookingData = [],
  slotsData,
  editData,
  isEdit = false,
  selectedDate,
}) => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [availableTimes, setAvailableTimes] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [sendFormData, setSendFormData] = getformData;
  const [currentPriceType, setCurrentPriceType] = useState("");
  const [loading, setLoading] = useState(false);

  const isSameDate = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const getBookedTimes = () => {
    if (!Array.isArray(bookingData) || bookingData.length === 0||isEdit) return new Set();

    const booked = new Set();
    bookingData.forEach((booking) => {
      if (!booking?.startTime) return;
      const bookingDate = new Date(booking.startTime);
      if (isSameDate(bookingDate, new Date(selectedDate))) {
        const hh = String(bookingDate.getHours()).padStart(2, "0");
        const mm = String(bookingDate.getMinutes()).padStart(2, "0");
        booked.add(`${hh}:${mm}`);
      }
    });
    return booked;
  };

  const generateTimeSlots = (interval = 30) => {
    const now = new Date();
    const slots = [];
    const bookedTimes = getBookedTimes();

    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += interval) {
        const time = new Date(selectedDate);
        time.setHours(hour, minute, 0, 0);

        if (time > now) {
          const hh = String(hour).padStart(2, "0");
          const mm = String(minute).padStart(2, "0");
          const slotTime = `${hh}:${mm}`;
          if (!bookedTimes.has(slotTime)) {
            slots.push(slotTime);
          }
        }
      }
    }
    return slots;
  };

  useEffect(() => {
    if (!selectedDate) return;

    const interval =
      currentPriceType === "Hourly"
        ? 60
        : currentPriceType === "THIRTY_MIN"
        ? 30
        : currentPriceType === "Day" || currentPriceType === "Night"
        ? 0
        : 30;

    if (interval) {
      const slots = generateTimeSlots(interval);
      setAvailableTimes(slots);
    } else {
      setAvailableTimes([]);
    }
  }, [selectedDate, currentPriceType, bookingData]);

  useEffect(() => {
    setSendFormData(formData);
  }, [formData]);

  useEffect(() => {
    if (editData) {
      const serviceName = editData?.serviceType;
      const selectedService = storeData?.serviceCatalog?.find(
        (s) => s.serviceName === serviceName
      );
      const priceType = selectedService?.priceType || "";

      setCurrentPriceType(priceType);

      setFormData({
        name: editData?.client?.name || "",
        email: editData?.client?.email || "",
        petName: editData?.client?.petName || "",
        petType: editData?.client?.petType || "",
        serviceType: serviceName || "",
        price: selectedService?.price || editData?.client?.price || "",
        pricingType: priceType,
        address: editData?.client?.address || "",
        startTime:
          (priceType === "Day"|| priceType==="Night")
            ? editData?.startTime || ""
            : editData?.startTime
            ? new Date(editData?.startTime).toTimeString().slice(0, 5)
            : "",
        endTime:
          (priceType === "Day"|| priceType==="Night")
            ? editData?.endTime || ""
            : editData?.endTime
            ? new Date(editData?.endTime).toTimeString().slice(0, 5)
            : "",
        specialInstruction: editData?.client?.specialInstruction || "",
      });
    }
  }, [editData, storeData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "serviceType") {
      const selectedService = storeData?.serviceCatalog?.find(
        (s) => s.serviceName === value
      );
      const priceType = selectedService?.priceType;

      const updated = {
        ...formData,
        serviceType: value,
        price: selectedService?.price || "",
        pricingType: priceType || "",
        startTime: (priceType === "Day" ||priceType==="Night") ? `${selectedDate}T00:00:00` : "",
        endTime: (priceType === "Day" ||priceType==="Night")? `${selectedDate}T23:00:00` : "",
      };

      setCurrentPriceType(priceType);
      setFormData(updated);
      return;
    }

    setFormData((prev) => {
      let updated = { ...prev, [name]: value };
      return updated;
    });

    if (name === "startTime") {
      setSelectedSlot(value);
      setFormData((prev) => ({ ...prev, endTime: "" }));
    }
  };

  const validate = () => {
    const requiredFields = [
      "name",
      "email",
      "petName",
      "petType",
      "serviceType",
      "price",
      "address",
    ];

    if (currentPriceType !== "Day"&& currentPriceType!=="Night") {
      requiredFields.push("startTime", "endTime");
    }

    const newErrors = {};
    requiredFields.forEach((field) => {
      if (!formData[field]) newErrors[field] = "This field is required";
    });

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = async () => {
    if (!validate()) return;

    const start = currentPriceType === "Day" || currentPriceType === "Night"
      ? new Date(selectedDate).setHours(0, 0, 0, 0)
      : formData.startTime;

    const end = currentPriceType === "Day" || currentPriceType === "Night"
      ? new Date(selectedDate).setHours(23, 0, 0, 0)
      : formData.endTime;

    setLoading(true);
    try {
      await onCreate(selectedSlot || editData, {
        ...formData,
        startTime: typeof start === "string" ? start : new Date(start).toISOString(),
        endTime: typeof end === "string" ? end : new Date(end).toISOString(),
      });
    } finally {
      setLoading(false);
    }

    setFormData(initialFormState);
    setErrors({});
  };

  const serviceOptions = storeData?.serviceCatalog || [];
  if (!isOpen) return null;

  const startOptions = availableTimes.map((t) => ({
    value: t,
    label: t,
  }));

  const endOptions = availableTimes
    .filter((t) => formData.startTime && t > formData.startTime)
    .map((t) => ({
      value: t,
      label: t,
    }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-2xl relative z-50">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-bold text-gray-900">
            {isEdit ? "Edit Request" : "Create Request"}
          </h1>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition">
            <IoMdClose className="text-sm" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Pet Owner" name="name" value={formData.name} onChange={handleChange} error={errors.name} placeholder="Owner's full name" />
          <InputField label="Email" name="email" value={formData.email} onChange={handleChange} error={errors.email} placeholder="owner@email.com" />

          <InputField label="Pet Name" name="petName" value={formData.petName} onChange={handleChange} error={errors.petName} placeholder="Buddy" />
          <InputField label="Pet Type" name="petType" value={formData.petType} onChange={handleChange} error={errors.petType} placeholder="Dog, Cat, etc." />

          <div>
            <label className="text-sm font-semibold text-gray-700">Service Type <span className="text-red-400">*</span></label>
            <div className="relative mt-1">
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm bg-white rounded-xl border border-gray-200 text-gray-900 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all appearance-none pr-10 cursor-pointer"
              >
                <option value="">Select a Service</option>
                {serviceOptions.map((service, index) => (
                  <option key={index} value={service.serviceName}>
                    {service.serviceName}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </div>
            </div>
            {errors.serviceType && <p className="text-red-400 text-xs mt-1">{errors.serviceType}</p>}
          </div>

          <InputField label="Price ($)" name="price" type="number" value={formData.price} onChange={handleChange} error={errors.price} disabled placeholder="Auto-filled" />

          <div className="md:col-span-2">
            <InputField label="Address" name="address" value={formData.address} onChange={handleChange} error={errors.address} placeholder="Service location" />
          </div>

          {(currentPriceType !== "Day" && currentPriceType!=="Night") && (
            <>
              <SelectField label="Start Time" name="startTime" value={formData.startTime} onChange={handleChange} options={startOptions} error={errors.startTime} />
              <SelectField label="End Time" name="endTime" value={formData.endTime} onChange={handleChange} options={endOptions} error={errors.endTime} />
            </>
          )}

          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-gray-700">Notes</label>
            <textarea
              name="specialInstruction"
              value={formData.specialInstruction}
              onChange={handleChange}
              placeholder="Any special instructions..."
              className="w-full mt-1 px-4 py-3 text-sm bg-white rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all resize-none"
              rows="2"
            />
          </div>
        </div>

        <div className="flex justify-end mt-6 gap-3">
          <button onClick={onClose} className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-all">
            Cancel
          </button>
          <button onClick={handleCreate} disabled={loading} className={`px-6 py-2.5 text-sm font-semibold text-white bg-[#43623D] rounded-full shadow-sm hover:opacity-90 hover:shadow-md transition-all ${loading ? "opacity-50 cursor-not-allowed" : ""}`}>
            {loading ? "Creating..." : isEdit ? "Update Request" : "Create Request"}
          </button>
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, name, value, onChange, error, type = "text", disabled = false, placeholder = "" }) => (
  <div>
    <label className="text-sm font-semibold text-gray-700">{label} <span className="text-red-400">*</span></label>
    <input
      type={type}
      name={name}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      disabled={disabled}
      className={`w-full mt-1 px-4 py-3 text-sm bg-white rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all ${disabled ? "bg-gray-50 text-gray-500" : ""}`}
    />
    {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
  </div>
);

const SelectField = ({ label, name, value, onChange, options, error }) => (
  <div>
    <label className="text-sm font-semibold text-gray-700">{label} <span className="text-red-400">*</span></label>
    <div className="relative mt-1">
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 text-sm bg-white rounded-xl border border-gray-200 text-gray-900 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all appearance-none pr-10 cursor-pointer"
      >
        <option value="">Select {label}</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    </div>
    {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
  </div>
);
