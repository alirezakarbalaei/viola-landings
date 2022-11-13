import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./muiObjects/BasicCard";
import AirplaneSvg from "../public/assets/icons/services/airplane.svg";
import BankSvg from "../public/assets/icons/services/bank.svg";
import TeacherSvg from "../public/assets/icons/services/teacher.svg";
import CupSvg from "../public/assets/icons/services/cup.svg";
import DollarSvg from "../public/assets/icons/services/dollar.svg";

export default function Services({scrollToRef}) {
  return (
    <Box ref={scrollToRef} sx={{ my: 5,width:"100%"}}>
      <Typography variant="h5" sx={{ textAlign: "center", mb: 3 }} color="text.primary" >خدمات ویولا</Typography>
      <Grid  container sx={{display:"flex",justifyContent:"center"}}>
          <BasicCard title="خدمات مسافرت">
            <AirplaneSvg />
          </BasicCard>

          <BasicCard title="هزینه ویزا و سفارت">
            <BankSvg />
          </BasicCard>

          <BasicCard title="پرداخت های دانشجویی ">
            <TeacherSvg />
          </BasicCard>

          <BasicCard title=" بازی و نرم افزار">
            <CupSvg />
          </BasicCard>
          
          <BasicCard title="پرداخت های عمومی">
            <DollarSvg />
          </BasicCard>

                 
          <BasicCard title="نقل و انتقال تتر">
            <DollarSvg />
          </BasicCard>

                 
          <BasicCard title="خدمات بروکری">
            <DollarSvg />
          </BasicCard>

      </Grid>
    </Box>
  );
}
