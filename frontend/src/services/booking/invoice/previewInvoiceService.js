import axios from '../../../lib/axios'; // your configured axios instance

export const creatPreviewInvoice = async (slotID,userID) => {
  try {
    const response = await axios.post(`/api/invoices/preview?slotIds=${slotID}&userId=${userID}`); // adjust URL as needed
    return response.data;
  } catch (error) {
    console.error('Failed to create Preview invoice:', error);
    throw error;
  }
};

