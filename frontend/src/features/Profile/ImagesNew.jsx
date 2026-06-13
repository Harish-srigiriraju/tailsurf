import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fetchImgs } from "../../services/userProfileService";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const ImageGrid = () => {
  const [extImgs, setExtImgs] = useState([]);
  const profileData = useSelector(
    (state) => state.homeNew?.profileData?.photoGallery ?? []
  );

  useEffect(() => {
    const fetchAllImages = async () => {
      const urls = [];

      for (const key of profileData) {
        try {
          const response = await fetchImgs(key); // API accepts only one key
          if (response) {
            urls.push(response);
          }
        } catch (err) {
          console.log("Failed to fetch image URL for:", key, err);
        }
      }
      setExtImgs(urls);
    };

    fetchAllImages();
  }, [profileData]);

  // Desktop layout (min-width: md)
  const DesktopGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl md:mx-10 lg:mx-auto relative">
      {/* Column 1: Tall Image */}
      <div className="bg-white p-3 rounded-xl flex items-center justify-center">
        <img
          src={extImgs[0]}
          alt="Main"
          className="rounded-xl w-full h-[500px] object-cover"
        />
      </div>

      {/* Column 2: Two stacked images */}
      <div className="relative hidden md:block h-[500px]">
        <div className="absolute -top-14 left-0 right-0 bg-white p-3 rounded-xl">
          <img
            src={extImgs[1]}
            alt="Top"
            className="rounded-xl w-full object-cover h-[280px]"
          />
        </div>
        <div className="absolute -bottom-20 left-0 right-0 bg-white p-3 rounded-xl">
          <img
            src={extImgs[2]}
            alt="Bottom"
            className="rounded-xl w-full object-cover h-[280px]"
          />
        </div>
      </div>

      {/* Column 3: Normal Image */}
      <div className="bg-white p-3 rounded-xl flex items-center justify-center">
        <img
          src={extImgs[3]}
          alt="Side"
          className="rounded-xl w-full h-[500px] object-cover"
        />
      </div>
    </div>
  );

  // Mobile layout (below md)
  const MobileCarousel = () => (
    <div className="block md:hidden max-w-md mx-auto px-4">
      <Carousel
        showThumbs={false}
        showStatus={false}
        infiniteLoop
        autoPlay
        
        interval={3000}
        swipeable
        emulateTouch
      >
        {extImgs.map((img, idx) => (
          <div key={idx} className="bg-white p-3 rounded-xl flex items-center justify-center">
            <img src={img} alt={`Slide ${idx}`} className="h-72 object-cover" />
          </div>
        ))}
      </Carousel>
    </div>
  );

  return (
    <div className="bg-[url('./images/background-pet.png')] bg-cover py-16 md:py-40">
      {extImgs.length >= 4 ? (
        <>
          <div className="hidden md:block">
            <DesktopGrid />
          </div>
          <div className="md:hidden">
            <MobileCarousel />
          </div>
        </>
      ) : (
        <p className="text-center text-gray-600">Loading images...</p>
      )}
    </div>
  );
};

export const ImagesNew = () => {
  return <ImageGrid />;
};
