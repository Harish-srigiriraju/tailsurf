import React, { useRef } from "react";
import { MdEdit } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { uploadUserPhotos } from "../../../services/userProfileService";
import { addPhotos } from "../../../store/slice/formSlice";

const PhotoPlaceholder = ({ number, photo,isReview=false }) => {
  const fileInputRef = useRef();
  const dispatch = useDispatch();
  const uploadedPhotos = useSelector((state) => state.form.photoGallery);

  const handleEditClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await uploadUserPhotos(formData);
        const uploadedUrl = response?.imageUrl;

        if (uploadedUrl) {
          dispatch(addPhotos({ index: number - 1, url: uploadedUrl }));
        }
      } catch (error) {
        console.error("Error uploading new image:", error);
      }
    }
  };

  return (
    <div className="flex flex-col justify-center items-center w-full text-[13px] aspect-square text-gray-400 relative">
      {photo ? (
        <div className="relative w-full h-full rounded-lg border border-gray-200 overflow-hidden group">
          <img
            src={photo}
            alt={`Uploaded ${number}`}
            className="object-cover w-full h-full"
          />
          <button
            className={`${isReview ? 'hidden' : ''} absolute top-2 right-2 bg-white p-1.5 rounded-lg shadow-sm opacity-70 hover:opacity-100 transition`}
            onClick={handleEditClick}
            type="button"
          >
            <MdEdit className="text-gray-600 text-sm" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple={false}
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      ) : (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-[#655CBC]/30 aspect-square bg-[#f8f6ff] w-full h-full text-[#655CBC]/40 text-[12px]">
          Photo {number}
        </div>
      )}
    </div>
  );
};

export default PhotoPlaceholder;
