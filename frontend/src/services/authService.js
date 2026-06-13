import axios from "../lib/axios";

export const authService = {
  login: async ({email, password}) => {
    const res = await axios.post("/auth/login", { email, password });
    const token = res.data.jwtToken
    ;
    if (token) sessionStorage.setItem("jwt_token", token);
    return res.data;
  },
  signup: async ({ firstName, lastName, email, password, couponCode }) => {
    const res = await axios.post("/auth/signup", {
      firstName,
      lastName,
      email,
      password,
      couponCode,
    });
    const { token } = res.data;
    if (token) sessionStorage.setItem("jwt_token", token);
    return res.data;
  },
    googleAuth: async (token_id) => {
    const res = await axios.post(`/auth/google/login?id_token=${token_id}`);
      const token = res.data.token
    ;
    if (token) sessionStorage.setItem("jwt_token", token);
    return res.data;
  },
 };
 

