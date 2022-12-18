import React from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import Calculator from "./violaObjects/Calculator";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";
import useMediaQuery from "@mui/material/useMediaQuery";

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
  let currentBreakPoint = useTheme();
  const lessThanMid = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const headerCards = [
    {
      src:"/assets/header/tether.svg"
    },
    {
      src:"/assets/header/trendyol.svg"
    },
    {
      src:"/assets/header/mastercard.svg"
    },
    {
      src:"/assets/header/paypal.svg"
    },
    {
      src:"/assets/header/playstation.svg"
    },
    {
      src:"/assets/header/figma.svg"
    },
    {
      src:"/assets/header/adobe.svg"
    },
    {
      src:"/assets/header/amazon.svg"
    },
    {
      src:"/assets/header/visa.svg"
    },
    {
      src:"/assets/header/traveling.svg"
    },
    {
      src:"/assets/header/spotify.svg"
    },
    {
      src:"/assets/header/apple.svg"
    },
  ]

  const overlayCards = [
    {
      value:'شارژ بروکری'
    },
    {
      value:'پرداخت بین‌الملل'
    },
    {
      value:'پرداخت ارزی'
    },
    {
      value:'همه سرویس‌ها'
    },
  ]
  
  return (
    
      <Box
      sx={{
        position:'relative',
        // height: "90vh",
        boxShadow:'3px 3px 50px 3px rgba(0, 0, 0, 0.15)',
        background:"#673ab7",
      }}
    >
        <Container maxWidth='xl' sx={{position:'relative'}} >
        <Grid
          container
          sx={{
            direction: "rtl",
            display:'flex',
            flexDirection:'row',
            justifyContent: "center",
            alignItems: { sm: "space-between", md: "center" },
            height: { xs: "auto", sm: "auto", md: "80vh" },
          }}
          spacing={5}
        >
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              flexDirection: 'column',
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* this logo is for mobile breakpoint */}
            <img
              width="111px"
              height="88px"
              style={{display:lessThanMid ? 'block' : 'none'}}
              src="/assets/logo/white-logo.svg"
              alt=""
            />
            {/* start header information in mobile mode */}
            <Box
              sx={{
                display: { xs: "flex", sm: "flex", md: "none" },
                flexDirection: "column",
                alignItems: "center",
                justifyContent:'center',
                textAlign:'center',
                my: 2,
              }}
            >
              <Typography variant="h1" color="text.tritary">
              ویولا، امن‌ترین راهکار پرداخت ارزی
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
            <Grid container sx={{width:'100%'}}>
              {headerCards.map((headerCard,index) => (
                <Grid key={index} item xs={3} sm={2} md={3} lg={3}  sx={{
                  display:'flex',
                  justifyContent:'center',
                  alignItems:'center',
                }}>
                  <img style={{width:lessThanMid ? '74px' : '111px',height:'131px'}} src={headerCard.src}  alt="" />
                </Grid>
              ))
              }
            </Grid>
            {/* end header information in mobile mode */}


              {/* start header information in desktop mode */}
          </Grid>
          <Grid
            item
            sx={{ direction: heroDirection === "rtl" ? "rtl" : "ltr",position:'relative',mb:{xs:10,} }}
            xs={12}
            md={6}
            my={8}
          >
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "flex" },
                flexDirection: "column",
                alignItems: "center",
                mr:2
              }}
            >
              <img
              width="264px"
              height="230px"
              src="/assets/logo/white-logo.svg"
              alt=""
            />
              <Typography mt={3} variant="h1" color="text.tritary">
              ویولا، امن‌ترین راهکار پرداخت ارزی
              </Typography>
            </Box>
            {/* <Calculator /> */}
          </Grid>
        </Grid>
  
         {/* end header information in desktop mode */}
      <Box sx={{
                position:'absolute',
                bottom:'-30px',
                display:{xs:'none',sm:'none',md:'none',lg:'flex'},
                width:'100%',
                left:'0',
                right:'0',
                flexDirection:'row',
                justifyContent:'space-around',
                alignItems:'center',
                fontSize:'18px',
                fontWeight:'500',
                }} >

                  {overlayCards.map((overlayCard, index) => (

                <Button variant='contained' key={index} sx={{
                  background: '#ffe259',
                  background: '-webkit-linear-gradient(to left, #ffe259, #ffa751)',
                  background: 'linear-gradient(to right, #ffe259, #ffa751)',
                 position:'relative',
                  borderRadius:'15px',
                  width:'264px',
                  height:'60px',
                  color:'#555555',
                  display:'flex',
                  fontSize:{xs:'12px',md:'16px'},
                  fontWeight:'600',
                  justifyContent:'center',
                  alignItems:'center',
                  boxShadow: '3px 3px 30px rgba(0, 0, 0, 0.15)',
                  }}>
                    {overlayCard.value}
                 <img style={{margin:'0 13px'}} src="/assets/header/leftArrow.svg" alt="" />
                </Button>
                  ))}
                
      </Box>
      <Box  sx={{
        position:'absolute',
        bottom:'-30px',
        display:{xs:'flex',sm:'flex',md:'flex',lg:'none'},
        width:'100%',
        left:'0',
        right:'0',
        flexDirection:'row',
        justifyContent:'space-around',
        alignItems:'center',
        fontWeight:'500'
      }}  >
        

        <Button variant='contained' sx={{
                    background: '#ffe259',
                    background: '-webkit-linear-gradient(to right, #ffe259, #ffa751)',
                    background: 'linear-gradient(to right, #ffe259, #ffa751)',
                  borderRadius:'15px',
                  width:'264px',
                  height:'60px',
                  display:'flex',
                  justifyContent:'center',
                  alignItems:'center',
                  boxShadow: '3px 3px 30px rgba(0, 0, 0, 0.15)',
                  color:'#555555'
                  }}>
                 همه سرویس‌ها
                 <img style={{margin:'0 13px'}} src="/assets/header/leftArrow.svg" alt="" />
                </Button>


      </Box>
      </Container>
    </Box>
  );
}

export default HeroHeader;
