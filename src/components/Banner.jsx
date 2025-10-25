import React from "react";
import bannerImg from "../assets/pexels-nextvoyage-3075352-depositphotos-bgremover.png";
import bannerImg2 from "../assets/feey-Ug5roZHlC78-unsplash-depositphotos-bgremover.png";
import bannerImg3 from "../assets/andrew-reshetov-f8tr3-MJzhc-unsplash-depositphotos-bgremover.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const Banner = () => {
  return (
    <>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        navigation
        pagination={{ clickable: true }}
        loop
        slidesPerView={1}
        speed={1000}
        fadeEffect={{ crossFade: true }}
      >
        <SwiperSlide>
          {" "}
          <div className=" bg-[#a9bc9c]">
            <div className="flex-col md:flex-row flex justify-between items-center text-center md:text-left max-w-[80%] mx-auto">
              <div className="flex-1 space-y-3">
                <h1 className="text-4xl mt-5 md:mt-0">
                  Uncomplicate <br /> indoor{" "}
                  <span className="italic">gardening</span>
                </h1>
                <p className="text-[#313232]">
                  Transform your home into a green sanctuary with beautiful,
                  healthy indoor plants. Explore our curated collection designed
                  to purify your air, uplift your mood, and bring peace to your
                  living space. Let every corner of your home breathe with
                  nature.
                </p>
                <button className="btn bg-[#224229] text-white border-0">
                  Shop Now
                </button>
              </div>

              <div>
                <img className="w-96" src={bannerImg} alt="" />
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <div className="bg-[#dbcaba]">
            <div className=" flex-col md:flex-row flex justify-between text-center md:text-left items-center max-w-[80%] mx-auto">
              <div className="flex-1 space-y-3">
                <h1 className="text-4xl mt-5 md:mt-0">
                  Give the<br /> gift of{" "}
                  <span className="italic">greenery</span>
                </h1>
                <p className="text-[#313232]">
                  Transform your home into a green sanctuary with beautiful,
                  healthy indoor plants. Explore our curated collection designed
                  to purify your air, uplift your mood, and bring peace to your
                  living space. Let every corner of your home breathe with
                  nature.
                </p>
                <button className="btn bg-[#224229] text-white border-0">
                  Shop Now
                </button>
              </div>

              <div>
                <img className="w-96" src={bannerImg2} alt="" />
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <div className="bg-[#938d75]">
            <div className=" flex-col md:flex-row flex justify-between items-center text-center md:text-left max-w-[80%] mx-auto">
              <div className="flex-1 space-y-3">
                <h1 className="text-4xl mt-5 md:mt-0">
                  Everyone loves a <br /> green{" "}
                  <span className="italic">gift</span>
                </h1>
                <p className="text-[#313232]">
                  Transform your home into a green sanctuary with beautiful,
                  healthy indoor plants. Explore our curated collection designed
                  to purify your air, uplift your mood, and bring peace to your
                  living space. Let every corner of your home breathe with
                  nature.
                </p>
                <button className="btn bg-[#224229] text-white border-0">
                  Shop Now
                </button>
              </div>

              <div>
                <img className="w-96" src={bannerImg3} alt="" />
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default Banner;
