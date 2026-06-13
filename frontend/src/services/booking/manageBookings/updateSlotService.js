import axios from '../../../lib/axios'; // your configured axios instance

export const updateSlotBooking = async (slotId,slotDetails) => {
  try {
    const response = await axios.put(`/api/schedule/${slotId}`,slotDetails); // adjust URL as needed
    return response.data;
  } catch (error) {
    console.error('Slot update Failed:', error);
    throw error;
  }
};