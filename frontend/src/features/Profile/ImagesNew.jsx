import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const BORDER_COLORS = [
  "#fff9c4",
  "#e1f5fe",
  "#fce4ec",
  "#e8f5e9",
  "#f3e5f5",
  "#fff3e0",
  "#e0f7fa",
  "#ffe0b2",
];

const PolaroidCard = ({ img, idx }) => {
  const borderColor = BORDER_COLORS[idx % BORDER_COLORS.length];

  return (
    <div
      className="flex-shrink-0 group"
      style={{ width: 140 }}
    >
      <div
        className="p-2 pb-5 shadow-md group-hover:shadow-xl group-hover:scale-[1.03] transition-all duration-200"
        style={{ background: borderColor }}
      >
        <img src={img} alt={`Photo ${idx + 1}`} className="w-full h-44 object-cover" />
      </div>
    </div>
  );
};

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
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 170, behavior: "smooth" });
  };

  if (extImgs.length === 0) return null;

  return (
    <div className="bg-[url('./images/background-pet.png')] bg-cover px-5 py-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xs font-bold text-gray-800 uppercase tracking-widest">Gallery</h2>
        <div className="flex gap-1.5">
          <button onClick={() => scroll(-1)} className="w-7 h-7 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-600 hover:bg-white transition-all">
            <FiChevronLeft className="text-xs" />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-600 hover:bg-white transition-all">
            <FiChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-3 scroll-smooth items-end px-1"
        style={{ scrollbarWidth: "none" }}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {extImgs.map((img, idx) => (
          <PolaroidCard key={idx} img={img} idx={idx} />
        ))}
      </div>
    </div>
  );
};

export const ImagesNew = () => <ImageGrid />;
