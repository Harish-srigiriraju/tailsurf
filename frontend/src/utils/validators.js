export const sanitize = (str) => str.replace(/[<>"'/]/g, "");

export const phoneRegex = /^\(\d{3}\)\s?\d{3}-\d{4}$/;

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

export const isStrongPassword = (password) =>
  password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password);

export const hasEmptyFields = (formData) => {
    return Object.values(formData).some(value => !value?.trim());
  };
  