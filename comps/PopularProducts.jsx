import React, {useContext} from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./violaObjects/BasicCard";
import PopularProductsCard from "./violaObjects/PopularProductsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import ProductsContext from '../context/ProductsContext';

function PopularProducts() {
  const {products} = useContext(ProductsContext);
  const populars = products.products;
  console.log('this is popular products: ', populars)
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

  const popularProducts = [
    {
      title: "اکانت فیگما",
      imgSrc: "/assets/header/figma.svg",
      basePrice: "450000",
      profit: "32",
      productType:'figma',
      path:`/products/account-recharge/`

    },
    {
      title: "شارژ اکانت ترندیول",
      imgSrc: "/assets/header/trendyol.svg",
      basePrice: "100000",
      profit: "5",
      productType:'trendyol',
      path:`/products/account-recharge/`
    },
    {
      title: "شارژ اکانت اسپاتیفای",
      imgSrc: "/assets/header/spotify.svg",
      basePrice: "400000",
      profit: "24",
      productType:'spotify',
      path:`/products/account-recharge/`
    },
    {
        title: "شارژ اکانت ترندیول",
        imgSrc: "/assets/header/trendyol.svg",
        basePrice: "100000",
        profit: "5",
        productType:'giftcard',
        path:`/products/account-recharge/`
      },
    {
        title: "شارژ اکانت اسپاتیفای",
        imgSrc: "/assets/header/spotify.svg",
        basePrice: "400000",
        profit: "24",
        productType:'other',
        path:`/products/account-recharge/`
      },
  ];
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
        {populars.map((popular) => (
          <SwiperSlide key={popular.id} style={{padding:'20px auto',display:'flex', justifyContent: lessThanSm? 'center' : null }} >
            <PopularProductsCard title={popular.title} slug={popular.slug} price={popular.price} productType={popular.productType}>
              <img width={lessThanMd ? '75px' : '114px'} src={popular.logo} alt={popular.alt_title} />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default PopularProducts;
