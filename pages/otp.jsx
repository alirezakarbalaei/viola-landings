import React, {useState, useEffect} from 'react'
import { Container, Box, Button, Typography, Paper, useMediaQuery, useTheme, CircularProgress } from '@mui/material';
import Link from 'next/link';
import ViolaLogo from '../public/assets/logo/colorful-logo.svg'
import OtpInput from "react-otp-input";
import axios from 'axios';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useRouter } from 'next/router';



const Otp = (props) => {
  const [userTempInfo] = useLocalStorage('userTempInfo')
  const [otpCode, setOtpCode] = useState('')
  const [verification, setVerification] = useState('')
 const [loading, setLoading] = useState(false)
  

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
      setLoading(true)
    axios.post('http://sample.localhost/api/auth/token',{
    secretToken: userTempInfo.token,
    secret:otpCode
},
{
  "Content-Type": "application/json",
  withCredentials:true
}
).then(response => {
  setLoading(false)
          router.push('/userpanel')
        });
    }
  };


  const sendOtpAgain = async () => {
    const res = await axios.post('http://sample.localhost/api/auth/send-code-again',{
      secretToken : userTempInfo.token
    })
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
    <Container
      maxWidth="lg"
      sx={{
        my: "70px",
        height: "100vh",
        display: "flex",
        gap: "20px",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
    
        <Paper elevation={1} sx={{p:5,width:'100%', height:'fit-content', display:'flex', flexDirection:'column',alignItems:'center' ,justifyContent:'center'}} >
     <Box sx={{width:{xs:150, sm:150, md:200, lg:300}}} >
        <ViolaLogo />
        </Box>
        <Typography variant='h1' my={3} >
        ویولا، پرداخت آسان ارزی
        </Typography>
            <Typography variant='h2' my={3} >
             پسورد یک مرحله ای
            </Typography>
            <Typography variant='cardHeader' my={3} >
            لطفا کد 4 رقمی پیامک شده را وارد کنید
            </Typography>
            {
              loading ? 
              <CircularProgress color='secondary' />
                :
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
                fontWeight:500,
                fontSize:'1.2rem',
                background:'#fff',
                color:'#333 !important',
                placeholderTextColor:'#666 !important',

                outline:'none !important',
            }}
            style={{color:'red !important',placeholderTextColor:'#666 !important', outline:'none !important'}}
            shouldAutoFocus={true}
              isInputNum={true}
             />
            
            
     { minutes === 0 && seconds === 0
            ? <Button sx={{mt:4, background:'#99d98c'}} variant='contained' onClick={sendOtpAgain} >درخواست مجدد رمز</Button>
            :<Box sx={{mt:4}} className='otpTimer'> <p className='otpText'> {minutes}:{seconds < 10 ?  `0${seconds}` : seconds}</p></Box>
        }
            
            
            </form>
            }
            {/* <Box sx={{position:'relative',zIndex:100,display:'flex', justifyContent:'center', alignItems:'center', gap:'10px', color:'#8F8F8F',my:'15px'}} >
            <Link href='/' >
              <Typography variant='subtitle' >ورود به حساب</Typography>
            </Link>
            /
            <Link href='/' >
              <Typography variant='subtitle' >پشتیبانی</Typography>
            </Link>
            </Box> */}
        </Paper>
    </Container>
  )
}

export default Otp