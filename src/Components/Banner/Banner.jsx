import React from "react";
import BgImg from "../../assets/bg-shadow.png";
import BannerImg from "../../assets/banner-main.png";

const Banner = () => {
  return (
    <div
      style={{ backgroundImage: `url(${BgImg})` }}
      className="bg-cover bg-[#131313] rounded-2xl bg-center py-20 my-4 flex flex-col items-center justify-center"
    >
      <img src={BannerImg} alt="" />

      <div className="flex flex-col text-center space-y-5 mt-4 items-center">
        <h2 className="text-white text-4xl font-bold">
          Assemble Your Ultimate Dream 11 Cricket Team
        </h2>

        <p className="text-[#FFFFFF70] text-2xl font-medium">
          Beyond Boundaries Beyond Limits
        </p>


        <div className="p-1 border border-yellow-400 rounded-lg inline-flex">
          <button className="btn btn-warning rounded-md">
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
