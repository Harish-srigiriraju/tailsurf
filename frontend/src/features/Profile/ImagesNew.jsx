import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const PolaroidCard = React.memo(({ img, idx }) => (
  <div className="flex-shrink-0 group" style={{ width: 160 }}>
    <div className="bg-white p-1.5 pb-4 shadow-md group-hover:shadow-xl group-hover:scale-[1.03] transition-all duration-200 rounded-sm">
      <img src={img} alt={`Photo ${idx + 1}`} className="w-full h-[220px] object-cover" />
    </div>
  </div>
));

const ImageGrid = () => {
  const [extImgs, setExtImgs] = useState([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollRef = useRef(null);
  const profileData = useSelector((state) => state.homeNew?.profileData?.photoGallery);
  const resolvedUrls = useSelector((state) => state.homeNew?.profileData?.photoGalleryUrls);
  const photoKeys = JSON.stringify(profileData ?? []);

  useEffect(() => {
    if (resolvedUrls && resolvedUrls.length > 0) {
      setExtImgs(resolvedUrls);
      return;
    }
    const keys = JSON.parse(photoKeys);
    if (!keys.length) return;
    const fetchAllImages = async () => {
      const urls = await Promise.all(
        keys.map((key) => fetchImgs(key).catch(() => null))
      );
      setExtImgs(urls.filter(Boolean));
    };
    fetchAllImages();
  }, [photoKeys, resolvedUrls]);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 5);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", checkScroll);
    return () => el?.removeEventListener("scroll", checkScroll);
  }, [extImgs]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = dir * Math.min(170, el.clientWidth * 0.8);
    const newPos = el.scrollLeft + scrollAmount;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: Math.max(0, Math.min(newPos, maxScroll)), behavior: "smooth" });
  };

  if (extImgs.length === 0) return null;

  return (
    <div className="px-5 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: '#2a4a2a' }}>Gallery</h2>
        <div className="flex gap-1.5">
          <button
            onClick={() => scroll(-1)}
            disabled={!canScrollLeft}
            className={`w-7 h-7 rounded-full shadow flex items-center justify-center transition-all ${
              canScrollLeft ? "bg-white/90 text-gray-600 hover:bg-white" : "bg-white/40 text-gray-300 cursor-default"
            }`}
          >
            <FiChevronLeft className="text-xs" />
          </button>
          <button
            onClick={() => scroll(1)}
            disabled={!canScrollRight}
            className={`w-7 h-7 rounded-full shadow flex items-center justify-center transition-all ${
              canScrollRight ? "bg-white/90 text-gray-600 hover:bg-white" : "bg-white/40 text-gray-300 cursor-default"
            }`}
          >
            <FiChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-3 scroll-smooth items-end gallery-scroll"
        style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory" }}
        onScroll={checkScroll}
      >
        <style>{`.gallery-scroll::-webkit-scrollbar { display: none; }`}</style>
        {extImgs.map((img, idx) => (
          <div key={idx} style={{ scrollSnapAlign: "start" }}>
            <PolaroidCard img={img} idx={idx} />
          </div>
        ))}
      </div>
    </div>
  );
};

export const ImagesNew = () => <ImageGrid />;
