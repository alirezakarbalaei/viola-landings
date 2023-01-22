import React from "react";
import {Box,Grid ,Container, Paper, Typography, Button, Stack, useTheme, useMediaQuery, styled} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import Image from 'next/image';


function FreeConsultation() {
  let currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  const socialMedias = [
    {
      iconSrc: "/assets/socialMedias/telegram.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/whatsapp.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/instagram.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/twitter.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/linkdin.svg",
      href: "",
    },
  ];

  return (
    <Grid
      container
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "15px",
        height: "auto",
        width: "100%",
        my: 14,
        flexDirection: "row",
        color: "#FFF",
        background: "#6A1B9A",
      }}
    >
      <Grid item xs={12} sm={12} md={6}>
        <Box sx={{ height: "100%", position:'relative' }}>
          <Image
            width="100%"
            height="100%"
            layout="fill"
            style={{ objectFit: "cover" }}
            src="/assets/dummyPics/2.jpg"
            alt=""
          />
        </Box>
      </Grid>
      <Grid item xs={12} sm={12} md={6} p="80px">
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent:'center',
            width: "100%",
            height:'100%',
            justifyContent: "center",
          }}
        >
          <Button
            variant="contained"
            sx={{
              borderRadius: "100px",
              width: "255px",
              fontWeight: "500",
              background: "#fff",
              color: "#000",
              ":hover" : {
                color:'#FFFFFF'
              }
            }}
            startIcon={<PhoneIcon />}
          >
            مشاوره رایگان
          </Button>

          <Box sx={{ display: "flex", flexDirection: "row",alignItems:'center', my:'60px' }}>
          {socialMedias.map( (socialMedia,index) => (
            <Box sx={{width:lessThanMd ? '37px' : '30px',mx:lessThanMd ? '8px' : '21px'}} key={index} >
              <Image width='100%' height='100%' layout='responsive' src={socialMedia.iconSrc} alt="" />
            </Box>
          ) )}
          </Box>
          <Typography variant="cardDetails" >
          ۷ روز هفته ۲۴ ساعته پاسخ‌گوی شما هستیم
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}

export default FreeConsultation;
