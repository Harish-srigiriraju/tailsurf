export const sanitize = (str) => str.replace(/[<>"'/]/g, "");

export const phoneRegex = /^\(\d{3}\)\s?\d{3}-\d{4}$/;

export const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

export const isStrongPassword = (password) =>
  /^.{5,}$/.test(password);

export const hasEmptyFields = (formData) => {
    return Object.values(formData).some(value => !value?.trim());
  };
  