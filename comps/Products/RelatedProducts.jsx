import React, {useContext, useState} from 'react';
import {Grid, Box, Typography, useMediaQuery} from "@mui/material";
import PopularProductsCard from '../violaObjects/PopularProductsCard';
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@mui/material/styles";
import ProductsContext from "../../context/ProductsContext";

const dummyProducts = [
  {
    title:'1',
    productType:'gift-cards',
    imgSrc:'/assets/products/spotify.svg',
  },
  {
    title:'2',
    productType:'gift-cards',
    imgSrc:'/assets/products/spotify.svg',
  },
  {
    title:'3',
    productType:'gift-cards',
    imgSrc:'/assets/products/spotify.svg',
  },
  {
    title:'4',
    productType:'gift-cards',
    imgSrc:'/assets/products/spotify.svg',
  },
]

function RelatedProducts({populars}) {


  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

 
  return (
    <Box sx={{ mt: 9, mb: 5, width: "100%" }}>
      <Typography
        variant="h1"
        sx={{ mb: 3}}
        color="text.primary"
      >
        محصولات پر مخاطب
      </Typography>
      <Swiper
      spaceBetween={lessThanMd? lessThanSm ? 300 : 200 : 410}
        style={{width:'100%'}}
        loop={true}
        slidesPerView={lessThanMd? lessThanSm ? 1 : 2 : 4}
        navigation={lessThanMd ? true : false}
        className="mySwiper"
      >
        {populars.map((popular,i) => (
          <SwiperSlide key={i} style={{padding:'20px auto',display:'flex', justifyContent: lessThanSm? 'center' : null }} >
            <PopularProductsCard  title={popular.title} id={popular.id} category={popular.ProductType} slug={popular.slug} price={popular.price} >
              <img width={lessThanMd ? '75px' : '114px'} src={popular.logo} alt={popular.alt_title} />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default RelatedProducts;
