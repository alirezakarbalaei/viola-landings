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
      href: "https://telegram.org",
    },
    {
      iconSrc: "/assets/socialMedias/whatsapp.svg",
      href: "https://whatsapp.com",
    },
    {
      iconSrc: "/assets/socialMedias/instagram.svg",
      href: "https://instagram.com",
    },
    {
      iconSrc: "/assets/socialMedias/twitter.svg",
      href: "https://twitter.com",
    },
    {
      iconSrc: "/assets/socialMedias/linkdin.svg",
      href: "https://linkedin.com",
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
         <a href="tel:02162805">
            
                  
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
</a>
          <Box sx={{ display: "flex", flexDirection: "row",alignItems:'center', my:'60px' }}>
          {socialMedias.map( (socialMedia,index) => (
            <a href={socialMedia.href} target='_blank' rel="external">
            <Button>
            <Box sx={{width:lessThanMd ? '37px' : '30px',mx:lessThanMd ? '8px' : '21px'}} key={index} >
              <Image width='100%' height='100%' layout='responsive' src={socialMedia.iconSrc} alt="" />
            </Box>
            </Button>
            </a>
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
