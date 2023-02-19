import { useState,useEffect,useContext } from "react";
import {
  Typography,
  styled,
  Box,
  Grid,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation,Pagination } from 'swiper'
import "swiper/css/navigation";
import 'swiper/css/pagination';
import "swiper/css";
import Image from "next/image";
import GiftCardsOrder from '../../context/GiftCardsOrder'


const Flags = ({ prices, handlePrices, productDetails }) => {
  const { giftCardsOrder, setGiftCardsOrder} = useContext(GiftCardsOrder)
  const [selected, setSelected] = useState(0);
  const [flag, setFlag] = useState(prices[0].countryCode); // this is country code
  const [countryName, setCountryName] = useState(null) //this is country name
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

  const handleFlags = (i) => {
    setSelected(i);
  };
  useEffect(() => {
setGiftCardsOrder({...giftCardsOrder,countryName:countryName,amount:null})
  },[flag,countryName])

  return (
    <Grid item xs={12} sm={12} md={6} lg={6} py={2} sx={{display:'flex',flexDirection:'column',gap:'15px',justifyContent:"center"}} >
    <Box sx={{display:'flex',flexDirection:'row',alignItems:'center',gap:'7px'}} >
      <Box sx={{width:'48px'}} >
        <Image
        height='100%'
        width='100%'
         layout='responsive'
         src={productDetails.productLogo}
         />
      </Box>
      <Typography variant="h1" sx={{color:'#8f00ff'}} >{productDetails.title}</Typography>
      </Box>
      <Typography variant="h1" mb={3}>
        لوکیشن را انتخاب کنید
      </Typography>
      <Swiper
        spaceBetween={1}
        // i should write this condition because swiper loop true had bug on single index arrays and rendered multiple items
        loop={prices.length > 3 ? true : false}
        slidesPerView={lessThanMd ? 2 : 4}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        style={{paddingBottom:'45px'}}
       >
        <ToggleButtonGroup value={flag} exclusive>
          {prices.map((price, i) => (
            <SwiperSlide
              value={flag}
              className="giftCardSelection"
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "10px",
                color: "black",
                borderRadius: "15px",
                transition: ".8s",
                filter: selected === i ? "grayscale(0)" : "grayscale(1)",
                opacity: selected === i ? "1" : ".3",
                cursor: "pointer",
                padding: "10px",

              }}
              onClick={(e) => handleFlags(i)}
              key={i}
            >
              <ToggleButton
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  background: "#fefefe",
                  width: "fit-content",
                  borderRadius: "8px",
                  boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
                  border: "none",
                  transition: ".5s",
                  filter: selected === i ? "grayscale(0)" : "grayscale(1)",
                  opacity: selected === i ? "1" : ".3",
                  ":hover": {
                    textShadow: "2px 2px 20px purple",
                    filter: "grayscale(0)",
                    opacity: "1",
                    transform: "scale(1.1)",
                  },
                }}
                onClick={() => {
                  setFlag(price.countryCode);
                  handlePrices(price);
                  setCountryName(price.countryName)
                }}
                aria-label={price.countryCode}
                value={price.countryCode}
              >
                <Box
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100px",
                    height: "70px",
                    borderRadius: "10px",
                  }}
                >
                  <img
                  className="flagImg"
                    height="100%"
                    width="100%"
                    layout="intrinsic"
                    src={`/assets/flags/${price.countryCode}.svg`}
                  />
                </Box>
                <Typography variant="cardDetail">
                  {price.countryName}
                </Typography>
              </ToggleButton>
            </SwiperSlide>
          ))}
        </ToggleButtonGroup>
      </Swiper>
    </Grid>
  );
};

export default Flags;
