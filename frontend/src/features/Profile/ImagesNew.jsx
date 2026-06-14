import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const POLAROID_STYLES = [
  { rotate: "-2deg", y: 6 },
  { rotate: "1.5deg", y: -4 },
  { rotate: "-1deg", y: 8 },
  { rotate: "2.5deg", y: -6 },
  { rotate: "-1.5deg", y: 3 },
  { rotate: "1deg", y: -8 },
  { rotate: "-2.5deg", y: 5 },
  { rotate: "2deg", y: -3 },
];

const PolaroidCard = ({ img, idx }) => {
  const style = POLAROID_STYLES[idx % POLAROID_STYLES.length];

  return (
    <div
      className="flex-shrink-0 group"
      style={{
        width: 140,
        transform: `rotate(${style.rotate}) translateY(${style.y}px)`,
        transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "rotate(0deg) translateY(-4px) scale(1.05)";
        e.currentTarget.style.zIndex = "10";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `rotate(${style.rotate}) translateY(${style.y}px)`;
        e.currentTarget.style.zIndex = "1";
      }}
    >
      <div className="bg-white p-1.5 pb-6 shadow-md group-hover:shadow-xl transition-shadow">
        <img src={img} alt={`Photo ${idx + 1}`} className="w-full h-40 object-cover" />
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
    <div className="bg-white px-5 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold text-[#3B5AE6] uppercase tracking-widest">Gallery</h2>
        <div className="flex gap-1.5">
          <button onClick={() => scroll(-1)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-[#3B5AE6] hover:text-white transition-all">
            <FiChevronLeft className="text-xs" />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-[#3B5AE6] hover:text-white transition-all">
            <FiChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scroll-smooth items-center pt-3 px-1"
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
