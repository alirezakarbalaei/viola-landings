import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Paper } from "@mui/material";
import CommentCard from "./muiObjects/CommentCard";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";


// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
// import required modules
import { EffectCoverflow, Navigation } from "swiper";

export default function UserExperience() {
  return (
    <>
    <Typography variant="h5" textAlign='center' sx={{mb:10}} color="text.primary" >کاربران ویولا چه می گویند؟</Typography>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        // spaceBetween={200}
        slidesPerView={3}
        initialSlide={2}
        coverflowEffect={{
          rotate: 0, // Slide rotate in degrees
          stretch: 40, // Stretch space between slides (in px)
          depth: 300, // Depth offset in px (slides translate in Z axis)
          modifier: 1, // Effect multipler
          slideShadows: true // Enables
        }}
        // pagination={true}
        navigation={true}
        modules={[EffectCoverflow, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <CommentCard avatar="/assets/users/1.jpg" comment="با سلام دوستان تیم ویولا در خرید شخصی خودم ظرف کمتر از ده دقیقه بدون وقفه خرید را انجام داد. اعتماد به مشتری و رضایت مشتری و احترام به مشتری اصول ویولا است . " />
        </SwiperSlide>
        <SwiperSlide>
          <CommentCard avatar="/assets/users/2.jpg" comment="با سلام دوستان تیم ویولا در خرید شخصی خودم ظرف کمتر از ده دقیقه بدون وقفه خرید را انجام داد. اعتماد به مشتری و رضایت مشتری و احترام به مشتری اصول ویولا است . " />
        </SwiperSlide>
        <SwiperSlide>
          <CommentCard avatar="/assets/users/3.jpg" comment="با سلام دوستان تیم ویولا در خرید شخصی خودم ظرف کمتر از ده دقیقه بدون وقفه خرید را انجام داد. اعتماد به مشتری و رضایت مشتری و احترام به مشتری اصول ویولا است . " />
        </SwiperSlide>
        <SwiperSlide>
          <CommentCard avatar="/assets/users/3.jpg" comment="با سلام دوستان تیم ویولا در خرید شخصی خودم ظرف کمتر از ده دقیقه بدون وقفه خرید را انجام داد. اعتماد به مشتری و رضایت مشتری و احترام به مشتری اصول ویولا است . " />
        </SwiperSlide>
        <SwiperSlide>
          <CommentCard avatar="/assets/users/3.jpg" comment="با سلام دوستان تیم ویولا در خرید شخصی خودم ظرف کمتر از ده دقیقه بدون وقفه خرید را انجام داد. اعتماد به مشتری و رضایت مشتری و احترام به مشتری اصول ویولا است . " />
        </SwiperSlide>


      </Swiper>
    </>
  );
}
