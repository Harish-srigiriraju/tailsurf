import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const POLAROID_STYLES = [
  { rotate: "-3deg", y: 8, color: "#fff9c4" },
  { rotate: "2deg", y: -5, color: "#e1f5fe" },
  { rotate: "-1.5deg", y: 12, color: "#fce4ec" },
  { rotate: "3deg", y: -8, color: "#e8f5e9" },
  { rotate: "-2deg", y: 4, color: "#f3e5f5" },
  { rotate: "1.5deg", y: -10, color: "#fff3e0" },
  { rotate: "-3.5deg", y: 10, color: "#e0f7fa" },
  { rotate: "2.5deg", y: -3, color: "#fce4ec" },
];

const PolaroidCard = ({ img, idx }) => {
  const style = POLAROID_STYLES[idx % POLAROID_STYLES.length];

  return (
    <div
      className="flex-shrink-0 relative group"
      style={{
        width: 155,
        transform: `rotate(${style.rotate}) translateY(${style.y}px)`,
        transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "rotate(0deg) translateY(-5px) scale(1.05)";
        e.currentTarget.style.zIndex = "10";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `rotate(${style.rotate}) translateY(${style.y}px)`;
        e.currentTarget.style.zIndex = "1";
      }}
    >
      <div
        className="p-1.5 pb-3 rounded-sm shadow-md group-hover:shadow-xl transition-shadow"
        style={{ background: style.color }}
      >
        <img
          src={img}
          alt={`Photo ${idx + 1}`}
          className="w-full h-40 object-cover rounded-[1px]"
        />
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
    const profileData = JSON.parse(photoKeys);
    if (!profileData.length) return;
    const fetchAllImages = async () => {
      const urls = [];
      for (const key of profileData) {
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
    <div className="bg-[url('./images/background-pet.png')] bg-cover px-3 sm:px-6 py-10 sm:py-[68px]">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xs font-bold text-[#3C2D4D] uppercase tracking-widest">Gallery</h2>
        <div className="flex gap-1.5">
          <button onClick={() => scroll(-1)} className="w-7 h-7 rounded-full bg-white/80 shadow flex items-center justify-center text-[#3C2D4D] hover:bg-[#3C2D4D] hover:text-white transition-all">
            <FiChevronLeft className="text-xs" />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 rounded-full bg-white/80 shadow flex items-center justify-center text-[#3C2D4D] hover:bg-[#3C2D4D] hover:text-white transition-all">
            <FiChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scroll-smooth items-center pt-3 px-2"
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
