import React,{useContext,useEffect, useState} from 'react'
import {Box, useTheme, useMediaQuery, Avatar, CircularProgress, Typography} from '@mui/material'
import useAuth from '../../hooks/useAuth'
import Image from 'next/image'
import PopularProducts from '../../comps/PopularProducts'
import PopularProductsCard from '../../comps/violaObjects/PopularProductsCard'
import { Swiper, SwiperSlide } from "swiper/react";
import {Navigation} from 'swiper'
import useAxios from '../../hooks/useAxios'
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import AuthContext from '../../context/AuthContext'


const index = () => {
  const {userAuth, setUserAuth} = useContext(AuthContext)
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));
  const [data, isError, isLoading] = useAxios({
    method:'get',
    url:'http://sample.localhost/api/landing',
    body: {},
    header: {}
  })
  const [populars, setPopulars] = useState()



    // start the avatar color and word generator function
    function stringToColor(string) {
    let hash = 0;
    let i;

    /* eslint-disable no-bitwise */
    for (i = 0; i < string.length; i += 1) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = "#";

    for (i = 0; i < 3; i += 1) {
      const value = (hash >> (i * 8)) & 0xff;
      color += `00${value.toString(16)}`.slice(-2);
    }
    /* eslint-enable no-bitwise */

    return color;
  }

  function stringAvatar(name) {
    return {
      sx: {
        bgcolor: stringToColor(name),
      },
      children: `${name.split(" ")[0][0]}`,
    };
  }
  // end the avatar color and word generator function


  useEffect(() => {
    if(data.data){
      setPopulars(data.data.products)
      console.log('populars in account dashboard: ',populars)
    }
  },[isLoading])

  return (userAuth.authenticated ? 
    (<Box sx={{
      position: "relative",
      width: "90%",
      height: "100%",
    }} >

  <Box sx={{display:'flex',flexDirection:'row',alignItems:'center',width:'100%',height:'auto'}} >
<Avatar sx={{width:lessThanMd ? '80px' : '180px', height:lessThanMd ? '80px' : '180px'}}  />
<Box sx={{display:'flex',flexDirection:'column',gap:'12px'}} >
        <Typography variant="h1" mx={2} >{userAuth.userInformation.userName !== null ? userAuth.userInformation.userName : 'کاربرگرامی'}</Typography>
        <Box sx={{display:'flex',justyifyContent:'space-between',alignItems:'center',gap:'10px'}} >
        <Typography variant="p" mx={2} >سطح کاربری: سطح اول</Typography>
          <Typography variant='smallText' sx={{ background:'#6A1B9A',color:'#fff',padding:1,cursor:'pointer',textAlign:'center',borderRadius:'30px'}} >ارتقا سطح کاربری</Typography>
        </Box>
</Box>
</Box>
 <Box sx={{ mt: 9, mb: 5, width: "100%" }}>
      <Typography
        variant="h1"
        sx={{ mb: 3}}
        color="text.primary"
      >
        محصولات پر مخاطب
      </Typography>
    {populars !== undefined &&  <Swiper
      spaceBetween={lessThanMd? lessThanSm ? 300 : 200 : 400}
        loop={true}
        slidesPerView={lessThanMd? lessThanSm ? 1 : 2 : 3}
        navigation
        modules={[Navigation]}
      >
        {populars.map((popular,i) => (
          <SwiperSlide key={i} style={{padding:'20px auto',display:'flex', justifyContent: lessThanSm? 'center' : null }} >
            <PopularProductsCard  title={popular.title} id={popular.id} category={popular.ProductType} slug={popular.slug} uaed={popular.UAED}  price={popular.price} >
              <Image width={lessThanMd ? '75px' : '114px'} height='100%' src={popular.logo} alt={popular.alt_title} />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>}
      </Box>


 <Box sx={{ mt: 9, mb: 5, width: "100%" }}>
      <Typography
        variant="h1"
        sx={{ mb: 3}}
        color="text.primary"
      >
    خرید های قبلی شما
      </Typography>
      {populars !== undefined&& <Swiper
      spaceBetween={lessThanMd? lessThanSm ? 300 : 200 : 410}
        loop={true}
        slidesPerView={lessThanMd? lessThanSm ? 1 : 2 : 4}
        navigation
        modules={[Navigation]}
      >
        {populars.map((popular,i) => (
          <SwiperSlide key={i} style={{padding:'20px auto',display:'flex', justifyContent: lessThanSm? 'center' : null }} >
            <PopularProductsCard  title={popular.title} id={popular.id} category={popular.ProductType} slug={popular.slug} uaed={popular.UAED}  price={popular.price} >
              <Image width={lessThanMd ? '75px' : '114px'} height='100%' src={popular.logo} alt={popular.alt_title} />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>}
      </Box>
      <p>lorem1000yj'
        uty][uj;ty][ujyt][ju;
        ygjgh
        jfgj
        gh
        jfgjjk
        ghk
        ghjk
        ghk
        gh
        kgh
        kgh
        key]
      </p>
</Box>)
:
(
  <>
{/* <CircularProgress color='secondary' /> */}
<Box sx={{
      position: "relative",
      display:'flex',
      flexDirection:'column',
      alignItems:'center',
      justifyContent:'center',
      width: "90%",
      height: "100vh",
    }} >
<Image className='violaLoader' width={180} height={180} src='/assets/logo/colorful-logo.svg'  />
    <CircularProgress  color='secondary' />
</Box>
</>
)

    
  
  )
}

export default index