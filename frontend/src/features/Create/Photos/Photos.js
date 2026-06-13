"use client";
import React, { useEffect, useState } from "react";
import ProgressHeader from "./ProgressHeader";
import UploadArea from "./UploadArea";
import PhotoGrid from "./PhotoGrid";
import NavigationFooter from "./NavigationFooter";
import { useSelector, useDispatch } from "react-redux";
import { addPhotos, clearPhotos } from "../../../store/slice/formSlice";

const PhotoUploadForm = () => {
  const dispatch = useDispatch();
  const uploadedPhotos = useSelector((state) => state.form.photoGallery);
  const profileData = useSelector((state) => state.profile);
  const valueTag = profileData?.updateNewData;

  const handleFileUpload = (index, files) => {
  };
  const handleEditPhoto = (index, newFile) => {
    const newPhoto = {
      file: newFile,
      preview: URL.createObjectURL(newFile),
    };

    const updatedPhotos = [...uploadedPhotos];
    updatedPhotos[index] = newPhoto;

    dispatch(addPhotos(updatedPhotos));
  };


  return (
    <section className="px-6 sm:px-8 py-8 bg-white rounded-2xl border-2 border-gray-200 shadow-sm">
      <div>
        <ProgressHeader />

        <UploadArea
          uploadedCount={uploadedPhotos.length}
          onFileUpload={handleFileUpload}
        />

        <div className="mt-6">
          <PhotoGrid
            uploadedPhotos={uploadedPhotos}
            onEditPhoto={handleEditPhoto}
          />
        </div>

        <p className="text-[12px] text-gray-400 mt-4">
          {uploadedPhotos.length}/4 photos uploaded
        </p>
      </div>
    </section>
  );
};

export default PhotoUploadForm;
