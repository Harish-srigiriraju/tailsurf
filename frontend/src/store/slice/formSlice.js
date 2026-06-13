// src/redux/store.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profilePic: "",
  previewUrl: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  state: "",
  zipCode: "",
  bio: "",
  services: [],
  photoGallery: [],
  testimonials: [
    { customerName: "", testimonial: "" },
    { customerName: "", testimonial: "" },
    { customerName: "", testimonial: "" }
  ],

  socialMediaUrls: {
    instagram: "",
    facebook: "",
    tiktok: ""
  }
};

export const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updateForm: (state, action) => {
      const payload = { ...action.payload };
      // Prevent null from overwriting initialized objects
      if (payload.socialMediaUrls === null || payload.socialMediaUrls === undefined) {
        payload.socialMediaUrls = state.socialMediaUrls || { instagram: "", facebook: "", tiktok: "" };
      }
      if (payload.testimonials === null || payload.testimonials === undefined) {
        payload.testimonials = state.testimonials;
      }
      return { ...state, ...payload };
    },
    setProfilePic: (state, action) => {
      state.profilePic = action.payload;
    },
    resetForm: () => initialState,
    addService: (state, action) => {
      state.services = action.payload;
    },
    deleteService: (state, action) => {
      state.services = state.services.filter(
        (_, index) => index !== action.payload
      );
    },
    addPhotos: (state, action) => {
      const { index, url } = action.payload;
      const updated = [...state.photoGallery];
      updated[index] = url;
      state.photoGallery = updated.slice(0, 4); // Only 4 max
    },
    setTestimonial: (state, action) => {
      const { index, key, value } = action.payload;

 
      while (state.testimonials.length <= index) {
        state.testimonials.push({ customerName: "", testimonial: "" });
      }

      state.testimonials[index][key] = value;
    },
    setSocialMediaValues: (state, action) => {
      const { key, value } = action.payload;
      if (!state.socialMediaUrls) {
        state.socialMediaUrls = { instagram: "", facebook: "", tiktok: "" };
      }
      state.socialMediaUrls[key] = value;
    },

    clearPhotos: (state) => {
      state.uploadedPhotos = [];
    }
  }
});

export const {
  updateForm,
  setProfilePic,
  resetForm,
  addService,
  deleteService,
  addPhotos,
  clearPhotos,
  setTestimonial,
  setSocialMediaValues
} = formSlice.actions;
export default formSlice.reducer;
