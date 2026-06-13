// store/slice/homeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  storeSlug: "",
  profileData: null,
};

const homeSliceNew = createSlice({
  name: "home",
  initialState,
  reducers: {
    setHomeJsonValue: (state, action) => {
      state.storeSlug = action.payload;
    },
    setProfileData: (state, action) => {
      state.profileData = action.payload;
    },
    resetHomeState: () => initialState,
  },
});

export const { setHomeJsonValue, setProfileData, resetHomeState } = homeSliceNew.actions;
export default homeSliceNew.reducer;
