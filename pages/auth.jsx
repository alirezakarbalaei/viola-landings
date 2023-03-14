import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Box,
  Button,
  Typography,
  Paper,
  useMediaQuery,
  useTheme,
  CircularProgress,
} from "@mui/material";
import Link from "next/link";
import ViolaLogo from "../public/assets/logo/colorful-logo.svg";
import OtpInput from "react-otp-input";
import { useFormik } from "formik";
import IRsvg from "../public/assets/flags/iran.svg";
import { useRouter } from "next/router";
import { useLocalStorage } from "../hooks/useLocalStorage";
import Swal from 'sweetalert2'
import ViolaCard from '../comps/violaObjects/ViolaCard'
import AddCardIcon from '@mui/icons-material/AddCard';


const Auth = () => {
  const router = useRouter()
  const [ vcardId, setVcardId ] = useLocalStorage('__qwsd23aASfd',null)
  const [userTempInfo, setUserTempInfo] = useLocalStorage('userTempInfo',null)
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+98");
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
 const [loading, setLoading] = useState(false)
 const [activatedViolaCard, setActivatedViolaCard] = useState(false)


  const phoneVerificationHandle =  (phoneNumber) => {
    setPhoneNumber(phoneNumber);
    const wordCounter = phoneNumber.split("");
    if(wordCounter[0] == 0){
      setPhoneNumber(null)
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: '<p>شماره تماس خود را بدون صفر و پیش شماره وارد نمایید.</p>',
        showConfirmButton: true,
        confirmButtonText:'تلاش مجدد'
      }); 
    }
    if (wordCounter.length === 10) {
      setLoading(true)
      console.log('test v  card:  ', {
        userId: vcardId ,
        phone: phoneNumber,
        country_code:countryCode
    })
   axios.post('http://sample.localhost/api/auth/register',{
    userId: vcardId ,
    phone: phoneNumber,
    country_code:countryCode
}).then(response => {
  console.log('res from auth page: ', response.data)
  setLoading(false)
          setUserTempInfo({token:response.data.secret,phone:response.data.phone})
    router.push('/otp')
        }).catch(error => alert(error))
    }
  };


  return (
    <Container
      maxWidth="lg"
      sx={{
        my: "70px",
        height: "70vh",
        display: "flex",
        gap: "20px",
        flexDirection: "column",
        alignItems: "center",
        justifyContent:'center'
      }}
    >
        <Paper elevation={1} sx={{p:5,width:'100%', height:'fit-content', display:'flex', flexDirection:'column',alignItems:'center' ,justifyContent:'center'}} >
        <Button variant='contained' sx={{my:2}} onClick={() => setActivatedViolaCard(!activatedViolaCard)} endIcon={<AddCardIcon/>} >{activatedViolaCard ? 'حذف' : 'افزودن'} ویولا کارت</Button>
        { activatedViolaCard ? 
       <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'space-around',gap:'10px'}} >
       <ViolaCard/>
       </Box>
       :
       <Box sx={{width:{ xs: 150, sm: 150, md: 150, lg: 150}}} >
        <ViolaLogo />
        </Box>
        }
      <Typography variant="h1" my={1} >ویولا، پرداخت آسان ارزی</Typography>
      <Box
        elevation={1}
        sx={{
          width: "100%",
          height: "fit-content",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* <Typography variant="h2" my={3}>
          ورود و ثبت نام
        </Typography> */}
        <Typography variant='cardHeader' mt={4} mb={1} >
            جهت ورود و یا ثبت نام شماره تماس خود را وارد کنید.
            </Typography>
        <form
          style={{
            direction: "ltr",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            margin: "15px auto",
          }}
        >
        {loading? 
        <CircularProgress color="secondary" />
          :
          <Box
            sx={{ position: "relative", display: "flex", alignItems: "center" }}
          >
            <Box
              sx={{
                position: "absolute",
                right: "-35px",
                top: 1 / 2,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography variant="p" sx={{fontWeight:500}}>+98</Typography>
              <Box sx={{ position: "relative", overflow: "hidden" }}>
                <IRsvg />
              </Box>
            </Box>
            <OtpInput
              numInputs={10}
              value={phoneNumber}
              onChange={phoneVerificationHandle}
              inputStyle={{
                border:'none',
                  borderBottom:'1px solid #747474',
                  width: "20px",
                  height: "25px",
                  margin: "auto 3px",
                  fontWeight:500,
                  fontSize:'1.2rem',
                  background:'#fff',
                  color:'#333',
                  placeholderTextColor:'#666 !important',
                  outline:'none'
              }}
              style={{color:'#333'}}
         
              shouldAutoFocus={true}
              isInputNum={true}
            />
          </Box>
        }
          {/* <Button
            variant="contained"
            sx={{
              background: "#FFC23D",
              color: "#3F3F3F",
              mt: "35px",
              ":hover": {
                background: "green",
                color: "#fff",
              },
            }}
          >
            دریافت کد ورود
          </Button> */}
        </form>
        
      </Box>
      </Paper>
    </Container>
  );
};

export default Auth;
