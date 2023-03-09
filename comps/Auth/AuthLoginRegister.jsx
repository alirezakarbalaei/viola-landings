import React, {useState, useEffect, useContext, useMemo} from 'react'
import { Container, Box, Button, Typography, Paper, useMediaQuery, useTheme, CircularProgress } from '@mui/material';
import Link from 'next/link';
import ViolaLogo from '../../public/assets/logo/colorful-logo.svg'
import OtpInput from "react-otp-input";
import { useFormik } from 'formik';
import IRsvg from '../../public/assets/flags/iran.svg'
import axios from 'axios'
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useRouter } from 'next/router';
import GiftCardsOrder from '../../context/GiftCardsOrder';
import Swal from 'sweetalert2'
import useAuth from '../../hooks/useAuth';
import AuthContext from '../../context/AuthContext';
import ViolaCard from '../violaObjects/ViolaCard'
import AddCardIcon from '@mui/icons-material/AddCard';


const AuthLoginRegister = (props) => {
  const {userAuth, setUserAuth } = useContext(AuthContext)
  const [ vcardId, setVcardId ] = useLocalStorage('__qwsd23aASfd',null)
  const {authRefetch} = useAuth()
    const {giftCardsorder, setGiftCardsOrder} = useContext(GiftCardsOrder)
    const [phoneNumber, setPhoneNumber] = useState('')
    const [countryCode, setCountryCode] = useState("+98");
    const currentBreakPoint = useTheme();
    const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
    const [otpPage, setOtpPage] = useState(false)
    const [ userTempInfo, setUserTempInfo ] = useLocalStorage('userTempInfo',null)
    // below field temporary set a var from entered viola card response from api to localstorage the value should be delete after register or login with number
    const [otpCode, setOtpCode] = useState('')
    const [verification, setVerification] = useState('')
    const router = useRouter()
    const {initialMinute = 0,initialSeconds = 60} = props;
    const [ minutes, setMinutes ] = useState(initialMinute);
    const [seconds, setSeconds ] =  useState(initialSeconds);
    const [otpLoader, setOtpLoader] = useState(false)
    const [registerLoader, setRegisterLoader] = useState(false)
    const [activatedViolaCard, setActivatedViolaCard] = useState(false)


    const otpHandler = (otpCode) => {
      console.log('this is collected value: ',props.collectedValue)
      setOtpCode(otpCode)
       const wordCounter = otpCode.split('');
       if (wordCounter.length === 4) {
    setOtpLoader(true)
      axios.post('http://sample.localhost/api/auth/token',{
      secretToken: userTempInfo.token,
      secret:otpCode
  }
  ).then(response => {
    authRefetch()
    setOtpLoader(false)

    
  console.log('product object: ',props.productObject)
 
   if(response.data.data.nationalcode_verify === 1 && response.data.success === true && response.data.phoneVerify === true && props.countryCode !== undefined && props.selectedAmount ){ 
      // props.setOpen(false);
        props.setAddToCartLoader(true);
        axios
          .post("http://sample.localhost/api/product/addOrderRequest", {
            productName: props.productName,
            countryName: props.flag.countryName,
            unit: props.flag.unit,
            amount: props.selectedAmount,
            description: props.userInfo.description,
            note: props.userInfo.note,
            body: {},
          })
          .then((response) => {
            axios
              .post("http://sample.localhost/api/product/complete/order", {
                orderResultId: response.data.data.body.request.ID,
                gateway: "vandar",
              })
              .then((response) => {
                props.setAddToCartLoader(false);
                window.location.replace(response.data.URL);
              });
          })
          .then((error) =>
            console.log("error logged when calling add order api: ", error)
          );
      
    
      
    }
    else if(response.data.data.nationalcode_verify === 1 && response.data.success === true && response.data.phoneVerify === true && props.accFormik.productPrice !== undefined){
      props.setOpen(false);
        props.setAddToCartLoader(true);
        axios
          .post("http://sample.localhost/api/product/addOrderRequest", {
            productName: props.productName,
          countryName: "آمریکا",
          unit: props.accFormik.payUnit,
          amount: parseInt(props.accFormik.productPrice),
          description: props.userInfo.description,
          note: props.userInfo.note,
          body: {
           userSiteId: props.accFormik.userSiteId,
           userSitePassword: props.accFormik.userSitePassword,
           loginAddress: props.accFormik.loginAddress,
         }})
          .then((response) => {
            axios
              .post("http://sample.localhost/api/product/complete/order", {
                orderResultId: response.data.data.body.request.ID,
                gateway: "vandar",
              })
              .then((response) => {
                props.setAddToCartLoader(false);
                window.location.replace(response.data.URL);
              });
          })
          .then((error) =>
            console.log("error logged when calling add order api: ", error)
          );
    } //bellow code is for tether exchange
    else if(response.data.data.nationalcode_verify === 1 && response.data.success === true && response.data.phoneVerify === true && props.productObject.amount !== 0 && props.productObject.body.transmissionNetwork){
      props.setOpen(false);
        props.setAddToCartLoader(true);
        axios
          .post("http://sample.localhost/api/product/addOrderRequest", props.productObject)
          .then((response) => {
            axios
              .post("http://sample.localhost/api/product/complete/order", {
                orderResultId: response.data.data.body.request.ID,
                gateway: "vandar",
              })
              .then((response) => {
                props.setAddToCartLoader(false);
                window.location.replace(response.data.URL);
              });
          })
          .then((error) =>
            console.log("error logged when calling add order api: ", error)
          );
    }

          });
      }
    };
  
    const phoneVerificationHandle = (phoneNumber) => {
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
        setRegisterLoader(true)
          axios.post(`http://sample.localhost/api/auth/register`,{
          userId: vcardId !== null ? vcardId : null,
          phone: phoneNumber,
          country_code:countryCode
        }).then(res => {
          setVcardId(null)
          console.log('grab otp: ', res.data)
          setRegisterLoader(false)
          setUserTempInfo({token:res.data.secret,phone:res.data.phone})
              setOtpPage(true) 
        })
          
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
        <Typography variant="cardHeader" my={3}>
           کد 4 رقمی پیامک شده را وارد کنید
        </Typography>
        <form style={{direction:'ltr',display:'flex', flexDirection:'column' , justifyContent:'center', alignItems:'center'}} >
           {otpLoader ?
          <CircularProgress color='secondary'  />
           :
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
                fontWeight:300,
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
           }
            
            
     { minutes === 0 && seconds === 0
            ? <Button sx={{mt:4, background:'#99d98c'}} variant='contained' onClick={sendOtpAgain} >درخواست مجدد رمز</Button>
            :<Box sx={{mt:4}} className='otpTimer'> <p className='otpText'> {minutes}:{seconds < 10 ?  `0${seconds}` : seconds}</p></Box>
        }
            
            
            </form>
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
        <Typography variant='h1' my={1} >
        ویولا، پرداخت آسان ارزی
        </Typography>
        <Box sx={{width:'100%', height:'40%', display:'flex', flexDirection:'column',alignItems:'center' ,justifyContent:'center'}} >
            {/* <Typography variant='cardHeader' mt={5} mb={1} >
            ورود یا ثبت نام
            </Typography> */}
            <Typography variant='cardHeader' mt={4} mb={1} >
            جهت ورود و یا ثبت نام شماره تماس خود را وارد کنید.
            </Typography>
            <form style={{direction:'ltr',display:'flex', flexDirection:'column' , justifyContent:'center', alignItems:'center', margin:'15px auto'}} >
          
            {registerLoader ?
            <CircularProgress color='secondary' />
              :
            <Box sx={{position:'relative',display:'flex',alignItems:'center'}} >
            <Box sx={{position:'absolute',right:'-35px',top:1/2,display:'flex',flexDirection:'column'}} >
            <Typography variant='p' sx={{fontWeight:500}} >+98</Typography>
            <Box sx={{position:'relative', overflow:'hidden'}} >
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
                  fontWeight:300,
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
            </Box>
            }
            </form>
        </Box>
    </Box>}
    </>
  )
}

export default AuthLoginRegister