import { useState, useEffect, useContext } from "react";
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
import { Navigation, Pagination } from "swiper";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css";
import Image from "next/image";

const Flags = ({
  flags,
  setFlag,
  flag,
setSelectedAmount,
  productDetails,
  setAmounts,
  selectedFlag,
  setSelectedFlag,
  setUnit,
  setCountryName,
  setSelectedPrice
}) => {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

useEffect(() => {
  setSelectedPrice(0)
},[flag])

  return (
    <Grid
      item
      xs={12}
      sm={12}
      md={6}
      lg={6}
      py={2}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "7px",
        }}
      >
        <Box sx={{ width: "48px" }}>
          <Image
            height="100%"
            width="100%"
            layout="responsive"
            src={productDetails.productLogo}
            priority
          />
        </Box>
        <Typography variant="h1" sx={{ color: "#8f00ff" }}>
          {productDetails.title}
        </Typography>
      </Box>
      <Typography variant="h1" mb={3}>
        لوکیشن را انتخاب کنید
      </Typography>
      <Swiper
        spaceBetween={1}
        // i should write this condition because swiper loop true had bug on single index arrays and rendered multiple items
        loop={flags.length > 3 ? true : false}
        slidesPerView={lessThanMd ? 2 : 4}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        style={{ paddingBottom: "45px" }}
      >
        {flags.map((eachflag, i) => (
          <SwiperSlide
            className="giftCardSelection"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
              color: "black",
              borderRadius: "15px",
              transition: ".8s",
              filter: selectedFlag === i ? "grayscale(0)" : "grayscale(1)",
              opacity: selectedFlag === i ? "1" : ".3",
              cursor: "pointer",
              padding: "10px",
            }}
            onClick={() => {
              setSelectedFlag(i);
              setFlag(eachflag);
              setSelectedAmount(eachflag.amount[0])
              setAmounts(eachflag.amount)
              setUnit(eachflag.unit)
              setCountryName(eachflag.countryName)
            }}
            key={i}
          >
            <Box
              sx={{
                width: "100px",
                height: "90px",
                borderRadius: "3px",
                my: 2,
              }}
            >
              <Image
                height="100px"
                width="62px"
                layout="responsive"
                src={`/assets/flags/${eachflag.countryCode}.svg`}
                priority
              />
            </Box>
            <Typography variant="cardDetail">{eachflag.countryName}</Typography>
          </SwiperSlide>
        ))}
      </Swiper>
    </Grid>
  );
};

export default Flags;
