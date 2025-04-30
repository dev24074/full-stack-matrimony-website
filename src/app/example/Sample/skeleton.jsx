import React from "react";

const Skeleton = ({ width = "100%", height = "20px" }) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        animation: "pulse 1.5s infinite",
      }}
      className="animate-pulse bg-gray-300 dark:bg-gray-700"
    ></div>
  );
};

export default Skeleton;
