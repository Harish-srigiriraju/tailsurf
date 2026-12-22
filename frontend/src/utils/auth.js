export const isAuthenticated = () => {
  const token = sessionStorage.getItem('jwt_token');
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      sessionStorage.clear();
      return false;
    }
    return true;
  } catch {
    return false;
  }
};
