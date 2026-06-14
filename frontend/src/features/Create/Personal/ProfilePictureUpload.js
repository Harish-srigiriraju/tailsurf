"use client";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProfilePic } from "../../../store/slice/formSlice";
import { fetchImgs, uploadUserPhotos } from "../../../services/userProfileService";
import { FaUserCircle } from "react-icons/fa";
import { toastr } from "../../../utils/toastr";

export default function ProfilePictureUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form);

  useEffect(() => {
    const fetchExtImages = async () => {
      if (formData?.profilePic) {
        try {
          const extImgUrl = await fetchImgs(formData?.profilePic);
          setSelectedFile(extImgUrl);
        } catch (err) {
          console.error("Error fetching image:", err);
        }
      }
    };
    fetchExtImages();
  }, [formData?.profilePic]);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);
    setSelectedFile(localUrl);
    sessionStorage.setItem("profilePicUrl", localUrl);

    await handleFileUpload(file);
    event.target.value = null;
  };

  const handleFileUpload = async (file) => {
    const form = new FormData();
    form.append("file", file);

    try {
      const response = await uploadUserPhotos(form);
      dispatch(setProfilePic(response?.imageUrl));
      const displayUrl = await fetchImgs(response?.imageUrl);
      if (displayUrl) {
        setSelectedFile(displayUrl);
        sessionStorage.setItem("profilePicUrl", displayUrl);
      }
    } catch (err) {
      console.error("Upload error:", err);
      toastr.error("Failed to upload profile picture. Please try again.");
    }
  };

  return (
    <div className="flex gap-2.5 justify-center items-center">
      <div style={{ margin: "10px 0" }}>
        {selectedFile ? (
          <img
            src={selectedFile}
            alt="Profile"
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              borderRadius: "50%",
              border: "2px solid #ccc",
            }}
          />
        ) : (
          <FaUserCircle size={100} className="text-gray-400" />
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        id="fileInput"
      />
      <label htmlFor="fileInput">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/a0041a99a55ac5c429ecf8ddbb7c8391a13cf6fb?placeholderIfAbsent=true"
          className="h-[43px] w-[41px] cursor-pointer"
          alt="Add Icon"
        />
      </label>

      <span className="text-lg text-gray-400">Profile Picture</span>
      <span className="text-base text-red-400">*</span>
    </div>
  );
}
