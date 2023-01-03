import React, {useState} from 'react'
import { Container, Box, Button, Typography, Paper, useMediaQuery, useTheme } from '@mui/material';
import Link from 'next/link';
import ViolaLogo from '../public/assets/logo/colorful-logo.svg'
import OtpInput from "react-otp-input";
import axios from 'axios';
import { useLocalStorage } from '../hooks/useLocalStorage';



const Otp = () => {
  const [userTempInfo] = useLocalStorage('userTempInfo')
  const [otpCode, setOtpCode] = useState('')
  // console.log('retrived secret from user: ', userTempInfo)
  const [verification, setVerification] = useState('')
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
  

  const otpHandler = (otpCode) => {
    setOtpCode(otpCode)
     const wordCounter = otpCode.split('');
    //  console.log('user entered otp code: ',userTempInfo)
     if (wordCounter.length === 4) {
//     axios.post("http://127.0.0.1:8000/api/auth/token",{
//     secretToken: userTempInfo,
//     secret:otpCode
// },
// {withCredentials:true}
// )
//         .then(response => {
//           console.table('this is secret: ', response)
//         });

      var data = {
        secretToken:userTempInfo,
        secret:otpCode
      } 

var config = {
  method: 'post',
  url: 'http://127.0.0.1:8000/api/auth/token',
  headers: { 
    'Content-Type': 'application/json'
  },
  data : data
};

axios(config)
.then(function (response) {
  console.log(JSON.stringify(response.data));
})
.catch(function (error) {
  console.log(error);
});

    }
  };

  
  return (
    <Box sx={{position:'relative' ,width:'100%', height:'100vh'}} >
     <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center', height:'100vh'}} >
     <Box sx={{width:{xs:150, sm:150, md:200, lg:300}}} >
        <ViolaLogo />
        </Box>
        <Typography variant='h1' my={3} >
        ویولا، پرداخت آسان ارزی
        </Typography>
        <Paper elevation={1} sx={{width:'100%', height:'40%', display:'flex', flexDirection:'column',alignItems:'center' ,justifyContent:'center'}} >
            <Typography variant='h2' my={3} >
            ورود و ثبت نام
            </Typography>
            <Typography variant='cardHeader' my={3} >
            لطفا کد 6 رقمی پیامک شده را وارد کنید
            </Typography>
            <form style={{direction:'ltr',display:'flex', flexDirection:'column' , justifyContent:'center', alignItems:'center', margin:'15px auto'}} >
            <OtpInput
            numInputs={4}
            separator={<span></span>}
              value={otpCode}
            onChange={otpHandler}
            inputStyle={{
              border:'none',
                borderBottom:'5px solid #747474',
                width:'2rem',
                height:'2rem',
                margin:'auto 3px',
                fontWeight:600,
                fontSize:'1.2rem',
                background:'#fff',
                color:'rgba(173, 173, 173, 0.9)'
            }}
             />
            <Button variant="contained" sx={{
              background:'#FFC23D',
              color:'#3F3F3F',
                mt:'35px',
              ":hover" : {
                background:'green',
                color:'#fff',
              }
            }} >ورود به داشبورد</Button>
            </form>
            <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', gap:'10px', color:'#8F8F8F',my:'15px'}} >
            <Link href='/' >
              <Typography variant='subtitle' >ورود به حساب</Typography>
            </Link>
            /
            <Link href='/' >
              <Typography variant='subtitle' >پشتیبانی</Typography>
            </Link>
            </Box>
        </Paper>
     </Box>
    </Box>
  )
}

export default Otp