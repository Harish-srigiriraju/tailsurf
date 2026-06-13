import axios from '../../lib/axios'; 

export const getAvailableSlots = async (id) => {
  try {
    const response = await axios.get(`/client/slots/${id}`); 
    return response.data;
  } catch (error) {
    console.error('Fetching slots failed:', error);
    throw error;
  }
};

export const generateYearSlots = async (userID) => {
  try {
    const response = await axios.post(`/api/schedule/generate/${userID}`); 
    return response.data;
  } catch (error) {
    console.error('creating slots failed:', error);
    throw error;
  }
};

