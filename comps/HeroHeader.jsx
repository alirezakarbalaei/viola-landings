import React from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import Calculator from "./muiObjects/Calculator";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
//   ...theme.typography.body2,
//   padding: theme.spacing(1),
//   textAlign: "center",
//   color: theme.palette.text.secondary,
// }));
const heroHeaderPic = {
  width: "80%",
  margin: "50px auto",
  "@media(maxWidth: 900px)": {
    width: "10px",
  },
};

function HeroHeader() {
  const heroDirection = useTheme().direction;
  return (
    <Box
      sx={{
        height: "auto",
      }}
      style={{
        background: "rgb(111,255,232)",
        background:
          "linear-gradient(80deg, rgba(111,255,232,1) 2%, rgba(82,123,194,1) 22%, rgba(58,12,162,1) 33%, rgba(114,9,182,1) 58%, rgba(58,12,162,0) 88%),linear-gradient(101deg, rgba(114,9,182,0) 5%, rgba(114,9,182,0.5) 19%, rgba(114,9,182,1) 36%, rgba(114,9,182,1) 82%, rgba(111,255,232,1) 100%)",
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          sx={{
            py: 6,
            direction: "rtl",
            // paddingTop:"10px",
            background: "transparent",
            justifyContent: "center",
            alignItems: { sm: "space-between", md: "center" },
            height: { xs: "auto", sm: "auto", md: "100vh" },
          }}
        >
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              flexDirection: { xs: "column" },
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              style={heroHeaderPic}
              src="/assets/logo/heroHeader-logo.svg"
              alt=""
            />
            {/* start header information in mobile mode */}
            <Box
              sx={{
                display: { xs: "flex", sm: "flex", md: "none" },
                flexDirection: "column",
                alignItems: "center",
                my: 2,
              }}
            >
              <Typography variant="h6" color="text.tritary">
                ویولا؛ پلتفرم پرداخت های بین المللی
              </Typography>
              {/* <Button
                sx={{ my: 1, color: "#390CA2" }}
                variant="contained"
                color="btnBackground"
              >
                ثبت سفارش
              </Button> */}
            </Box>
            {/* end header information in mobile mode */}
          </Grid>
          <Grid
            item
            sx={{ direction: heroDirection === "rtl" ? "rtl" : "ltr" }}
            xs={12}
            md={6}
          >
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "flex" },
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Typography my={3} variant="h5" color="text.tritary">
                ویولا ؛ پلتفرم پرداخت های بین المللی
              </Typography>
              {/* <Typography my={3} variant="subtitle" color="text.tritary">خدمات دریافت و پرداخت ارزی ویولا کنار شماست.</Typography> */}
             
            </Box>
            <Calculator />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default HeroHeader;
