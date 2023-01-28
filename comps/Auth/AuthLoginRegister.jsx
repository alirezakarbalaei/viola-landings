import React, {useState, useEffect, useContext} from 'react'
import { Container, Box, Button, Typography, Paper, useMediaQuery, useTheme } from '@mui/material';
import Link from 'next/link';
import ViolaLogo from '../../public/assets/logo/colorful-logo.svg'
import OtpInput from "react-otp-input";
import { useFormik } from 'formik';
import IRsvg from '../../public/assets/flags/iran.svg'
import axios from 'axios'
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useRouter } from 'next/router';
import GiftCardsOrder from '../../context/GiftCardsOrder';


const AuthLoginRegister = (props) => {
  const {giftCardsorder, setGiftCardsOrder} = useContext(GiftCardsOrder)
    const [phoneNumber, setPhoneNumber] = useState('')
    const [countryCode, setCountryCode] = useState("+98");
    const currentBreakPoint = useTheme();
    const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
    const [otpPage, setOtpPage] = useState(false)
    const [ userTempInfo, setUserTempInfo ] = useLocalStorage('userTempInfo',null)
    const [otpCode, setOtpCode] = useState('')
    const [verification, setVerification] = useState('')
    const router = useRouter()
    const {initialMinute = 0,initialSeconds = 60} = props;
    const [ minutes, setMinutes ] = useState(initialMinute);
    const [seconds, setSeconds ] =  useState(initialSeconds);
  
    const otpHandler = (otpCode) => {
      console.log('this is userTempInfo in modal: ', userTempInfo)
      setOtpCode(otpCode)
       const wordCounter = otpCode.split('');
       if (wordCounter.length === 4) {
      axios.post('http://sample.localhost/api/auth/token',{
      secretToken: userTempInfo.token,
      secret:otpCode
  }
  ).then(response => {
    if(response.data.success === true && response.data.phoneVerify === true){
     console.log('gift cards order collected data: ',giftCardsorder)
    }
          });
      }
    };
  
    const phoneVerificationHandle = async (phoneNumber) => {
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
        const res = await axios.post(`http://sample.localhost/api/auth/register`,{
          phone: phoneNumber,
          country_code:countryCode
        })
        console.log('this res is from login register auth: ',res.data)
        setUserTempInfo({token:res.data.secret,phone:res.data.phone})
            setOtpPage(true) 
          
      }
    };


    const sendOtpAgain = async () => {
      console.log('this result is from send code again in otp: ',userTempInfo)
      const res = await axios.post('http://sample.localhost/api/auth/send-code-again',{
        secretToken : userTempInfo.token
      })
      console.log('send code again response :',res)
      setSeconds(60)
    }

    useEffect(()=>{
      let myInterval = setInterval(() => {
              if (seconds > 0) {
                  setSeconds(seconds - 1);
              }
              if (seconds === 0) {
                  if (minutes === 0) {
                      clearInterval(myInterval)
                  } else {
                      setMinutes(minutes - 1);
                      setSeconds(59);
                  }
              } 
          }, 1000)
          return ()=> {
              clearInterval(myInterval);
            };
      });

  return (
    <>
   { otpPage ? 
    
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "70%",
      }}
    >
      <Box sx={{ width: { xs: 150, sm: 150, md: 150, lg: 150 } }}>
        <ViolaLogo />
      </Box>
      <Typography variant="h1" my={3}>
        ویولا، پرداخت آسان ارزی
      </Typography>
      <Box
        sx={{
          width: "100%",
          height: "40%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="h2" my={3}>
          ورود و ثبت نام
        </Typography>
        <Typography variant="cardHeader" my={3}>
          لطفا کد 6 رقمی پیامک شده را وارد کنید
        </Typography>
        <form style={{direction:'ltr',display:'flex', flexDirection:'column' , justifyContent:'center', alignItems:'center'}} >
            <OtpInput
            numInputs={4}
              value={otpCode}
            onChange={otpHandler}
            inputStyle={{
              border:'none',
                borderBottom:'1px solid #747474',
                width: "20px",
                height: "25px",
                margin: "auto 3px",
                fontWeight:600,
                fontSize:'1.2rem',
                background:'#fff',
                color:'rgba(173, 173, 173, 0.9)',
                outline:'none',
            }}
            shouldAutoFocus={true}
              isInputNum={true}
             />
            
            
     { minutes === 0 && seconds === 0
            ? <Button sx={{mt:4}} variant='contained' onClick={sendOtpAgain} >درخواست مجدد رمز</Button>
            :<Box sx={{mt:4}} className='otpTimer'> <p className='otpText'> {minutes}:{seconds < 10 ?  `0${seconds}` : seconds}</p></Box>
        }
            
            
            </form>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            color: "#8F8F8F",
            my: "15px",
          }}
        >
          <Link href="/">
            <Typography variant="subtitle">ورود به حساب</Typography>
          </Link>
          /
          <Link href="/">
            <Typography variant="subtitle">پشتیبانی</Typography>
          </Link>
        </Box>
      </Box>
    </Box>
    :
    <Box
    sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "70%",
      }}
    >
            <Box sx={{width:{ xs: 150, sm: 150, md: 150, lg: 150}}} >
        <ViolaLogo />
        </Box>
        <Typography variant='h1' >
        ویولا، پرداخت آسان ارزی
        </Typography>
        <Box sx={{width:'100%', height:'40%', display:'flex', flexDirection:'column',alignItems:'center' ,justifyContent:'center'}} >
            <Typography variant='h2' my={3} >
            ورود و ثبت نام
            </Typography>
            <Typography variant='cardHeader' my={3} >
            لطفا کد 6 رقمی پیامک شده را وارد کنید
            </Typography>
            <form style={{direction:'ltr',display:'flex', flexDirection:'column' , justifyContent:'center', alignItems:'center', margin:'15px auto'}} >
            <Box sx={{position:'relative',display:'flex',alignItems:'center'}} >
            <Box sx={{position:'absolute',right:'-35px',top:1/2,display:'flex',flexDirection:'column'}} >
            <Typography variant='h2' >+98</Typography>
            <Box sx={{position:'relative', overflow:'hidden'}} >
            <IRsvg />
            </Box>
            </Box>
            <OtpInput
              numInputs={10}
              value={phoneNumber}
              onChange={phoneVerificationHandle}
              inputStyle={{
                border: "none",
                borderBottom: "1px solid #747474",
                width: "15px",
                height: "30px",
                margin: "auto 3px",
                fontWeight: 600,
                fontSize: "1.2rem",
                background: "#fff",
                color: "rgba(173, 173, 173, 0.9)",
                outline:'none'
              }}
         
              shouldAutoFocus={true}
              isInputNum={true}
            />
            </Box>
            {/* <Button variant="contained" sx={{
              background:'#FFC23D',
              color:'#3F3F3F',
                mt:'35px',
              ":hover" : {
                background:'green',
                color:'#fff',
              }
            }} >دریافت کد ورود</Button> */}
            </form>
            <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', gap:'10px', color:'#8F8F8F',my:'15px'}} >
            <Link href='/' >
              <Typography variant='subtitle' >ثبت نام</Typography>
            </Link>
            /
            <Link href='/' >
              <Typography variant='subtitle' >پشتیبانی</Typography>
            </Link>
            </Box>
        </Box>
    </Box>}
    </>
  )
}

export default AuthLoginRegister