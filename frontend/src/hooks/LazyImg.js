import React from "react";

export const LazyImage = ({ src, alt, className = "", ...props }) => {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`object-cover ${className}`}
      {...props}
    />
  );
};
