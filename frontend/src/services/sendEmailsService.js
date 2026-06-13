import axios from '../lib/axios'; 

export const sendEmail = async (id,messageData) => {
  try {
    const response = await axios.post(`/api/email/contact/${id}`, messageData); 
    return response.data;
  } catch (error) {
    console.error('Profile submission failed:', error);
    throw error;
  }
};