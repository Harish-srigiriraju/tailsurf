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

  const plan = sessionStorage.getItem("plan") || "";
  const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding";
  const maxPhotos = isPro ? 99 : 4;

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
    <section className="px-6 sm:px-8 py-8 bg-white rounded-2xl border border-gray-100">
      <div>
        <ProgressHeader />

        <UploadArea
          uploadedCount={uploadedPhotos.length}
          onFileUpload={handleFileUpload}
          maxPhotos={maxPhotos}
        />

        <div className="mt-6">
          <PhotoGrid
            uploadedPhotos={uploadedPhotos}
            onEditPhoto={handleEditPhoto}
            maxPhotos={maxPhotos}
          />
        </div>

        <p className="text-[12px] text-gray-400 mt-4">
          {uploadedPhotos.length} photo{uploadedPhotos.length !== 1 ? "s" : ""} uploaded
          {!isPro && <span className="ml-2 text-[#655CBC]">Upgrade to Pro for unlimited photos</span>}
        </p>
      </div>
    </section>
  );
};

export default PhotoUploadForm;
