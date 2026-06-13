import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slice/authSlice";
import formSlice  from "./slice/formSlice";
import profileSlice from "./slice/profileSlice";
import homeSliceNew from "./slice/homeSliceNew";
import bookingSlice from "./slice/bookingSlice";
import invoiceSlice from "./slice/invoiceSlice";

export default configureStore({
    reducer: {
        auth: authSlice,
 
        homeNew:homeSliceNew,
        form: formSlice,
        profile:profileSlice,
        bookingForm: bookingSlice,
        inVoice: invoiceSlice,
    }
});