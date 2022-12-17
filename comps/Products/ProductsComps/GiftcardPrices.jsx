import React from 'react';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";
import DollarSvg from '../../../public/assets/Products/dollar.svg';


export default function GiftcardPrices({prices}) {

 

  const [flag, setFlag] = React.useState('us')
  const handleFlags = (event, newFlag) => {
    setFlag(newFlag)
  }
  return (
    <Grid item sx={{ width: "100%" }} xs={12} sm={12} md={12} lg={12} py={2} sx={{background:'red'}}>
    <Typography variant="h1" mb={3}>
    مبلغ گیفت کارت را انتخاب کنید
    </Typography>
    <ToggleButtonGroup value={flag} exclusive sx={{ display: "flex", flexDirection: "row", gap: "12px" }} onChange={ handleFlags} >
        {prices.map((price, i) => (
          <ToggleButton
            sx={{
              position: "relative",
              overflow:'hidden',
              background: "red",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: "2px",
              width: "100%",
              background: "#FFF",
              width: "fit-content",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
              border:'none',
              filter:'grayscale(1)',
              "&:focus" : {
                filter:'grayscale(0)',
              }
            }}
            aria-label ={price.unit}
            value={price.amount}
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
                background:'#8F00FF'
              }}
            >
                <DollarSvg/>
            </Box>
            <Typography variant="cardDetail">{`گیفت کارت ${price.amount} دلاری`}</Typography>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
  </Grid>
  )
}
