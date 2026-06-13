// src/redux/slices/bookingFormSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
invoicePreviewVal :[],
invoiceID:null

};

export const invoiceSlice = createSlice({
  name: 'invoiceSlice',
  initialState,
  reducers: {
  setInvoicePreviewVal : (state,action) =>{
state.invoicePreviewVal = action.payload
  },
  setInvoiceID:(state,action) =>{
    state.invoiceID = action.payload
  }
}
});

export const {setInvoicePreviewVal ,setInvoiceID} = invoiceSlice.actions;
export default invoiceSlice.reducer;
