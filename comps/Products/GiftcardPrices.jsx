import { useState, useEffect, useContext } from "react";
import {
  Typography,
  Box,
  Grid,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import FilteredGiftCards from "../../context/FilteredGiftCards";
import EuroIcon from "@mui/icons-material/Euro";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CurrencyPoundIcon from "@mui/icons-material/CurrencyPound";
import CurrencyLiraIcon from '@mui/icons-material/CurrencyLira';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation,Pagination } from 'swiper'
import "swiper/css";
import 'swiper/css/pagination'
import GiftCardsOrder from "../../context/GiftCardsOrder";

export default function GiftcardPrices({ unit }) {
  const { giftCardsOrder, setGiftCardsOrder } = useContext(GiftCardsOrder)
const [selected, setSelected] = useState(0)
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));
  const { filterPrice } = useContext(FilteredGiftCards);
  const [price, setPrice] = useState();
  const handlePrice = (i,price,unit) => {
    setSelected(i)
    setGiftCardsOrder({...giftCardsOrder,amount:price,unit:unit})
  }

  return (
    <Grid item xs={12} sm={12} md={12} lg={12} mb={8}>
      <Typography variant="h1" mb={3}>
        مبلغ گیفت کارت را انتخاب کنید
      </Typography>
      <Swiper
        spaceBetween={100}
        style={{width:'100%',paddingBottom:'55px'}}
        loop={false}
        slidesPerView={lessThanMd? 2: 4}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="giftCardPriceSwiperContainer"
      >
   
          {filterPrice.map((price, i) => (
           
              <SwiperSlide
              value={price}
              className="giftCardSelection"
               style={{overflow:'hidden',display:'flex',flexDirection:'row',alignItems:'center',gap:'10px',color:'black',borderRadius:'15px',
               transition:'.7s',
               boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
               filter:selected === i ? 'grayscale(0)' : 'grayscale(1)',
                    opacity:selected === i ? '1' : '.3',
                    cursor:'pointer'
               }}
               onClick={(e) => handlePrice(i,price,unit)}
               key={i}
              >
            
                <Box
                  sx={{
                    display:'flex',
                    justifyContent:'center',
                    alignItems:'center',
                    background: "#8F00FF",
                    height: "40px",
                    width: "50px",
                    top: 0,
                    bottom: "150px",
                    left: 0,
                    color: "#fff",
                    padding: "6px",   
                  }}
                >
                  {unit === "usd" && (
                    <AttachMoneyIcon sx={{ fontSize: "40px" }} />
                  )}
                  {unit === "eur" && (
                    <EuroIcon sx={{ fontSize: "40px" }} />
          )}
                  {unit === "gbp" && (
                    <CurrencyPoundIcon sx={{ fontSize: "40px" }} />
                  )}
                  {unit === "try" && (
                    <CurrencyLiraIcon sx={{ fontSize: "40px" }} />
                  )}
                  {unit === "aed" && <i style={{ fontSize: "25px" }}>دإ</i>}
                  {unit === "aud" && (
                    <AttachMoneyIcon sx={{ fontSize: "40px" }} />
                  )}
                  {unit === "cad" && (
                    <AttachMoneyIcon sx={{ fontSize: "40px" }} />
                  )}
                  {unit === "nzd" && (
                    <AttachMoneyIcon sx={{ fontSize: "40px" }} />
                  )}
                  {unit === '' && '?'}
                </Box>
                <Typography variant="cardDetail" sx={{ width: "100%" }}>
                  {`گیفت کارت ${price} `}
                  {(unit === "usd" && "دلاری") ||
                    (unit === "eur" && "یورویی") ||
                    (unit === "gbp" && "پوندی") ||
                    (unit === "aed" && "درهمی") ||
                    (unit === "aud" && "دلاری") ||
                    (unit === "cad" && "دلاری") ||
                    (unit === "nzd" && "دلاری") ||
                    (unit === "try" && "لیر")}
                </Typography>
                {selected === i &&
                <>
                <span className="giftCardSpan giftCardTop topAnimation" ></span>
                <span className="giftCardSpan giftCardRight rightAnimation" ></span>
                <span className="giftCardSpan giftCardBottom bottomAnimation" ></span>
                <span className="giftCardSpan giftCardLeft leftAnimation" ></span>
                </>
                }
    
              </SwiperSlide>
          ))}
      </Swiper>
    </Grid>
  );
}
