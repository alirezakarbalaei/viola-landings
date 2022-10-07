import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Paper } from "@mui/material";
import BasicCard from "./muiObjects/BasicCard";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

// import required modules
import { EffectCoverflow, Navigation } from "swiper";

export default function UserExperience() {
  return (
    <>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        initialSlide={2}
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        // pagination={true}
        navigation={true}
        modules={[EffectCoverflow, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
        <SwiperSlide>
          <BasicCard />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
