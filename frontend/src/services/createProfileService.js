import axios from '../lib/axios'; 

export const submitUserProfile = async (id,profileData) => {
  try {
    const response = await axios.put(`/api/users/${id}`, profileData); 
    return response.data;
  } catch (error) {
    console.error('Profile submission failed:', error);
    throw error;
  }
};