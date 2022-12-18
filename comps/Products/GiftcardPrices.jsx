import React from 'react';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";
import DollarSvg from '../../public/assets/Products/dollar.svg';


export default function GiftcardPrices({prices}) {

 

  const [flag, setFlag] = React.useState('us')
  const handleFlags = (event, newFlag) => {
    setFlag(newFlag)
  }
  return (
    <Grid item sx={{ width: "100%",height:'auto' }} xs={12} sm={12} md={12} lg={12} py={2}>
    <Typography variant="h1" mb={3}>
    مبلغ گیفت کارت را انتخاب کنید
    </Typography>
    <Grid container value={flag} exclusive sx={{ display: "flex",width:'100%',flexDirection: "row", gap: "40px", height:'53px' }} onChange={ handleFlags} >
        {prices.map((price, i) => (
          <Grid item xs={12} sm={12} md={2} lg={2}>
          <Button
          key={i}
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
              lineHeight:0
          
            }}
            aria-label ={price.unit}
            value={price.amount}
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
            <Typography variant="cardDetail" sx={{width:'70%'}}>{`گیفت کارت ${price.amount} دلاری`}</Typography>
          </Button>
          </Grid>
        ))}
      </Grid>
  </Grid>
  )
}
