import axios from '../../../lib/axios'; // your configured axios instance

export const issueInvoice = async (invoiceId) => {
  try {
    const response = await axios.post(`/api/invoices/issue/${invoiceId}`); // adjust URL as needed
    return response.data;
  } catch (error) {
    console.error('Failed to issue  invoice:', error);
    throw error;
  }
};

