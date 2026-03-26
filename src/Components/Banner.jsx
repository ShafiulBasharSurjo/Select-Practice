import React from "react";
import bannerbg from "../assets/bg-shadow.png";
import bannerlogo from "../assets/banner-main.png";

const Banner = () => {
  return (
    <div
      style={{ backgroundImage: `url(${bannerbg})` }}
      className="min-h-[40vh] bg-no-repeat bg-cover bg-center bg-black flex items-center justify-center relative container mx-auto rounded-3xl"
    >
      <h1>Banner</h1>
      <img src={bannerlogo} alt="" className="w-auto max-h-full p-4" />
    </div>
  );
};
export default Banner;
