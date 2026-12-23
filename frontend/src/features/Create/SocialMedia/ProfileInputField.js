import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSocialMediaValues } from "../../../store/slice/formSlice";

const URL_PATTERNS = {
  instagram: /^https?:\/\/(www\.)?instagram\.com\/.+/i,
  facebook: /^https?:\/\/(www\.)?facebook\.com\/.+/i,
  tiktok: /^https?:\/\/(www\.)?tiktok\.com\/@?.+/i,
};

function ProfileInputField({ name, label, placeholder, helperText }) {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.form.socialMediaUrls?.[name] || "");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const val = e.target.value;
    dispatch(setSocialMediaValues({ key: e.target.name, value: val }));

    if (val.trim() && URL_PATTERNS[name] && !URL_PATTERNS[name].test(val)) {
      setError(`Please enter a valid ${label} URL`);
    } else {
      setError("");
    }
  };

  return (
    <fieldset className="mb-5">
      <label className="text-sm font-semibold text-gray-700 block mb-1">{label}</label>
      <input
        type="url"
        name={name}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 text-[15px] bg-white rounded-xl border text-gray-900 placeholder:text-gray-400 focus:ring-0 outline-none transition-all ${
          error ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-gray-900"
        }`}
      />
      {error ? (
        <p className="text-[12px] text-red-400 mt-1">{error}</p>
      ) : (
        <p className="text-[12px] text-gray-400 mt-1">{helperText}</p>
      )}
    </fieldset>
  );
}

export default ProfileInputField;
