import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const POLAROID_STYLES = [
  { rotate: "-6deg", y: 12, caption: "good times 🐾", tape: "left", color: "#fff9c4" },
  { rotate: "4deg", y: -8, caption: "best friends!", tape: "right", color: "#e1f5fe" },
  { rotate: "-2deg", y: 20, caption: "adventure time ✨", tape: "center", color: "#fce4ec" },
  { rotate: "7deg", y: -15, caption: "living the dream", tape: "left", color: "#e8f5e9" },
  { rotate: "-5deg", y: 5, caption: "so much love 💕", tape: "right", color: "#f3e5f5" },
  { rotate: "3deg", y: -20, caption: "tail wags only 🐕", tape: "center", color: "#fff3e0" },
  { rotate: "-8deg", y: 15, caption: "pawsitively cute", tape: "left", color: "#e0f7fa" },
  { rotate: "5deg", y: -5, caption: "snuggle mode 🐶", tape: "right", color: "#fce4ec" },
];

const TapeStrip = ({ position }) => {
  const styles = {
    left: { top: -6, left: 10, rotate: "-15deg", width: 40 },
    right: { top: -6, right: 10, rotate: "12deg", width: 38 },
    center: { top: -8, left: "50%", marginLeft: -22, rotate: "-3deg", width: 44 },
  };
  const s = styles[position];
  return (
    <div
      className="absolute z-10"
      style={{
        top: s.top, left: s.left, right: s.right, marginLeft: s.marginLeft,
        width: s.width, height: 14,
        background: "rgba(255,255,220,0.7)",
        transform: `rotate(${s.rotate})`,
        borderRadius: 1,
        boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
      }}
    />
  );
};

const PolaroidCard = ({ img, idx }) => {
  const style = POLAROID_STYLES[idx % POLAROID_STYLES.length];
  const isEven = idx % 2 === 0;

  return (
    <div
      className="flex-shrink-0 relative group"
      style={{
        width: isEven ? 160 : 145,
        transform: `rotate(${style.rotate}) translateY(${style.y}px)`,
        transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "rotate(0deg) translateY(-10px) scale(1.1)";
        e.currentTarget.style.zIndex = "10";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `rotate(${style.rotate}) translateY(${style.y}px)`;
        e.currentTarget.style.zIndex = "1";
      }}
    >
      <TapeStrip position={style.tape} />
      <div
        className="bg-white p-2 pb-12 rounded-sm shadow-lg group-hover:shadow-2xl transition-shadow"
        style={{ background: style.color }}
      >
        <img
          src={img}
          alt={`Photo ${idx + 1}`}
          className="w-full object-cover rounded-[1px]"
          style={{ height: isEven ? 180 : 160 }}
        />
        <p
          className="absolute bottom-3 left-0 right-0 text-center text-gray-500 italic"
          style={{ fontSize: 13, fontFamily: "'Caveat', 'Segoe Script', cursive" }}
        >
          {style.caption}
        </p>
      </div>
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
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 200, behavior: "smooth" });
  };

  if (extImgs.length === 0) return null;

  return (
    <div className="bg-[url('./images/background-pet.png')] bg-cover px-5 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-bold text-[#3C2D4D] uppercase tracking-wider">Gallery</h2>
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
        className="flex gap-4 overflow-x-auto pb-6 scroll-smooth items-center pt-4 px-2"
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
