import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import PhoneIcon from "@mui/icons-material/Phone";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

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
        <Box sx={{ height: "490px" }}>
          <img
            width="100%"
            height="100%"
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
            <Box sx={{width:lessThanMd ? '37px' : '30px',mx:lessThanMd ? '28px' : '21px'}} key={index} >
              <img width='100%'  src={socialMedia.iconSrc} alt="" />
            </Box>
          ) )}
          </Box>
          <Typography variant="h5" sx={{fontSize:{xs:'16px', sm:'16px',ms:'20px',lg:'20px'}}} >
          ۷ روز هفته ۲۴ ساعته پاسخ‌گوی شما هستیم
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}

export default FreeConsultation;
