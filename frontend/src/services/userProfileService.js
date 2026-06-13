import axios from '../lib/axios'; 

export const getuserProfileDetails = async (id) => {
  if (!id) throw new Error("Invalid user ID");

  try {
    const response = await axios.get(`/user/${id}`);
    return response.data;
  } catch (error) {
    console.error("Profile fetch failed:", error?.response?.data || error.message);
    throw error;
  }
};


export const uploadUserPhotos = async (imgUrl) => {
  try {
    const response = await axios.post(`/api/images/upload`,imgUrl,{
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }); // adjust URL as needed
    return response.data;
  } catch (error) {
    console.error('Failed to upload Images:', error);
    throw error;
  }
};


export const fetchImgs = async (id) => {
  try {
    const response = await axios.get(`/api/images/${id}`);
    return response.data;
  } catch (error) {
    console.error('Profile submission failed:', error);
    throw error;
  }
};




