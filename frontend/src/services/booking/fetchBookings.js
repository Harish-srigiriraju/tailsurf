import axios from '../../lib/axios'; 

export const fetchBookings = async (id) => {
  try {
    const response = await axios.get(`client/book/${id}`); 
    return response.data;
  } catch (error) {
    console.error('Failed to fetch bookings:', error);
    throw error;
  }
};
