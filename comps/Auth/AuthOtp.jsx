import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Button,
  Typography,
  Paper,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Link from "next/link";
import ViolaLogo from "../../public/assets/logo/colorful-logo.svg";
import OtpInput from "react-otp-input";
import { useFormik } from "formik";
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useRouter } from 'next/router';

const AuthOtp = (props) => {
  const [userTempInfo] = useLocalStorage('userTempInfo')
  const [otpCode, setOtpCode] = useState('')
  const [verification, setVerification] = useState('')
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
  const router = useRouter()

  const {initialMinute = 0,initialSeconds = 60} = props;
  const [ minutes, setMinutes ] = useState(initialMinute);
  const [seconds, setSeconds ] =  useState(initialSeconds);

  const otpHandler = (otpCode) => {
    setOtpCode(otpCode)
     const wordCounter = otpCode.split('');
     if (wordCounter.length === 4) {
    axios.post("http://sample.localhost/api/auth/token",{
    secretToken: userTempInfo.token,
    secret:otpCode
},
{
  "Content-Type": "application/json",
  withCredentials:true
}
).then(response => {
          router.push('/userpanel')
        });
    }
  };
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
            ? <Button sx={{mt:4}} variant='contained' >درخواست مجدد رمز</Button>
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
  );
};

export default AuthOtp;
