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

function HeroHeader({handleMouseIcon}) {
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
              <Typography variant="subtitle" color="text.tritary" mt={2}>
                .خدمات دریافت و پرداخت ارزی ویولا کنار شماست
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
              <Typography variant="subtitle" color="text.tritary" mt={2}>
                .خدمات دریافت و پرداخت ارزی ویولا کنار شماست
              </Typography>
            </Box>
            <Calculator />
          </Grid>
        </Grid>
        <Box sx={{ position:'absolute',left:'0',right:'0',width: "100%", display: {xs:'none',sm:'none',md:'flex',lg:'flex'}, justifyContent: "center",alignItems:'center',bottom:{md:'-10px'},py:2 }}>
          <svg
          onClick={handleMouseIcon}
          style={{cursor:'pointer'}}
            width="41"
            height="64"
            viewBox="0 0 41 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.5 36.6666C27.3833 36.6666 33 31.0499 33 24.1666V15.8333C33 8.94992 27.3833 3.33325 20.5 3.33325C13.6167 3.33325 8 8.94992 8 15.8333V24.1666C8 31.0499 13.6167 36.6666 20.5 36.6666Z"
              stroke="#FBFCFB"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M20.5 18.3333C19.1167 18.3333 18 17.2167 18 15.8333V12.5C18 11.1167 19.1167 10 20.5 10C21.8667 10 23 11.1167 23 12.5V15.8333C23 17.2167 21.8667 18.3333 20.5 18.3333Z"
              stroke="#FBFCFB"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M20.5 9.99992V3.33325"
              stroke="#FBFCFB"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
                <animate attributeType="opacity" attributeName="fill" dur="4s" to="transparent"/>
    <animate attributeType="CSS" attributeName="opacity" from="1" to="0" dur="6s" repeatCount="indefinite" />
            <path
              d="M20.5 57.5C20.0447 57.5 19.5899 57.3245 19.2452 56.9798L13.8119 51.5465C13.7904 51.525 13.7771 51.4942 13.7771 51.4584C13.7771 51.4225 13.7904 51.3918 13.8119 51.3703C13.8334 51.3487 13.8642 51.3354 13.9 51.3354C13.9359 51.3354 13.9666 51.3487 13.9881 51.3703L19.4215 56.8036C20.0167 57.3988 20.9833 57.3988 21.5786 56.8036L27.0119 51.3703C27.0334 51.3487 27.0642 51.3354 27.1 51.3354C27.1359 51.3354 27.1666 51.3487 27.1881 51.3703C27.2097 51.3918 27.2229 51.4225 27.2229 51.4584C27.2229 51.4942 27.2097 51.525 27.1881 51.5465L21.7548 56.9798C21.4101 57.3245 20.9553 57.5 20.5 57.5Z"
              fill="#292D32"
              stroke="#FBFCFB"
            />
          </svg>
        </Box>
      </Container>
    </Box>
  );
}

export default HeroHeader;
