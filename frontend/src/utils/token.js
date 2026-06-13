import { useEffect } from 'react';

const useAuthentication = () => {
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      // Token doesn't exist, redirect user to login page
      window.location.href = '/login';
    } else {
      const tokenData = decodeToken(token);
      const expirationTime = new Date(tokenData.exp * 1000);
      const currentTime = new Date();

      if (currentTime > expirationTime) {
        // Token has expired, remove it and redirect user to login page
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
  }, []);

  return null;
};

const decodeToken = (token) => {
  const [, payloadBase64] = token.split(".");
  const payload = JSON.parse(atob(payloadBase64));
  return payload;
};

export default useAuthentication;
