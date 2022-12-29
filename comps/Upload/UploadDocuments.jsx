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
} from "@mui/material";
import PropTypes from "prop-types";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'





// this filed used multiple times in thois component
const AuthField = ({label,width,...props}) => {
  const [value, setValue] = useState("");

  const handleFieldValue = (e, value) => {
    setValue(e.target.value);
  };
  console.log(value);

  return (
    <TextField
    {...props}
    textAlign='center'
      value={value}
      onChange={(e) => handleFieldValue(e)}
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
  const { nationalCode } = props;
  return (
    <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'20px'}} my={4} >
      <Typography variant="cardDetail">علی عزیر، احراز هویت رو فقط توی ۳ مرحله تکمیل کن.</Typography>
      <Typography variant='subtitle' >کد ملی خود را بدون فاصله وارد کنید</Typography>
      <AuthField width='300px' placeholder='مثال: ۰۰۳۱۸۸۵۵۴۴۳۳' />
    </Box>
  );
};

NationalCode.PropTypes = {
  nationalCode: PropTypes.string,
};




// auth with user picture and national card picture
const PictureAuth = (props) => {
  return (
      <Grid container maxWidth='md' my={3} spacing={2} >
        <Grid item xs={12} sm={12} md={4} lg={4} sx={{display:'flex', justifyContent:'center', alignItems:'center',p:1}} >
          <Box sx={{width:'90%', height:'200px', background:'#D9D9D9',display:'flex',justifyContent:'center',alignItems:'center'}}>
            <Typography variant='h2' >عکس تست</Typography>
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={8} lg={8} >
        <Typography variant="cardDetail" >
        برای این مرحله اول باید متن زیر رو روی کاغذ بنویسی و مشابه تصویر از خودت  به همراه کارت ملی سلفی بگیری و برای آپلود کنی.
        </Typography>
        </Grid>
        <Grid item sx={{position:'relative',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center', width:'100%'}} > 
          <Box sx={{background:'#F1F2F2',width:'60%', height:'191px',borderRadius:'15px', p:3, display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}} >
          <Typography variant='cardDetail' sx={{height:'80px'}} >
          اینجانب علی‌رضایی این رضایت نامه را جهت تست لورم ایپسوم برای مجموعه ویولا نوشته و این متن لورم ایپسوم است.
          </Typography>
          <Box sx={{display:'flex',justifyContent:'center', alignItems:'center',gap:'60px',width:'100%'}} >
            <Typography variant='cardDetail' >تاریخ</Typography>
            <Typography variant='cardDetail' >امضا</Typography>
          </Box>
          </Box>
        </Grid>
        <Grid container my={3} >
        <Grid item xs={12} sm={12} md={6} lg={6} sx={{display:'flex',justifyContent:'center',alignItems:'center', gap:'20px'}} >
          <Typography variant='cardDetail' >
          بارگذاری عکس کارت ملی
          </Typography>
          <Button variant="outlined" >
          انتخاب فایل
          </Button>
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6} sx={{display:'flex',justifyContent:'center',alignItems:'center', gap:'20px'}} >
          <Typography variant="cardDetail" >بارگذاری رضایت‌نامه</Typography>
        <Button variant="outlined" >
        انتخاب فایل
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
      <Typography variant="cardDetail">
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
      {activeStep == 0 && <NationalCode />}
      {activeStep == 1 && <PictureAuth/>}
      {activeStep == 2 && <CardNumber/>}
      {activeStep == 3 && <p>write your conditions</p>}

      </Box>
      <Box sx={{display:'flex',width:'100%',justifyContent:'center'}}>
      {/* <Button onClick={() => previousStep()} variant="outlined">
      مرحله قبلی
      </Button> */}
      <Button sx={{background:'#FFC23D', color:'#231F20', borderRadius:'15px', ':hover':{
        background:'purple',color:'#fff'
      }}} onClick={() => nextStep()} variant="outlined">
      مرحله بعد
      </Button>
      </Box>
    </Box>
  );
};

export default UploadDocuments;
