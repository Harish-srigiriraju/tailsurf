import React, { useEffect, useState } from "react";
import FormField from "./FormField";
import ProfilePictureUpload from "./ProfilePictureUpload";
import { useDispatch, useSelector } from "react-redux";
import { updateForm } from "../../../store/slice/formSlice";
import { formatPhoneNumber } from "../../../utils/formators";
import { getuserProfileDetails } from "../../../services/userProfileService";

export default function PersonalInfoForm() {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form);
  const profileData = useSelector((state) => state.profile);
  const valueTag = profileData?.updateNewData;
  const userId = sessionStorage.getItem("userId");

  const [userDetails, setUserDetails] = useState(null);

  // Fetch user details ONCE and store in local state
  useEffect(() => {
    const fetchUserDetails = async () => {
      const response = await getuserProfileDetails(userId);
      setUserDetails(response);
    };
    fetchUserDetails();
  }, [userId]);

  // Prefill form ONLY if not editing and fields are empty
  useEffect(() => {
    if (
      userDetails &&
    
      !formData.firstName &&
      !formData.lastName &&
      !formData.email
    ) {
      dispatch(
        updateForm({
          ...formData,
          firstName: userDetails.firstName || "",
          lastName: userDetails.lastName || "",
          email: userDetails.email || "",
        })
      );
    }
  }, [
    userDetails,
  
    formData.firstName,
    formData.lastName,
    formData.email,
    dispatch,
    formData,
  ]);

  useEffect(() => {
    if (profileData?.isFreshEdit && valueTag) {
      dispatch(updateForm({ ...formData, ...valueTag }));
    }
  }, [dispatch, profileData?.isFreshEdit, valueTag]);

  // --- Enhanced handleChange for phone field ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "phone") {
      const digits = value.replace(/\D/g, "");
      const prevDigits = (formData.phone || "").replace(/\D/g, "");
      if (
        digits.length > prevDigits.length ||
        value.length > (formData.phone || "").length
      ) {
        newValue = formatPhoneNumber(value);
      } else {
        // Allow deleting without reformatting
        newValue = value;
      }
    }

    dispatch(updateForm({ ...formData, [name]: newValue }));
  };

  return (
    <section className="px-6 sm:px-8 py-8 bg-white rounded-2xl border-2 border-gray-200 shadow-sm">
      <header className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Personal Information
        </h2>
        <span
          className={`${
            profileData?.isEdit ? "hidden" : ""
          } text-[11px] font-bold px-3 py-1 rounded-full`}
          style={{ background: '#655CBC', color: '#fff' }}
        >
          Step 1 of 6
        </span>
      </header>

      <p className="text-gray-500 text-sm mb-8">
        Tell us about yourself and your pet sitting services.
      </p>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col items-center gap-2">
          <ProfilePictureUpload />
          <span className="text-[11px] text-gray-400">
            Upload a clear profile picture
          </span>
        </div>

        <div className="w-full flex gap-4 max-md:flex-col">
          <FormField
            name="firstName"
            label="First Name"
            placeholder="Enter your first name"
            required
            value={formData.firstName || ""}
            onChange={handleChange}
          />
          <FormField
            name="lastName"
            label="Last Name"
            placeholder="Enter your last name"
            required
            value={formData.lastName || ""}
            onChange={handleChange}
          />
        </div>

        <FormField
          name="email"
          label="Email"
          placeholder="your.email@example.com"
          required
          fullWidth
          value={formData.email || ""}
          onChange={handleChange}
        />

        <div className="flex flex-col gap-1 w-full">
          <FormField
            name="phone"
            label={
              <span>
                Phone Number{" "}
                <span className="text-xs text-gray-400">
                  (Format: (123) 456-7890)
                </span>
              </span>
            }
            placeholder="(123) 456-7890"
            required
            fullWidth
            value={formData.phone || ""}
            onChange={handleChange}
            maxLength={14}
          />
        </div>

        <div className="flex gap-4 max-md:flex-col">
          <FormField
            name="city"
            label="City"
            placeholder="Enter your city"
            required
            value={formData.city || ""}
            onChange={handleChange}
          />
          <FormField
            name="state"
            label="State"
            placeholder="Enter your state"
            required
            value={formData.state || ""}
            onChange={handleChange}
          />
          <FormField
            name="zipCode"
            label="Zip Code"
            placeholder="Enter your zip code"
            required
            value={formData.zipCode || ""}
            onChange={handleChange}
          />
        </div>

        <FormField
          name="bio"
          label="Bio"
          placeholder="Tell pet owners about yourself, your experience with pets, and the services you offer."
          required
          maxlength="50"
          fullWidth
          multiline
          wordCount
          value={formData.bio || ""}
          onChange={handleChange}
        />

        <p className="mt-2.5 text-[13px] text-gray-400 max-sm:text-base">
          This will be displayed on your public profile.
        </p>
      </div>
    </section>
  );
}