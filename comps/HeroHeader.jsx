import React from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import Calculator from "./muiObjects/Calculator";
import Typography from "@mui/material/Typography"
import { useTheme } from "@mui/material/styles";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

function HeroHeader() {
  const heroDirection = useTheme().direction;
  return (
    <Grid
      container
      sx={{
        px:5,
        direction:"ltr",
        paddingTop:"70px",
        position: "relative",
        top: 0,
        width: "100%",
        height: "fit-content",
        background: "rgb(121,9,182)",
        background:
          "linear-gradient(90deg, rgba(121,9,182,1) 47%, rgba(58,12,162,1) 75%, rgba(58,12,162,1) 100%)",
      }}
    >
      <Grid item xs={12} md={6}>
        <h1>sf</h1>
      </Grid>
      <Grid sx={{direction: heroDirection === 'rtl'? 'rtl' : 'ltr'}} item xs={12} md={6}>
        <Typography variant="h4" color="textcolor.main">ویولا؛ پلتفرم پرداخت های ارزی امنیت بالا ، سریع و به صرفه</Typography>
        <Typography variant="subtitle" color="textcolor.main" sx={{display:"block"}}>خدمات دریافت و پرداخت ارزی ویولا کنار شماست.</Typography>
        <Button
          sx={{ m: 2, color: "#390CA2" }}
          variant="contained"
          color="btnBackground"
        >
          همین الان ثبت سفارش کن{" "}
        </Button>
        <Calculator />
      </Grid>
    </Grid>
  );
}

export default HeroHeader;
