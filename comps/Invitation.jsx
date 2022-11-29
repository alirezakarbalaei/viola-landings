import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Image from "next/image";
import AppSectionImg from "../public/assets/users/1.jpg";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Card } from "@mui/material";
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles'; 



function Invitation() {
  let currentBreakPoint = useTheme();
  const lessThanMid = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const lessThanXs = useMediaQuery(currentBreakPoint.breakpoints.down("xs"));
  return (
    <Grid
    container
    sx={{
      position: "relative",
      left:'0',
      right:'0',
      overflow: "hidden",
      borderRadius:'15px',
      display:'flex',
      justifyContent:'space-between',
      width:'100%',
      mt:5,
      mb:0,
      p:2,
      height: "auto",
      width:'100%',
      flexDirection: "row",
      background:'#FFC23D;',
      fontWeight: '800',
    }}
  >
    <Grid item xs={12} sm={12} md={10}>
      <Typography variant='h6' >
      با دعوت دوستان خود به استفاده از خدمات ویولا، شارژ و تخفیف‌های هیجان انگیز بگیرید.
      </Typography>
    </Grid>


    <Grid item xs={12} sm={12} md={2}>
    <Button variant="contained" sx={{borderRadius:'100px',width:'255px',fontWeight:'500',background:'#8F00FF',color:'#FFF',fontSize:'20px'}}>
    دعوت و دریافت
    </Button>
    </Grid>


  </Grid>
  );
}

export default Invitation;
