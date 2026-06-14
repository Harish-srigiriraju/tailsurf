import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const ImageGrid = () => {
  const [extImgs, setExtImgs] = useState([]);
  const scrollRef = useRef(null);
  const profileData = useSelector((state) => state.homeNew?.profileData?.photoGallery);
  const photoKeys = JSON.stringify(profileData ?? []);

  useEffect(() => {
    const keys = JSON.parse(photoKeys);
    if (!keys.length) return;
    const fetchAllImages = async () => {
      const urls = [];
      for (const key of keys) {
        try {
          const response = await fetchImgs(key);
          if (response) urls.push(response);
        } catch (err) {}
      }
      setExtImgs(urls);
    };
    fetchAllImages();
  }, [photoKeys]);

  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 180, behavior: "smooth" });
  };

  if (extImgs.length === 0) return null;

  return (
    <div className="bg-white px-5 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold text-[#8859A5] uppercase tracking-widest">Gallery</h2>
        <div className="flex gap-1.5">
          <button onClick={() => scroll(-1)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-[#8859A5] hover:text-white transition-all">
            <FiChevronLeft className="text-xs" />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-[#8859A5] hover:text-white transition-all">
            <FiChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto pb-2 scroll-smooth"
        style={{ scrollbarWidth: "none" }}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {extImgs.map((img, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 rounded-lg overflow-hidden hover:opacity-90 transition-all"
            style={{ width: 130 }}
          >
            <img src={img} alt={`Photo ${idx + 1}`} className="w-full h-40 object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const ImagesNew = () => <ImageGrid />;
