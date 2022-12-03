import React, { useRef, useState, useEffect } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Paper } from "@mui/material";
import CommentCard from "./muiObjects/CommentCard";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
// import required modules
import { EffectCoverflow, Navigation } from "swiper";

export default function UserExperience() {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  // store swiper instance
  const [swiper, setSwiper] = useState(null);

  const slideTo = (index) => swiper.slideTo(index);
  console.log("swiper test: ", swiper);

  const usersDetail = [
    {
      userName: 'علی رضایی"',
      userPic: "/assets/dummyPics/11.jpg",
      userComment:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
      jobField: "مدیریت مجموعه ایکس",
    },
    {
      userName: "هُرمز شاهی",
      userPic: "/assets/dummyPics/22.jpg",
      userComment:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
      jobField: "مدیریت مجموعه ایکس",
    },
    {
      userName: "هومن علی‌زمانی",
      userPic: "/assets/dummyPics/33.jpg",
      userComment:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز",
      jobField: "مدیریت مجموعه ایکس",
    },
    {
      userName: "فرهاد خدادادی",
      userPic: "/assets/dummyPics/44.jpg",
      userComment:
        "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط",
      jobField: "مدیریت مجموعه ایکس",
    },
    {
      userName: "فریبرز خمسه",
      userPic: "/assets/dummyPics/55.jpg",
      userComment:
        "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.",
      jobField: "مدیریت مجموعه ایکس",
    },
  ];

  return (
    <>
      <Typography
        variant="h5"
        textAlign="center"
        sx={{ mt: 10, color: "#7A00D9", fontWeight: "700" }}
        color="text.primary"
      >
        دیگران درباره ویولا چه می‌گویند؟
      </Typography>
      <Swiper
      spaceBetween={40}
        style={{ width: "100%", padding: "100px 0" }}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={lessThanMd ? 1 : 3}
        initialSlide={1}
        // loop={true}
        autoplay={{
          delay: 500,
          disableOnInteraction: false,
        }}
        // pagination={true}
        navigation={true}
        modules={[EffectCoverflow, Navigation]}
        onSlideChange={(e) => {
          console.log(e.activeIndex);
        }}
        className="userExperience"
      >
        {usersDetail.map((userDetail, index) => (
          <SwiperSlide
            key={index}
            style={{
              boxShadow: "2px 2px 20px rgba(0, 0, 0, 0.1)",
              background:'#FFFFFF',
              borderRadius: "15px",
              filter: " blur(2px)",
            }}
          >
            <CommentCard
              userName={userDetail.userName}
              userPic={userDetail.userPic}
              userComment={userDetail.userComment}
              jobField={userDetail.jobField}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
