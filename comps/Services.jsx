import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./muiObjects/BasicCard";

export default function Services({scrollToRef}) {
  const servicesCards = [
    {
      title:'پرداخت‌ها مسافرت',
      icon:'/assets/services/travel.svg'
    },
    {
      title:'پرداخت‌های سفارت',
      icon:'/assets/services/embassy.svg'
    },
    {
      title:'پرداخت‌های بازی',
      icon:'/assets/services/gaming.svg'
    },
    {
      title:'پرداخت‌ دانشجویی',
      icon:'/assets/services/university.svg'
    },
    {
      title:'پرداخت‌های بروکری',
      icon:'/assets/services/brokerage.svg'
    },
    {
      title:'پرداخت‌های عمومی',
      icon:'/assets/services/publicPayment.svg'
    },
  ]
  return (
    <Box ref={scrollToRef} sx={{ mt: 18, mb:5,width:"100%"}}>
      <Typography variant="h4" sx={{ textAlign: "center", mb: 3, fontWeight:'700' }} color="text.primary" >
      با ویولا، خدمات ارزی تو مشتته
      </Typography>
      <Grid  container sx={{display:"flex",justifyContent:"center"}}>

        {servicesCards.map((servicesCard,index) => (
          <BasicCard title={servicesCard.title}>
              <img
            width="100px"
            src={servicesCard.icon}
            alt=""
          />
          </BasicCard>
        ))}
      </Grid>
    </Box>
  );
}
