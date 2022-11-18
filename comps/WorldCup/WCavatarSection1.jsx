import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import WCavatarCard from "./WCavatarCard";
import { Swiper, SwiperSlide } from "swiper/react";


export default function WCavatarCards({ scrollToRef }) {
  let currentBreakPoint = useTheme()
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down('md'))
  return (
    <Box ref={scrollToRef} sx={{ my: 5,width:"100%"}}>
           <Typography
        variant="h5"
        sx={{ textAlign: "center", mb: 3 }}
        color="text.primary"
      >
      ۵ نفر اول جام جهانی ویولا
      </Typography>
    <Swiper
      ref={scrollToRef}
      // sx={{ my: 5, width: "100%" }}
      spaceBetween={10}
      slidesPerView={lessThanMd ? 2 : 5}
      onSlideChange={() => console.log("slide change")}
      onSwiper={(swiper) => console.log(swiper)}
      navigation={lessThanMd ? true : false}
    >
 


      <SwiperSlide>
      <WCavatarCard title="علی قدیمی">
          <img
            width="100px"
            src="/assets/worldcup/orange-avatars/avatar1.svg"
            alt=""
          />
        </WCavatarCard>
      </SwiperSlide>

      <SwiperSlide>
      <WCavatarCard title="زهیر دانش">
          <img
            width="100px"
            src="/assets/worldcup/orange-avatars/avatar2.svg"
            alt=""
          />
        </WCavatarCard>
      </SwiperSlide>

      <SwiperSlide>
      <WCavatarCard title="نرگس بخشی">
          <img
            width="100px"
            src="/assets/worldcup/orange-avatars/avatar3.svg"
            alt=""
          />
        </WCavatarCard>
      </SwiperSlide>

      <SwiperSlide>
      <WCavatarCard title="مهسا قربانی">
          <img
            width="100px"
            src="/assets/worldcup/orange-avatars/avatar4.svg"
            alt=""
          />
        </WCavatarCard>
      </SwiperSlide>

      <SwiperSlide>
      <WCavatarCard title="لیلا شورچه">
          <img
            width="100px"
            src="/assets/worldcup/orange-avatars/avatar5.svg"
            alt=""
          />
        </WCavatarCard>
      </SwiperSlide>
    </Swiper>
    </Box>
  );
}
