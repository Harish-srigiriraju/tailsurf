import axios from '../../lib/axios';

export const createClientBooking = async (id, bookingData, captchaToken) => {
  try {
    const serviceType = JSON.parse(sessionStorage.getItem("serviceType") || "{}");
    const params = new URLSearchParams();
    if (serviceType.serviceName) params.append("serviceType", serviceType.serviceName);
    if (serviceType.priceType) params.append("pricingType", serviceType.priceType === "30 Minutes" ? "THIRTY_MIN" : serviceType.priceType);
    const response = await axios.post(`client/book/${id}?${params.toString()}`, bookingData, {
      headers: captchaToken ? { "X-Captcha-Token": captchaToken } : {},
    });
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