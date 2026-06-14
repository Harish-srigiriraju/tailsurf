import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const POLAROID_STYLES = [
  { rotate: "-6deg", y: 12, tape: "left", color: "#fff9c4", stickers: ["✨", "🐾"], stickerPos: [{ top: -8, right: -6 }, { bottom: 14, left: 4 }] },
  { rotate: "4deg", y: -8, tape: "right", color: "#e1f5fe", stickers: ["⭐", "💛"], stickerPos: [{ top: -10, left: -4 }, { bottom: 16, right: 6 }] },
  { rotate: "-2deg", y: 20, tape: "center", color: "#fce4ec", stickers: ["🌸", "💕"], stickerPos: [{ top: -6, right: -8 }, { bottom: 12, left: -4 }] },
  { rotate: "7deg", y: -15, tape: "left", color: "#e8f5e9", stickers: ["🍀", "🐶"], stickerPos: [{ top: -10, left: 2 }, { bottom: 10, right: -6 }] },
  { rotate: "-5deg", y: 5, tape: "right", color: "#f3e5f5", stickers: ["💜", "✨"], stickerPos: [{ top: -8, right: 2 }, { bottom: 14, left: -6 }] },
  { rotate: "3deg", y: -20, tape: "center", color: "#fff3e0", stickers: ["🧡", "🐕"], stickerPos: [{ top: -6, left: -8 }, { bottom: 16, right: 2 }] },
  { rotate: "-8deg", y: 15, tape: "left", color: "#e0f7fa", stickers: ["💎", "🌟"], stickerPos: [{ top: -10, right: -4 }, { bottom: 12, left: 6 }] },
  { rotate: "5deg", y: -5, tape: "right", color: "#fce4ec", stickers: ["🦋", "💗"], stickerPos: [{ top: -8, left: -6 }, { bottom: 14, right: -4 }] },
];

const DOODLES = [
  { emoji: "⭐", top: "8%", left: "5%", size: 18, rotate: "15deg", opacity: 0.5 },
  { emoji: "✨", top: "15%", right: "8%", size: 14, rotate: "-20deg", opacity: 0.4 },
  { emoji: "🐾", bottom: "20%", left: "10%", size: 20, rotate: "30deg", opacity: 0.35 },
  { emoji: "💕", top: "60%", right: "5%", size: 16, rotate: "-10deg", opacity: 0.4 },
  { emoji: "🌟", bottom: "10%", right: "15%", size: 12, rotate: "25deg", opacity: 0.45 },
  { emoji: "🐶", top: "40%", left: "3%", size: 15, rotate: "-15deg", opacity: 0.3 },
  { emoji: "💫", top: "5%", left: "40%", size: 13, rotate: "10deg", opacity: 0.35 },
  { emoji: "🦴", bottom: "15%", left: "45%", size: 14, rotate: "-25deg", opacity: 0.3 },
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

      {style.stickers.map((sticker, i) => (
        <span
          key={i}
          className="absolute z-20 select-none"
          style={{
            ...style.stickerPos[i],
            fontSize: i === 0 ? 20 : 16,
            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.15))",
            transform: `rotate(${i === 0 ? '15deg' : '-10deg'})`,
          }}
        >
          {sticker}
        </span>
      ))}

      <div
        className="bg-white p-2 pb-4 rounded-sm shadow-lg group-hover:shadow-2xl transition-shadow relative overflow-visible"
        style={{ background: style.color }}
      >
        <img
          src={img}
          alt={`Photo ${idx + 1}`}
          className="w-full object-cover rounded-[1px]"
          style={{ height: isEven ? 180 : 160 }}
        />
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
    <div className="bg-[url('./images/background-pet.png')] bg-cover px-3 sm:px-6 py-10 sm:py-[68px] relative overflow-hidden">
      {DOODLES.map((d, i) => (
        <span
          key={i}
          className="absolute select-none pointer-events-none animate-pulse"
          style={{
            top: d.top, left: d.left, right: d.right, bottom: d.bottom,
            fontSize: d.size, opacity: d.opacity,
            transform: `rotate(${d.rotate})`,
            animationDuration: `${2 + i * 0.5}s`,
          }}
        >
          {d.emoji}
        </span>
      ))}

      <div className="flex items-center justify-between mb-6 relative z-[5]">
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
        className="flex gap-4 overflow-x-auto pb-6 scroll-smooth items-center pt-4 px-2 relative z-[5]"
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
