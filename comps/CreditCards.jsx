import React, {useContext} from "react";
import {Box, Grid, Typography, useTheme, useMediaQuery } from "@mui/material";
import PopularProductsCard from "./violaObjects/PopularProductsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductsContext from '../context/ProductsContext';
import Image from 'next/image'

function CreditCards({productsData}) {
  const {products} = useContext(ProductsContext);
  const populars = products.filteredProducts.credits;
  // console.log(products.filterProducts.credits)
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
         کارت های اعتباری 
      </Typography>
      <Swiper
      spaceBetween={lessThanMd? lessThanSm ? 300 : 200 : 410}
        loop={true}
        slidesPerView={lessThanMd? lessThanSm ? 1 : 2 : 4}
        navigation={lessThanMd ? true : false}
      >
        {populars.map((popular,i) => (
          <SwiperSlide key={i} style={{padding:'20px auto',display:'flex', justifyContent: lessThanSm? 'center' : null }} >
            <PopularProductsCard  title={popular.title} id={popular.id} category={popular.ProductType} slug={popular.slug} uaed={popular.UAED}  price={popular.price} >
              <Image width={lessThanMd ? '75px' : '114px'} height='100%' src={popular.logo} alt={popular.alt_title} />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default CreditCards;
