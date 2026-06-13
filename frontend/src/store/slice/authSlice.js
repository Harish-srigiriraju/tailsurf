import { createSlice } from "@reduxjs/toolkit";
import { isEmpty } from "../../utils";

const initialState = {
  isAuthenticated: false,

  isNewUser: false,
  btnType: 1,
  aut: {},
  errors: {},
  redirect: false,
  access_token: "",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setError: (state, action) => {
      state.errors = action.payload;
    },
    setRedirect: (state, action) => {
      state.redirect = action.payload;
    },
    setUser: (state, action) => {
      state.userInfo = action.payload;
      state.isAuthenticated = !isEmpty(action.payload);
    },
    setBtnType: (state, action) => {
      state.btnType = action.payload;
    },

    setIsNewUser: (state, action) => {
      state.isNewUser = action.payload;
    },
  },
});

export const { setError, setRedirect, setUser, setIsNewUser, setBtnType } =
  authSlice.actions;

export default authSlice.reducer;
