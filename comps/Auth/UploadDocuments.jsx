import React, { useState,useContext, useEffect } from "react";
import {
  Box,
  Grid,
  Button,
  Typography,
  Stepper,
  Step,
  StepLabel,
  TextField,
  useTheme,
  useMediaQuery,
  Stack
} from "@mui/material";
import PropTypes from "prop-types";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import axios from 'axios'
import useAuth from "../../hooks/useAuth";
import GiftCardsOrder from "../../context/GiftCardsOrder";
import { useAxios } from "../../hooks/useAxios";
import CircularProgress from '@mui/material/CircularProgress';









const NationalCode = ({activeStep, nextStep}) => {
  const [loading, setLoading] = useState(false)
  const [getNationalCode, setNationalCode] = useState('')
  const [wordLength, setWordLength] = useState()



  const nationalCodeHandler = async (e) => {
 
    setNationalCode(e.target.value)
    const wordCounter = getNationalCode.split('')
    // we should get 10 numbers
    console.log('length: ', wordCounter)
    // we use +1 because length counts from 1 instead of 0 index
    if(getNationalCode.length + 1 == 10 ){
      setLoading(true)
      const res = await axios.post('http://sample.localhost/api/panel/get-nationalCode',{
        'national_code':getNationalCode
      })
      if(res.data.code === 0){
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'کد ملی ثبت شد!',
          timer:'1000',
          showConfirmButton:false
        }); 
        setLoading(false)
        nextStep()
      }else{
        setLoading(false)
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: 'دوباره سعی کنید',
          showConfirmButton: true,
        });  
      }
     console.log('this is response code: ',res.data.code) 
     console.log('this is response data: ',res.data) 
    }
  }

  useEffect(() => {
    console.log('national field: ', getNationalCode)
    console.log('national code type: ', typeof getNationalCode)
  },[getNationalCode])

  return (loading? 
  <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'20px'}} my={4} >
  <CircularProgress color="secondary" />
</Box>
 : 
 <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'20px'}} my={4} >
      <Typography variant="body2">علی عزیر، احراز هویت رو فقط توی ۳ مرحله تکمیل کن.</Typography>
      <Typography variant='subtitle' >کد ملی خود را بدون فاصله وارد کنید</Typography>
      <TextField
      placeholder='مثال: ۰۰۳۱۸۸۵۵۴۴۳۳'
      activeStep={activeStep}
    textAlign='center'
    getNationalCode={getNationalCode}
    onChange={(e) => nationalCodeHandler(e)}
      sx={{background:'#F1F2F2',direction:'rtl',width:'80%',
      "& .MuiInputBase-input,& .MuiOutlinedInput-input": {
          textAlign:'center'
      },
      "& .MuiInputLabel-outlined" : {
        textAlign:'center',
        color:'red',
        left:0,
        right:0
      }
      }}
    />
    </Box>)
};

// auth with user picture and national card picture
const PictureAuth = ({}) => {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));





  const handleNationalCardPic = (e) => {
    console.log('image object for nationalCard: ', e.target.files)
    setNationalCardPic(e.target.files[0])
    handleApi(nationalCardPic, consentPic)
  }

  const handleConsentPic = (e) => {
    console.log('image object for consentPic: ', e.target.files)
    setConsentPic(e.target.files[0])
    handleApi(nationalCardPic, consentPic)
  }



  const handleApi = (nationalCardPic, consentPic) => {
      const formData = new FormData()
        formData.append('nationalCodeImage',nationalCardPic)
        formData.append('avatar',consentPic)
        axios.post('http://sample.localhost/api/panel/upload-document',
         { "Content-Type": "application/json" }
        ,formData).then((res) => {
          console.log('res in api',res)
        })
  }

  return (
      <Grid container maxWidth='md' my={3} spacing={2} sx={{fontSize:lessThanMd ? '12px' : 'inherit' }} >
        <Grid item xs={12} sm={12} md={4} lg={4} sx={{display:'flex', justifyContent:'center', alignItems:'center',p:1}} >
          <Box sx={{width:'100px', height:'100px', background:'#D9D9D9',display:'flex',justifyContent:'center',alignItems:'center'}}>
            <Typography variant='body2' >عکس تست</Typography>
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={8} lg={8} >
        <Typography variant="body2" >
        برای این مرحله اول باید متن زیر رو روی کاغذ بنویسی و مشابه تصویر از خودت  به همراه کارت ملی سلفی بگیری و برای آپلود کنی.
        </Typography>
        </Grid>
        <Grid item sx={{position:'relative',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center', width:'100%'}} > 
          <Box sx={{background:'#F1F2F2',width:'60%', height:'auto',borderRadius:'15px', p:3, display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}} >
          <Typography variant='body2' sx={{height:'auto', fontSize:lessThanMd ? '12px' : 'inherit'}} >
          اینجانب علی‌رضایی این رضایت نامه را جهت تست لورم ایپسوم برای مجموعه ویولا نوشته و این متن لورم ایپسوم است.
          </Typography>
          <Box sx={{display:'flex',justifyContent:'center', alignItems:'center',gap:'60px',width:'100%',m:2}} >
            <Typography variant='body2'  >تاریخ</Typography>
            <Typography variant='body2'  >امضا</Typography>
          </Box>
          </Box>
        </Grid>
        <Grid container my={3} spacing={2} >
        <Grid item xs={12} >
            <Typography variant='body2' sx={{textAlign:'center'}} >
              بارگذاری فایل ها
            </Typography>
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6} sx={{display:'flex',justifyContent:'center',alignItems:'center', gap:'20px'}} >
          {/* <Typography variant='body2' >
          بارگذاری عکس کارت ملی
          </Typography> */}
          <Button variant="outlined" component="label" sx={{maxHeight:'40px',width:'auto'}} >
          بارگذاری عکس کارت ملی
          <input
          onChange={e => handleNationalCardPic(e)}
          type="file"
          name="nationalCodeImage"
          hidden
          />
          </Button>
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6} sx={{display:'flex',justifyContent:'center',alignItems:'center', gap:'20px'}} >
        <Button variant="outlined" component="label" sx={{maxHeight:'40px',width:'auto'}} >
        بارگذاری رضایت‌نامه
        <input
        onChange={e => handleConsentPic(e)}
    type="file"
    name="avatar"
    hidden
  />
        </Button>
        </Grid>
        </Grid>
      </Grid>
  )
}

// get the user payment card number

const CardNumber = ({activeStep, nextStep,setCardNumber, getCardNumber}) => {
  return (
    <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'20px',width:'100%'}} my={4} >
      <Typography variant="body2">
      مرحله آخر احراز هویت
      </Typography>
      <Typography variant='subtitle' >
      شماره کارت خود را وارد کنید.
      </Typography>
      <TextField
      placeholder='۵۰۲۲  ۲۹۱۰  ۳۰۳۱  ۴۰۴۱'
      activeStep={activeStep}
    textAlign='center'
      getCardNumber={getCardNumber}
      onChange={(e,value,activeStep) => handleFieldValue(e,value, activeStep)}
      sx={{background:'#F1F2F2',direction:'rtl',width:'80%',
      "& .MuiInputBase-input,& .MuiOutlinedInput-input": {
          textAlign:'center'
      },
      "& .MuiInputLabel-outlined" : {
        textAlign:'center',
        color:'red',
        left:0,
        right:0
      }
      }}
    />
    </Box>
  )
}

const UploadDocuments = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [getCardNumber, setCardNumber] = useState('')
  const {authenticated, authLvl} = useAuth()
  const { giftCardsOrder, setGiftCardsOrder } = useContext(GiftCardsOrder)
  const [nationalCardPic, setNationalCardPic] = useState(null)
  const [consentPic, setConsentPic] = useState(null)

  const nextStep = (currentStep) => {
    if (activeStep < 3) setActiveStep((currentStep) => currentStep + 1);
    if(activeStep == 2) handleSweetAlert()
    if(activeStep === 0){
     
    }
  };

  const previousStep = (currentStep) => {
    if (activeStep != 0) setActiveStep((currentStep) => currentStep - 1);
  };

  const handleNationalCode = async (e) => {
    try {
      setLoading(true)
      setValue(e.target.value)
         const res = await axios.post('http://sample.localhost/api/panel/get-nationalCode',{
          national_code:value
        })
          switch(res.data.code){
            case 0:
            props.nextStep()
            break
            case 2009:
             return console.log('national code is exists')
              case 1052:
                return console.log('national code is not match')
              case 1094:
                return console.log('finotech api error')
              default:
               return console.log('somthing went wrong out of our errors list')
          }
    }catch(err){
      console.log('')
    }finally{
      setLoading(false)
    }
  }

const handleSweetAlert = () => {  
    Swal.fire({
  position: 'center',
  icon: 'success',
  title: 'احراز هویت شما با موفقیت انجام شد.',
  showConfirmButton: true,
  confirmButtonText:'پنل کاربری'
});  
  }  

  const handleSubmit = () => {
    console.log('giftCardsOrder Context values: ', giftCardsOrder)
    console.log('active step is: ', activeStep)
  }

  return (
    <Box sx={{width:'100%'}} >
      <Stepper activeStep={activeStep} >
        <Step>
          <StepLabel>کد ملی</StepLabel>
        </Step>
        <Step>
          <StepLabel>آپلود عکس</StepLabel>
        </Step>
        <Step>
          <StepLabel>شماره کارت</StepLabel>
        </Step>
      </Stepper>
      <Box sx={{display:'flex',justifyContent:'center', alignItems:'center'}} >
      {activeStep == 0 && <NationalCode activeStep={activeStep} nextStep={nextStep}  />}
      {activeStep == 1 && <PictureAuth 
nationalCardPic={nationalCardPic}
setNationalCardPic={setNationalCardPic}
consentPic={consentPic}
setConsentPic={setConsentPic}
      />}
      {activeStep == 2 && <CardNumber activeStep={activeStep} nextStep={nextStep} getCardNumber={getCardNumber} setCardNumber={setCardNumber} />}
      {activeStep == 3 && <p>write your conditions</p>}

      </Box>
      <Box sx={{display:'flex',width:'100%',justifyContent:'center'}}>
      <Button onClick={() => previousStep()} variant="outlined">
      مرحله قبلی
      </Button>
      <Button  sx={{background:'#FFC23D', color:'#231F20', borderRadius:'15px', ':hover':{
        background:'purple',color:'#fff'
      }}} onClick={() => {nextStep(); handleSubmit();}} variant="outlined">
      مرحله بعد
      </Button>
      </Box>
    </Box>
  );
};

export default UploadDocuments
