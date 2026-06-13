import axios from '../../../lib/axios'; // your configured axios instance

export const scheduleSlots = async (userID,slotDetails) => {
  try {
    const response = await axios.post(`/api/schedule/${userID}`,slotDetails); 
    return response.data;
  } catch (error) {
    console.error('Error scheduling slots:', error);
    throw error;
  }

};


export const deleteSlot = async (slotID) => {
  try {
    const response = await axios.delete(`/api/schedule/${slotID}`); 
    return response.data;
  } catch (error) {
    console.error('Error deleting Slot:', error);
    throw error;
  }
};