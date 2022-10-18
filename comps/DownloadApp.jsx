import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Image from "next/image";
import AppSectionImg from '../public/assets/users/1.jpg'

function DownloadApp() {
  return (
    <Grid  container sx={{position:"relative",overflow:"hidden",height:"271px",my:"200px",display:'flex',direction:"rtl",flexDirection:"row",justifyContent:"space-around",alignItems:"center", color:"#FFF",background: '#FBFCFB'}}>
      <Grid position="relative" >
        <img width={474} height={315} style={{position:'relative',top:"-100px"}} src='/assets/mobileApp/main.svg' />
      </Grid>

      <Grid position="relative">
          <Typography color='#000'>اپلیکیشن ویولا رو نصب کن ...</Typography>
          <Typography color="#000">با اپلیکیشن ویولا در هر مکان و زمان، 
بدون محدودیت به مدیریت سفارش های خود بپردازید.</Typography>
      </Grid>
      
      <Button variant="outlined" sx={{border:'1px solid #F6F7F6', color:"#F6F7F6"}}>درخواست مشاوره</Button>
    </Grid>
  );
}

export default DownloadApp;
