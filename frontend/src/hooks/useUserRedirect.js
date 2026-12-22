// src/hooks/useUserRedirect.js
import { useEffect, useState } from 'react';
import { isAuthenticated } from '../utils/auth';

const useUserRedirect = () => {
  const [redirectPath, setRedirectPath] = useState(null);

  useEffect(() => {
    const isUserLoggedIn = isAuthenticated();
    const isNewUser = sessionStorage.getItem('isNewUser');

    if (isUserLoggedIn && isNewUser === 'true') {
      setRedirectPath('/profile/create');
    } else if (isUserLoggedIn && isNewUser !== 'true') {
      setRedirectPath('/dashboard');
    } else {
      setRedirectPath('/register');
    }
  }, []);

  return redirectPath;
};

export default useUserRedirect;
