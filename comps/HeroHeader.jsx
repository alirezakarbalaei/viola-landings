import React from "react";
import {Grid, Box, Button, Container, Typography, useTheme, useMediaQuery } from "@mui/material";
import Link from 'next/link'
import Image from 'next/image'
import ChevronLeftOutlinedIcon from '@mui/icons-material/ChevronLeftOutlined';
import Skeleton from '@mui/material/Skeleton';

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
      src:"/assets/header/tether.svg",
      url:'/products/exchange/tether'
    },
    {
      src:"/assets/header/youtube.svg",
      url:''
    },
    {
      src:"/assets/header/visa.svg",
      url:'/products/gift-cards/visa-virtual-card'
    },
    {
      src:"/assets/header/adobe.svg",
      url:''
    },
    {
      src:"/assets/header/ps.svg",
      url:'/products/gift-cards/play-station'
    },
    {
      src:"/assets/header/figma.svg",
      url:'/products/account-recharge/figma'
    },
    {
      src:"/assets/header/ahrefs.svg",
      url:'/products/account-recharge/ahrefs'
    },
    {
      src:"/assets/header/google.svg",
      url:''
    },
    {
      src:"/assets/header/spotify.svg",
      url:'/products/gift-cards/spotify'
    },
    {
      src:"/assets/header/pubg.svg",
      url:''
    },
    {
      src:"/assets/header/twitterbluetick.svg",
      url:''
    },
    {
      src:"/assets/header/udemy.svg",
      url:''
    },
   
  ]

  const overlayCards = [
    {
      value:'شارژ بروکری',
      url:'/products'
    },
    {
      value:'پرداخت بین‌الملل',
      url:'/products'
    },
    {
      value:'پرداخت ارزی',
      url:'/products/exchange/tether'
    },
    {
      value:'همه سرویس‌ها',
      url:'/products'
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
            height: { xs: "auto", sm: "auto", md: "90vh" },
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
            <Box
              sx={{display:lessThanMid ? 'block' : 'none',    width:"111px",
              height:"88px"}}
            >
            <Image
              width="100%"
              height="100%"
              src="/assets/logo/white-logo.svg"
              alt="viola-logo"
              priority
            />
            </Box>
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
            <Grid container sx={{width:'100%'}} spacing={2}>
              {headerCards.map((headerCard,index) => (
                <Grid key={index} item xs={3} sm={2} md={3} lg={3}  sx={{
                  display:'flex',
                  justifyContent:'center',
                  alignItems:'center',
                }}>
                  <Box sx={{width:lessThanMid ? '74px' : '111px',height:'111px',cursor:'pointer'}} >

                    <Link href={headerCard.url} >
                  <Image
                   width='100%' height='100%' layout='responsive' src={headerCard.src}  alt={headerCard.value}
                   priority
                    />
                    </Link>
                  </Box>
                </Grid>
              ))
              }
            </Grid>
            <Typography variant='h2'  sx={{color:'#fff',mt:{xs:0,sm:0,md:1,lg:4}}} >محصولات پرفروش</Typography>
            {/* end header information in mobile mode */}


              {/* start header information in desktop mode */}
          </Grid>
          <Grid
            item
            sx={{ direction: heroDirection === "rtl" ? "rtl" : "ltr",position:'relative' }}
            xs={12}
            md={6}
            my={8}
          >
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "flex" },
                flexDirection: "column",
                alignItems: "center",
                justifyContent:'center',
              }}
            >
              <Box sx={{width:'264px', height:'230px'}} >
              <Image
              width="100%"
              height="100%"
              layout="responsive"
              src="/assets/logo/white-logo.svg"
              alt="viola-logo"
              priority
            />
              </Box>
              <Typography mt={3} variant="h1" color="text.tritary">
              ویولا، امن‌ترین راهکار پرداخت ارزی
              </Typography>
            </Box>
            {/* <Calculator /> */}
          </Grid>
        </Grid>
  
         {/* end header information in desktop mode */}
      {/* <Box sx={{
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
<Link href={overlayCard.url} key={index}>


                <Button variant='contained'  sx={{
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
                  }}
                  endIcon={<ChevronLeftOutlinedIcon/>}
                  >
                    {overlayCard.value}
                </Button>
</Link>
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
        
<Link href='/products'>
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
                  }}
                  endIcon={<ChevronLeftOutlinedIcon/>}
                  >
                 همه سرویس‌ها
              
                </Button>
                </Link>

      </Box> */}
      </Container>
    </Box>
  );
}

export default HeroHeader;
