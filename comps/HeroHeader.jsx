import React from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import Calculator from "./muiObjects/Calculator";
import Typography from "@mui/material/Typography"
import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));
const heroHeaderPic = {
  width: '80%',
  '@media(maxWidth: 900px)' : {
    width: '10px',
  }
}

function HeroHeader() {
  const heroDirection = useTheme().direction;
  return (
    <div style={{
      position:"relative",
      height:'100%',
      background: 'rgb(111,255,232)',
background: 'linear-gradient(80deg, rgba(111,255,232,1) 2%, rgba(82,123,194,1) 22%, rgba(58,12,162,1) 33%, rgba(114,9,182,1) 58%, rgba(58,12,162,0) 88%),linear-gradient(101deg, rgba(114,9,182,0) 5%, rgba(114,9,182,0.5) 19%, rgba(114,9,182,1) 36%, rgba(114,9,182,1) 82%, rgba(111,255,232,1) 100%)'
    }}>

    <Container maxWidth="xl">
    <Grid
      container
      sx={{
        position: "relative",
        direction:"ltr",
        paddingTop:"70px",
        top: 0,
        width: "100%",
        height:"fit-content",
        background: "transparent",
        display:"flex",
        justifyContent:"center",
        alignItems:"center"
      }}
      
    >
      <Grid item xs={12} md={6} my={5} >
        <img style={heroHeaderPic} src="/assets/logo/heroHeader-logo.svg" alt="" />
      </Grid>
      <Grid sx={{direction: heroDirection === 'rtl'? 'rtl' : 'ltr'}} item xs={12} md={6}>
        <Typography variant="h4" color="text.tritary">ویولا؛ پلتفرم پرداخت های بین المللی</Typography>
       
        <Calculator />
        <Button
          sx={{ my: 2, color: "#390CA2" }}
          variant="contained"
          color="btnBackground"
        >ثبت سفارش</Button>
      </Grid>
    </Grid>
    </Container>
    </div>
  );
}

export default HeroHeader;
