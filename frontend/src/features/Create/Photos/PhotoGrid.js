import React, { useState, useEffect } from "react";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { fetchImgs } from "../../../services/userProfileService";
import { useDispatch, useSelector } from "react-redux";
import { setExtractedPhotos } from "../../../store/slice/profileSlice";

const PhotoGrid = ({ uploadedPhotos, onEditPhoto, isReview, maxPhotos = 4 }) => {
  const profileData = useSelector((state)=>state.form.photoGallery)
  const profileInfo = useSelector((state)=>state.profile.extractedPhotoes)
  const dispatch= useDispatch()

  useEffect(() => {
    const fetchAllImages = async () => {
      const urls = [];

      for (const key of profileData) {
        try {
          const response = await fetchImgs(key);
          if (response) {
            urls.push(response);
          }
        } catch (err) {
        }
      }

      if (urls.length > 0) {
        dispatch(setExtractedPhotos(urls));
      }
    };

    fetchAllImages();
  }, [dispatch, profileData]);

  const minSlots = Math.max(4, profileInfo.length);
  const slots = Array(minSlots)
    .fill(null)
    .map((_, index) => profileInfo[index] || null);

  const rows = [];
  for (let i = 0; i < slots.length; i += 2) {
    rows.push(slots.slice(i, i + 2));
  }

  return (
    <div className="flex relative flex-col items-center mt-3.5 w-full max-md:-mr-2.5 max-md:max-w-full">
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="w-full max-w-[809px] max-md:max-w-full mb-5">
          <div className="flex gap-5 max-md:flex-col">
            {row.map((photo, colIdx) => {
              const slotNum = rowIdx * 2 + colIdx + 1;
              return (
                <div key={slotNum} className={`${colIdx > 0 ? 'ml-5 ' : ''}w-6/12 max-md:ml-0 max-md:w-full`}>
                  <PhotoPlaceholder
                    number={slotNum}
                    isReview={isReview}
                    photo={photo}
                    onEdit={onEditPhoto}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PhotoGrid;
