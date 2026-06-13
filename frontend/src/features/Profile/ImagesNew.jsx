import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const ImageGrid = () => {
  const [extImgs, setExtImgs] = useState([]);
  const scrollRef = useRef(null);
  const photoGallery = useSelector(
    (state) => state.homeNew?.profileData?.photoGallery
  );

  const photoKeys = JSON.stringify(photoGallery ?? []);

  useEffect(() => {
    const keys = JSON.parse(photoKeys);
    if (!keys.length) return;

    const fetchAllImages = async () => {
      const urls = [];
      for (const key of keys) {
        try {
          const response = await fetchImgs(key);
          if (response) urls.push(response);
        } catch (err) {
        }
      }
      setExtImgs(urls);
    };

    fetchAllImages();
  }, [photoKeys]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  if (extImgs.length < 4) return null;

  return (
    <div className="bg-[url('./images/background-pet.png')] bg-cover py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#655CBC]">Gallery</h2>
          {extImgs.length > 4 && (
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={scrollLeft}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#655CBC] hover:bg-[#655CBC] hover:text-white transition-all duration-200"
              >
                <FiChevronLeft className="text-lg" />
              </button>
              <button
                onClick={scrollRight}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#655CBC] hover:bg-[#655CBC] hover:text-white transition-all duration-200"
              >
                <FiChevronRight className="text-lg" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={scrollRef}
          className="hidden md:flex gap-4 overflow-x-auto pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`div::-webkit-scrollbar { display: none; }`}</style>
          {extImgs.map((img, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 bg-white p-2 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-200"
              style={{ width: idx === 0 || idx === 3 ? 320 : 260 }}
            >
              <img
                src={img}
                alt={`Gallery ${idx + 1}`}
                className="rounded-lg w-full object-cover"
                style={{ height: idx === 0 || idx === 3 ? 350 : 280 }}
              />
            </div>
          ))}
        </div>

        <div className="md:hidden flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
          {extImgs.map((img, idx) => (
            <div key={idx} className="flex-shrink-0 snap-center bg-white p-2 rounded-xl shadow-sm" style={{ width: 260 }}>
              <img src={img} alt={`Gallery ${idx + 1}`} className="rounded-lg w-full h-56 object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ImagesNew = () => {
  return <ImageGrid />;
};
