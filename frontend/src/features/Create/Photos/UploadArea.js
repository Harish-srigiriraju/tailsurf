import React, { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { BsDot } from "react-icons/bs";
import { uploadUserPhotos } from "../../../services/userProfileService";
import { addPhotos } from "../../../store/slice/formSlice";
import { toastr } from "../../../utils/toastr";

const UploadArea = ({ uploadedCount, maxPhotos = 4 }) => {
  const fileInputRef = useRef(null);
  const uploadedFiles = useRef(new Set());
  const dispatch = useDispatch();
  const [uploading, setUploading] = useState(false);

  const isEdit = useSelector((state) => state.profile.isEdit);
  const uploadedPhotos = useSelector((state) => state.form.photoGallery);

  const handleClick = () => { if (!uploading) fileInputRef.current.click(); };

  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const [uploadProgress, setUploadProgress] = useState("");

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    if (files.length > 4) {
      toastr.error(`You selected ${files.length} photos — only the first 4 will be uploaded`);
    }
    const remaining = maxPhotos - uploadedPhotos.length;
    const batch = files.slice(0, Math.min(4, remaining));
    setUploading(true);
    for (let i = 0; i < batch.length; i++) {
      setUploadProgress(`${i + 1} of ${batch.length}`);
      await handleFileUpload(batch[i]);
    }
    setUploadProgress("");
    setUploading(false);
    e.target.value = null;
  };

  const handleFileUpload = async (file) => {
    if (uploading) return;
    if (uploadedPhotos.length >= maxPhotos) {
      toastr.error(maxPhotos <= 4 ? "Upgrade to Pro to upload up to 20 photos" : "You can upload up to 20 photos");
      return;
    }

    const fileKey = `${file.name}_${file.size}`;
    if (uploadedFiles.current.has(fileKey)) {
      toastr.error("This photo has already been uploaded");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toastr.error("Image must be under 10MB. Please upload a smaller file.");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toastr.error("Only JPEG, PNG, GIF, and WebP images are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await uploadUserPhotos(formData);
      const uploadedUrl = response?.imageUrl;

      if (uploadedUrl) {
        dispatch(addPhotos({ index: uploadedPhotos.length, url: uploadedUrl }));
        uploadedFiles.current.add(fileKey);
      }
    } catch (err) {
      const msg = err?.response?.data;
      const errorText = typeof msg === "string" ? msg : msg?.error || "Couldn't upload your photo. Please try again.";
      toastr.error(errorText);
    }
  };

  return (
    <div
      className="relative px-5 text-[13px] max-md:mr-1 max-md:max-w-full border-2 border-dashed border-[#655CBC]/30 rounded-xl bg-[#f8f6ff]"
    >
      <div
        className="flex relative flex-col justify-center items-center px-20 py-8 min-h-[188px] max-md:px-5 max-md:max-w-full cursor-pointer"
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex relative flex-col items-center max-w-full w-[393px]">
          {uploading ? (
            <div className="w-10 h-10 border-[3px] border-[#655CBC] border-t-transparent rounded-full animate-spin" />
          ) : (
            <Upload
              className="object-contain size-16 aspect-square w-[100px] text-[#655CBC]"
              aria-label="Upload icon"
            />
          )}
          <p className="mt-5 leading-6 text-center text-[#655CBC]/70">
            {uploading ? `Uploading${uploadProgress ? ` ${uploadProgress}` : ""}...` : <>Click to upload or drag and drop<br />PNG, JPG, GIF or WebP · Up to 4 at a time</>}
          </p>
          <div className="flex gap-6 self-stretch mt-3">
            <p className="grow text-gray-600">
              {uploadedPhotos.length} photo{uploadedPhotos.length !== 1 ? "s" : ""} uploaded
            </p>
            <p className="flex items-center w-max grow shrink text-red-400">
              <BsDot className="text-xl" /> Min 4 photos required
            </p>
          </div>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/gif, image/webp"
        multiple={true}
        className="hidden"
        aria-label="Upload photos"
      />
    </div>
  );
};

export default UploadArea;
