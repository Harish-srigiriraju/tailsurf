import React from "react";
import PropTypes from "prop-types";

const NavigationFooter = ({ uploadedCount }) => {
  return (
    <footer className="flex flex-wrap gap-5 justify-between self-stretch px-8 py-6 mt-2 max-md:px-5 max-md:max-w-full">
      <div>
        <p className="text-lg text-gray-400">
          {uploadedCount}/4 photos uploaded
        </p>
        <button
          className="flex flex-col justify-center p-1.5 mt-6 max-w-full text-[14px] whitespace-nowrap text-gray-600 w-[123px]"
          aria-label="Go to previous step"
        >
          <span className="px-5 py-3 bg-white rounded border border-gray-200">
            Previous
          </span>
        </button>
      </div>
      <img
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/de1dfa1261f62753327d8f37d9b70e6d05d14e42?placeholderIfAbsent=true&apiKey=271f1ba35a2c47b6bedd1209ecaf1ab2"
        className="object-contain shrink-0 self-end mt-10 aspect-[1.57] w-[85px]"
        alt="Progress indicator"
      />
    </footer>
  );
};
NavigationFooter.propTypes = {
  uploadedCount: PropTypes.number.isRequired,
};

export default NavigationFooter;
