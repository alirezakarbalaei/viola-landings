import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./muiObjects/BasicCard";
import PopularProductsCard from "./muiObjects/PopularProsuctsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

function PopularProducts() {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

  const popularProducts = [
    {
      title: "اکانت فیگما",
      imgSrc: "/assets/header/figma.svg",
      basePrice: "450000",
      profit: "32",
    },
    {
      title: "اکانت ادوبی",
      imgSrc: '/assets/header/adobe.svg"',
      basePrice: "300000",
      profit: "10",
    },
    {
      title: "شارژ اکانت ترندیول",
      imgSrc: "/assets/header/trendyol.svg",
      basePrice: "100000",
      profit: "5",
    },
    {
      title: "شارژ اکانت اسپاتیفای",
      imgSrc: "/assets/header/spotify.svg",
      basePrice: "400000",
      profit: "24",
    },
    {
        title: "شارژ اکانت ترندیول",
        imgSrc: "/assets/header/trendyol.svg",
        basePrice: "100000",
        profit: "5",
      },
    {
        title: "شارژ اکانت اسپاتیفای",
        imgSrc: "/assets/header/spotify.svg",
        basePrice: "400000",
        profit: "24",
      },
  ];
  return (
    <Box sx={{ mt: 18, mb: 5, width: "100%" }}>
      <Typography
        variant="h5"
        sx={{ mb: 3, fontWeight: "500" }}
        color="text.primary"
      >
        محصولات پر مخاطب
      </Typography>
      <Swiper
        // sx={{ my: 5, width: "100%" }}
        spaceBetween={400}
        slidesPerView={lessThanMd ? 1 : 4}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
        navigation={lessThanMd ? true : false}
      >
        {popularProducts.map((popularProducts, index) => (
          <SwiperSlide  key={index} >
            <PopularProductsCard title={popularProducts.title}>
              <img width={lessThanSm ? '55px' : '114px'} src={popularProducts.imgSrc} alt="" />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default PopularProducts;
