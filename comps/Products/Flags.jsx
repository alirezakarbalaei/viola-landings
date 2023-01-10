import {useState} from 'react';
import {Typography, styled,Box, Grid, Button, ToggleButtonGroup, ToggleButton, useTheme, useMediaQuery} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from 'next/image';


const Flags = ({ prices, handlePrices }) => {
  const [flag, setFlag] = useState(prices[0].countryCode)
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));
  
  return (
    <Grid item  xs={12} sm={12} md={6} lg={6} py={2}>
      <Typography variant="h1" mb={3}>
        لوکیشن را انتخاب کنید
      </Typography>
      <ToggleButtonGroup  value={flag} exclusive sx={{display:'flex',flexWrap:'wrap'}} >
        {prices.map((price, i) => (
        
          <ToggleButton
            sx={{
              position: "relative",
                  overflow:'hidden',
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2px",
              background: "#FFF",
              width: "fit-content",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
              border:'none',
              transition:'.5s',
              opacity:0.3,
              filter:'grayscale(1)',
              "&.Mui-selected" : {
                filter:'grayscale(0)',
                opacity:1
              },
              '&.MuiToggleButtonGroup-grouped' : {
                borderRadius:'15px !important'
              },
              ":hover" : {
                textShadow:'2px 2px 20px purple',
                transform:'scale(1.1)'
              }
            }}
            onClick={() => {setFlag(price.countryCode); handlePrices(price) }}
            aria-label ={price.countryCode}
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
            <Image 
                height='100%'
                width='100%'
                layout='intrinsic'
                src={`/assets/flags/${price.countryCode}.svg`}
            />
            </Box>
            <Typography variant="cardDetail">{price.countryName}</Typography>

          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Grid>
  );
};

export default Flags;
