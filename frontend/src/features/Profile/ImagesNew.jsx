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
          const response = await fetchImgs(key);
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

  const DesktopGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-4xl md:mx-10 lg:mx-auto relative">
      <div className="bg-white p-2 rounded-lg flex items-center justify-center">
        <img
          src={extImgs[0]}
          alt="Main"
          className="rounded-lg w-full h-[340px] object-cover"
        />
      </div>

      <div className="relative hidden md:block h-[340px]">
        <div className="absolute -top-10 left-0 right-0 bg-white p-2 rounded-lg">
          <img
            src={extImgs[1]}
            alt="Top"
            className="rounded-lg w-full object-cover h-[190px]"
          />
        </div>
        <div className="absolute -bottom-14 left-0 right-0 bg-white p-2 rounded-lg">
          <img
            src={extImgs[2]}
            alt="Bottom"
            className="rounded-lg w-full object-cover h-[190px]"
          />
        </div>
      </div>

      <div className="bg-white p-2 rounded-lg flex items-center justify-center">
        <img
          src={extImgs[3]}
          alt="Side"
          className="rounded-lg w-full h-[340px] object-cover"
        />
      </div>
    </div>
  );

  const MobileCarousel = () => (
    <div className="block md:hidden max-w-sm mx-auto px-4">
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
          <div key={idx} className="bg-white p-2 rounded-lg flex items-center justify-center">
            <img src={img} alt={`Slide ${idx}`} className="h-56 object-cover" />
          </div>
        ))}
      </Carousel>
    </div>
  );

  return (
    <div className="bg-[url('./images/background-pet.png')] bg-cover py-10 md:py-24">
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
