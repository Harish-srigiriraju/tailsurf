import React, { useState, useEffect } from "react";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { fetchImgs } from "../../../services/userProfileService";
import { useDispatch, useSelector } from "react-redux";
import { setExtractedPhotos } from "../../../store/slice/profileSlice";

const PhotoGrid = ({ uploadedPhotos, onEditPhoto, isReview }) => {
  const profileData = useSelector((state)=>state.form.photoGallery)
  const profileInfo = useSelector((state)=>state.profile.extractedPhotoes)
  const dispatch= useDispatch()

  useEffect(() => {
    const fetchAllImages = async () => {
      const urls = [];

      for (const key of profileData) {
        try {
          const response = await fetchImgs(key); // API accepts only one key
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


  const photoSlots = Array(4)
    .fill(null)
    .map((_, index) => uploadedPhotos[index] || null);

  return (
    <div className="flex relative flex-col items-center mt-3.5 w-full max-md:-mr-2.5 max-md:max-w-full">
      <div className="w-full max-w-[809px] max-md:max-w-full mb-5">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-6/12 max-md:ml-0 max-md:w-full">
            <PhotoPlaceholder
              number={1}
              isReview={isReview}
              photo={profileInfo[0]}
              onEdit={onEditPhoto}
            />
          </div>
          <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
            <PhotoPlaceholder
              number={2}
              isReview={isReview}

              photo={profileInfo[1]}
              onEdit={onEditPhoto}
            />
          </div>
        </div>
      </div>

      <div className="w-full max-w-[809px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-6/12 max-md:ml-0 max-md:w-full">
            <PhotoPlaceholder
              number={3}
              isReview={isReview}

              photo={profileInfo[2]}
              onEdit={onEditPhoto}
            />
          </div>
          <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
            <PhotoPlaceholder
              number={4}
              isReview={isReview}

              photo={profileInfo[3]}
              onEdit={onEditPhoto}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoGrid;
