import axios from '../../../lib/axios'; // your configured axios instance

export const getScheduledSlots = async (id) => {
  try {
    const response = await axios.get(`/api/schedule/user/${id}`); // adjust URL as needed
    return response.data;
  } catch (error) {
    console.error('Fetching slots failed:', error);
    throw error;
  }
};


export const fetchSlotsDetails = async (userID,date) => {
  try {
    const response = await axios.get(`/api/schedule/user/${userID}/by-date?date=${date}T00:00:00`); // adjust URL as needed
    return response.data;
  } catch (error) {
    console.error('Fetching slots failed:', error);
    throw error;
  }
};

export const generateYearSlots = async (userID) => {
  try {    
    const response = await axios.post(`/api/schedule/generate/${userID}`); // adjust URL as needed
    return response.data;
  } catch (error) {
    console.error('Failed to generate Year Slots:', error);
    throw error;
  }
};



