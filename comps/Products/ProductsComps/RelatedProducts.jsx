import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import PopularProductsCard from '../../violaObjects/PopularProductsCard';
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import dummyProducts from '../dummyProducts.json'
function RelatedProducts({...dummyProducts}) {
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
         grabCursor={true}
      spaceBetween={lessThanMd? lessThanSm ? 300 : 200 : 420}
        style={{width:'100%'}}
        slidesPerView={lessThanMd? lessThanSm ? 1 : 2 : 4}
        navigation={lessThanMd ? true : false}
        className="mySwiper"
      >
        {dummyProducts.map((dummyProduct, index) => (
          <SwiperSlide key={index} style={{padding:'20px auto',display:'flex', justifyContent: lessThanSm? 'center' : null }} >
            <PopularProductsCard title={dummyProduct.title} productType={dummyProduct.productType}>
              <img width={lessThanMd ? '75px' : '114px'} src={dummyProduct.imgSrc} alt={dummyProduct.title} />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default RelatedProducts;
