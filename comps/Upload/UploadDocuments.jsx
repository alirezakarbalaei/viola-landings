import React, { useState } from "react";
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
  useMediaQuery
} from "@mui/material";
import PropTypes from "prop-types";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import axios from 'axios'





// this filed used multiple times in this component
const AuthField = ({label,width,activeStep,...props}) => {
  const [value, setValue] = useState("");
  const wordCounter = value.split('')

  const handleFieldValue = async (e) => {
    console.log('value field: ', value)
    console.log('active step: ', activeStep)
    setValue(e.target.value)
    if(activeStep === 0 && wordCounter.length === 10){
      alert('adasf')
      console.log('counted numbers:', wordCounter.length)
      console.log('value is: ',value)
      console.log(typeof value)
      await axios.post('http://sample.localhost/api/panel/get-nationalCode',{
        national_code:value
      }).then(res => console.log('this response is for submited national code: ',res))
    }
}

  return (
    <TextField
    {...props}
    textAlign='center'
      value={value}
      onChange={(e,value,activeStep) => handleFieldValue(e,value, activeStep)}
      sx={{background:'#F1F2F2',direction:'rtl',width:{width},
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
  );
};




const NationalCode = (props) => {
  const { nationalCode, activeStep } = props;
  console.log('in national code value: ',props.value)
  return (
    <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'20px'}} my={4} >
      <Typography variant="body2">علی عزیر، احراز هویت رو فقط توی ۳ مرحله تکمیل کن.</Typography>
      <Typography variant='subtitle' >کد ملی خود را بدون فاصله وارد کنید</Typography>
      <AuthField activeStep={activeStep} width='80%' placeholder='مثال: ۰۰۳۱۸۸۵۵۴۴۳۳' />
    </Box>
  );
};

NationalCode.PropTypes = {
  nationalCode: PropTypes.string,
  activeStep: PropTypes.string
};

// const DiscountCode = (props) => {
// const { discountCode } = props;
//   return(
//     <Box
//     sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'20px'}} my={4}
//     >
//       <Typography variant='subtitle'>کد تخفیف</Typography>

//        <AuthField width='80%' placeholder='Hg65#1_' />
//     </Box>
//   )
// }

// DiscountCode.PropTypes = {
//   discountCode: PropTypes.string,
// }


// auth with user picture and national card picture
const PictureAuth = (props) => {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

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
          <Button variant="outlined" sx={{maxHeight:'40px',width:'auto'}} >
          بارگذاری عکس کارت ملی
          </Button>
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6} sx={{display:'flex',justifyContent:'center',alignItems:'center', gap:'20px'}} >
        <Button variant="outlined" sx={{maxHeight:'40px',width:'auto'}} >
        بارگذاری رضایت‌نامه
        </Button>
        </Grid>
        </Grid>
      </Grid>
  )
}

// get the user payment card number

const CardNumber = (props) => {
  const {cardnumber} = props
  return (
    <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'20px',width:'100%'}} my={4} >
      <Typography variant="body2">
      مرحله آخر احراز هویت
      </Typography>
      <Typography variant='subtitle' >
      شماره کارت خود را وارد کنید.
      </Typography>
      <AuthField width='70%' placeholder='۵۰۲۲  ۲۹۱۰  ۳۰۳۱  ۴۰۴۱' />
    </Box>
  )
}

CardNumber.PropTypes = {
  cardnumber : PropTypes.string,
}

const UploadDocuments = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [getNationalCode, setNationalCode] = useState('')
  const nextStep = (currentStep) => {
    if (activeStep < 3) setActiveStep((currentStep) => currentStep + 1);
    if(activeStep == 2) handleSweetAlert()
  };

  const previousStep = (currentStep) => {
    if (activeStep != 0) setActiveStep((currentStep) => currentStep - 1);
  };

const handleSweetAlert = () => {  
    Swal.fire({
  position: 'center',
  icon: 'success',
  title: 'احراز هویت شما با موفقیت انجام شد.',
  showConfirmButton: true,
  confirmButtonText:'پنل کاربری'
});  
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
      {activeStep == 0 && <NationalCode activeStep={activeStep} />}
      {activeStep == 1 && <PictureAuth/>}
      {activeStep == 2 && <CardNumber value={value} />}
      {activeStep == 3 && <p>write your conditions</p>}

      </Box>
      <Box sx={{display:'flex',width:'100%',justifyContent:'center'}}>
      <Button onClick={() => previousStep()} variant="outlined">
      مرحله قبلی
      </Button>
      <Button  sx={{background:'#FFC23D', color:'#231F20', borderRadius:'15px', ':hover':{
        background:'purple',color:'#fff'
      }}} onClick={() => {nextStep(); onSubmit();}} variant="outlined">
      مرحله بعد
      </Button>
      </Box>
    </Box>
  );
};

export default UploadDocuments
