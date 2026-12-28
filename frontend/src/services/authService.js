import axios from "../lib/axios";

export const authService = {
  login: async ({email, password}) => {
    const res = await axios.post("/auth/login", { email, password });
    const token = res.data.jwtToken;
    if (token) sessionStorage.setItem("jwt_token", token);
    return res.data;
  },
  signup: async ({ firstName, lastName, email, password, couponCode, username, captchaToken }) => {
    const res = await axios.post("/auth/signup", {
      firstName,
      lastName,
      userName: username,
      email,
      password,
      couponCode,
    }, {
      headers: captchaToken ? { "X-Captcha-Token": captchaToken } : {},
    });
    return res.data;
  },
  googleAuth: async (token_id) => {
    const res = await axios.post('/auth/google/login', { id_token: token_id });
    const token = res.data.jwtToken || res.data.token;
    if (token) sessionStorage.setItem("jwt_token", token);
    return res.data;
  },
};
