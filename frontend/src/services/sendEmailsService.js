import axios from '../lib/axios'; 

export const sendEmail = async (id, messageData, captchaToken) => {
  try {
    const response = await axios.post(`/api/email/contact/${id}`, messageData, {
      headers: captchaToken ? { "X-Captcha-Token": captchaToken } : {},
    });
    return response.data;
  } catch (error) {
    console.error('Contact email failed:', error);
    throw error;
  }
};