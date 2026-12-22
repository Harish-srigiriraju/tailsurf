import axios from '../lib/axios';

const profileCache = { data: null, id: null, ts: 0 };

export const getuserProfileDetails = async (id) => {
  if (!id) throw new Error("Invalid user ID");
  if (profileCache.id === id && Date.now() - profileCache.ts < 5000) return profileCache.data;
  try {
    const response = await axios.get(`/user/${id}`);
    profileCache.data = response.data;
    profileCache.id = id;
    profileCache.ts = Date.now();
    return response.data;
  } catch (error) {
    console.error("Profile fetch failed:", error?.response?.data || error.message);
    throw error;
  }
};

export const uploadUserPhotos = async (imgUrl) => {
  try {
    const response = await axios.post(`/api/images/upload`, imgUrl, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    console.error('Failed to upload Images:', error);
    throw error;
  }
};

const imageCache = new Map();

export const fetchImgs = async (id) => {
  if (!id) return null;
  if (id.startsWith('/') || id.startsWith('http') || id.startsWith('./')) return id;
  if (imageCache.has(id)) return imageCache.get(id);
  try {
    const response = await axios.get(`/api/images/${id}`);
    imageCache.set(id, response.data);
    return response.data;
  } catch (error) {
    console.error('Image fetch failed:', error);
    throw error;
  }
};
