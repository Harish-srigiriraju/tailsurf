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
      const path = window.location.pathname;
      const isAuthPage = path === "/register" || path.startsWith("/register/") || path === "/forgot-password" || path.startsWith("/reset-password");
      const isPublicPage = path.startsWith("/booking") || path.startsWith("/profile/") || isAuthPage;
      if (!isPublicPage) {
        sessionStorage.clear();
        window.location.href = "/register";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
