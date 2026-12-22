import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("jwt_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isPublicPage = window.location.pathname.startsWith("/booking") || window.location.pathname.startsWith("/profile/");
      if (!isPublicPage) {
        sessionStorage.clear();
        window.location.href = "/register";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
