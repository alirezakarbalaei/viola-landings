import React from "react";
import BasicCard from "../violaObjects/BasicCard";
import PopularProductsCard from "../violaObjects/PopularProductsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@mui/material/styles";
import {useMediaQuery, Box, Typography,} from "@mui/material";
import "swiper/css";


function OtherProducts({otherProducts}) {

  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

console.log('this is single other products:', otherProducts)

  
  return (
    <Box sx={{ mt: 9, mb: 5, width: "100%" }}>
      <Typography
        variant="h1"
        sx={{ mb: 3}}
        color="text.primary"
      >
         خدمات دیگر ویولا 
      </Typography>
      <Swiper
      spaceBetween={lessThanMd? lessThanSm ? 300 : 200 : 410}
        style={{width:'100%'}}
        loop={true}
        slidesPerView={lessThanMd? lessThanSm ? 1 : 2 : 3}
        navigation={lessThanMd ? true : false}
        className="mySwiper"
      >
        {otherProducts.map((product,i) => (
          <SwiperSlide key={i} style={{padding:'20px auto',display:'flex', justifyContent: lessThanSm? 'center' : null }} >
            <PopularProductsCard  title={product.name} id={product.id} category={product.ProductType} slug={product.slug} price={product.price} simpleCard={true} >
              <img width={lessThanMd ? '75px' : '114px'} src={product.image} alt={product.alt_title} />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default OtherProducts;
