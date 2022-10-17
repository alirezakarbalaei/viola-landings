import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./muiObjects/BasicCard";
import AirplaneSvg from "../public/assets/icons/services/airplane.svg";
import BankSvg from "../public/assets/icons/services/bank.svg";
import TeacherSvg from "../public/assets/icons/services/teacher.svg";
import CupSvg from "../public/assets/icons/services/cup.svg";
import ChargeSvg from "../public/assets/icons/services/ChargeSvg.svg";
import DollarSvg from "../public/assets/icons/services/dollar.svg";

export default function Services() {
  return (
    <Box sx={{ flexGrow: 1, my: 10 }}>
      <Typography variant="h5" sx={{ textAlign: "center", mb: 10 }} color="text.primary" >خدمات ویولا</Typography>
      <Grid spacing={2} container>
        <Grid item xs={6} md={2}>
          <BasicCard title="خدمات مسافرت">
            <AirplaneSvg />
          </BasicCard>
        </Grid>

        <Grid item xs={6} md={2}>
          <BasicCard title="هزینه ویزا و سفارت">
            <BankSvg />
          </BasicCard>
        </Grid>

        <Grid item xs={6} md={2}>
          <BasicCard title="پرداخت های دانشجویی ">
            <TeacherSvg />
          </BasicCard>
        </Grid>

        <Grid item xs={6} md={2}>
          <BasicCard title=" بازی و نرم افزار">
            <CupSvg />
          </BasicCard>
        </Grid>

        <Grid item xs={6} md={2}>
          <BasicCard title="شارژ بروکری">
            <ChargeSvg />
          </BasicCard>
        </Grid>

       <Grid item xs={6} md={2}>
          <BasicCard title="پرداخت های عمومی">
            <DollarSvg />
          </BasicCard>
        </Grid>

      </Grid>
    </Box>
  );
}
