// src/redux/slices/bookingFormSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  date: "",
  time: "",
  name: "",
  email: "",
  invoice: null,
  contactNumber: "",
  petName: "",
  petType: "",
  address: "",
  serviceLocation: "",
  specialInstruction: "",
  slotTime: [],
  selectedDate: null,
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
};

export const bookingSlice = createSlice({
  name: 'bookingSlice',
  initialState,
  reducers: {
    updateBookingField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
    setBookingForm: (state, action) => {
      return { ...state, ...action.payload };
    },
    setSlotTime:(state,action)=>{
      state.slotTime= action.payload
    },
    setSelectedDate:(state,action) =>{
      state.selectedDate= action.payload
    },
    setTimeZone:(state,action) =>{
      state.timezone = action.payload
    },
    resetBookingForm: () => initialState,
  },
});

export const { updateBookingField, setBookingForm, resetBookingForm,setSlotTime,setSelectedDate,setTimeZone} = bookingSlice.actions;
export default bookingSlice.reducer;
