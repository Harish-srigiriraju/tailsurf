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
        <>
          <div
            onClick={handleEditClick}
            className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#655CBC]/30 aspect-square bg-[#f8f6ff] w-full h-full text-[#655CBC]/50 cursor-pointer hover:bg-[#655CBC]/10 hover:border-[#655CBC]/50 transition-all"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#655CBC]/40"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <span className="text-[11px] font-medium">Photo {number}</span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/gif, image/webp"
            multiple={false}
            onChange={handleFileChange}
            className="hidden"
          />
        </>
      )}
    </div>
  );
};

export default PhotoPlaceholder;
