import axios from '../../lib/axios';

export const createClientBooking = async (id,bookingData) => {
  try {
    const response = await axios.post(`client/book/${id}`,bookingData);
    return response.data;
  } catch (error) {
    console.error('booking slots failed:', error);
    throw error;
  }
};

export const cancelClientBooking = async (slotId, email) => {
  try {
    const response = await axios.post(`client/cancel/${slotId}?email=${encodeURIComponent(email)}`);
    return response.data;
  } catch (error) {
    console.error('cancel booking failed:', error);
    throw error;
  }
};