import axios from "../lib/axios";

export const analyticsService = {
  getAnalytics: async (userId) => {
    const res = await axios.get(`/api/analytics/${userId}`);
    return res.data;
  },

  trackProfileView: async (userId) => {
    try {
      await axios.post(`/api/analytics/track-view/${userId}`);
    } catch (err) {
      // Silent fail — don't break the profile page if tracking fails
    }
  },
};
