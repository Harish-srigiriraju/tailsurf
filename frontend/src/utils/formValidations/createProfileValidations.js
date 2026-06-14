 
export const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
const zipCodeRegex = /^\d{5}(-\d{4})?$/;
// utils/validation.js
export const validateTabFields = (tabIndex, profileData) => {
    const errors = [];
  
    if (tabIndex === 0) {
      if (!profileData.profilePic) errors.push("Profile photo is required.");
      if (!profileData.firstName) errors.push("First name is required.");
      if (!profileData.lastName) errors.push("Last name is required.");
      if (!profileData.email) errors.push("Email is required.");
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email.trim())) errors.push("Enter a valid email address.");
    
if (!profileData.phone.trim()) {
  errors.push("Contact number is required");
} else if (!phoneRegex.test(profileData.phone.trim())) {
  errors.push("Enter a valid number in format (123) 298-3434");
}
// 
      if (!profileData.city) errors.push("City is required.");
      if (!profileData.state) errors.push("State is required.");
      if (!profileData.zipCode) {
  errors.push("Zip Code is required.");
} else if (!zipCodeRegex.test(profileData.zipCode.trim())) {
  errors.push("Enter a valid ZIP code (e.g., 12345 or 12345-6789).");
}
    }
  
    if (tabIndex === 1 && (!profileData.services || profileData.services.length === 0)) {
      errors.push("At least one service must be selected.");
    }
  
    if (tabIndex === 2 && (!profileData.photoGallery || profileData.photoGallery.length < 4)) {
      errors.push("Upload at least 4 photos.");
    }

    // Testimonials are optional — no validation required
    if (tabIndex === 3) {
      // Skip validation — testimonials can be added later
    }
  
    if (tabIndex === 4) {
      const { instagram, facebook, tiktok } = profileData.socialMediaUrls || {};
      if (!instagram?.trim() && !facebook?.trim() && !tiktok?.trim()) {
        errors.push("Provide at least one social media profile.");
      }
      if (instagram?.trim() && !/^https?:\/\/(www\.)?instagram\.com\/.+/i.test(instagram))
        errors.push("Instagram link must be a valid instagram.com URL");
      if (facebook?.trim() && !/^https?:\/\/(www\.)?facebook\.com\/.+/i.test(facebook))
        errors.push("Facebook link must be a valid facebook.com URL");
      if (tiktok?.trim() && !/^https?:\/\/(www\.)?tiktok\.com\/@?.+/i.test(tiktok))
        errors.push("TikTok link must be a valid tiktok.com URL");
    }
    
    return errors;
  };
  