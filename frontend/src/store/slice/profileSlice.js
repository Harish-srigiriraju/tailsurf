// features/profile/store/profileSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isEdit:false,
  isFreshEdit:true,
  extractedPhotoes:[],
  updateNewData:[],
  profilePhoto: "",
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  phone: "",
  city: "",
  state: "",
  zipCode: "",
  bio: "",
  serviceCatalog: [
    {
      serviceName: "",
      price: 0,
      priceType: ""
    }
  ],
  photoGallery: [],
  testimonials: [
    {
      customerName: "",
      testimonial: ""
    }
  ],
  socialMediaUrls: {
    instagram: "",
    facebook: "",
    tiktok: ""
  },
  availability: {
    Monday: "",
    Tuesday: "",
    Saturday: "",
    Sunday: ""
  },
  roles: ["USER"]
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateProfileField: (state, action) => {
      const { key, value } = action.payload;
      state[key] = value;
    },
    setIsEdit:(state,action) =>{
      state.isEdit = action.payload
    },
    setUpdateNewData:(state,action) =>{
      state.updateNewData=action.payload
    },
    setIsFreshEdit:(state,action) =>{
      state.isFreshEdit=action.payload??state.isEdit

    },
    setExtractedPhotos:(state,action)=>{
      state.extractedPhotoes = action.payload.slice(0, 4);
    },
    resetProfile: () => initialState,
  },
});

export const { updateProfileField, resetProfile,setIsEdit,setUpdateNewData,setIsFreshEdit,setExtractedPhotos } = profileSlice.actions;
export default profileSlice.reducer;
