import React, {useState, useEffect, useContext} from 'react';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";
import DollarSvg from '../../public/assets/Products/dollar.svg';
import FilteredGiftCards from '../../context/filteredGiftCards';


export default function GiftcardPrices({unit}) {
const {filterPrice} = useContext(FilteredGiftCards)
 const [price, setPrice] = useState(null)
useEffect(() => {
console.log('filtered price: ', filterPrice)
},[filterPrice])

  return (
    <Grid item sx={{ width: "100%",height:'auto' }} xs={12} sm={12} md={12} lg={12} py={2}>
    <Typography variant="h1" mb={3}>
    مبلغ گیفت کارت را انتخاب کنید
    </Typography>
    <ToggleButtonGroup container value={price}  exclusive sx={{ display: "flex",width:'100%',flexDirection: "row", gap: "40px", height:'53px' }}  >
        {filterPrice.map((price, i) => (
      
          <ToggleButton
            sx={{
              position: "relative",
              overflow:'hidden',
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              width: "258px",
              borderRadius: "8px",
              boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
              padding:0,
              lineHeight:0,
              transition:'.5s',
              opacity:0.3,
              filter:'grayscale(1)',
              "&.Mui-selected" : {
                filter:'grayscale(0)',
                opacity:1
              }
          
            }}
            onClick={() => setPrice(price)}
            aria-label ={price}
            value={price}
            key={i}
          >
        
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                background:'#8F00FF',
                height:'100%',
                width:'30%'
              }}
            >
                <DollarSvg/>
            </Box>
            <Typography variant="cardDetail" sx={{width:'70%'}}>{price} {unit}</Typography>
          </ToggleButton>
     
        )
        )
         }
      </ToggleButtonGroup>
  </Grid>
  )
}
