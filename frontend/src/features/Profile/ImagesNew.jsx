import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const POLAROID_STYLES = [
  { rotate: "-3deg", caption: "good times 🐾" },
  { rotate: "2.5deg", caption: "best friends!" },
  { rotate: "-1.5deg", caption: "adventure time ✨" },
  { rotate: "3deg", caption: "living the dream" },
  { rotate: "-2deg", caption: "so much love 💕" },
  { rotate: "1.5deg", caption: "tail wags only" },
  { rotate: "-4deg", caption: "pawsitively cute" },
  { rotate: "2deg", caption: "snuggle mode 🐶" },
];

const PolaroidCard = ({ img, idx }) => {
  const style = POLAROID_STYLES[idx % POLAROID_STYLES.length];
  return (
    <div
      className="flex-shrink-0 bg-white p-1.5 pb-8 rounded shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
      style={{ width: 150, transform: `rotate(${style.rotate})`, transition: "transform 0.3s, box-shadow 0.3s" }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "rotate(0deg) scale(1.08)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = `rotate(${style.rotate})`; }}
    >
      <img src={img} alt={`Photo ${idx + 1}`} className="w-full h-36 object-cover rounded-sm" />
      <p className="absolute bottom-1.5 left-0 right-0 text-center text-[9px] text-gray-400 italic font-medium" style={{ fontFamily: "'Caveat', cursive" }}>
        {style.caption}
      </p>
    </div>
  );
};

const ImageGrid = () => {
  const [extImgs, setExtImgs] = useState([]);
  const scrollRef = useRef(null);
  const profileData = useSelector((state) => state.homeNew?.profileData?.photoGallery ?? []);

  useEffect(() => {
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
  }, [profileData]);

  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 180, behavior: "smooth" });
  };

  if (extImgs.length === 0) return null;

  return (
    <div className="bg-[url('./images/background-pet.png')] bg-cover px-5 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-[#3C2D4D] uppercase tracking-wider">Gallery</h2>
        <div className="flex gap-1.5">
          <button onClick={() => scroll(-1)} className="w-7 h-7 rounded-full bg-white shadow flex items-center justify-center text-[#3C2D4D] hover:bg-[#3C2D4D] hover:text-white transition-all">
            <FiChevronLeft className="text-xs" />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 rounded-full bg-white shadow flex items-center justify-center text-[#3C2D4D] hover:bg-[#3C2D4D] hover:text-white transition-all">
            <FiChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-3 scroll-smooth items-start pt-2"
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
