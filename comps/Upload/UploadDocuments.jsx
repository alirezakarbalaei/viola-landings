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

const AuthField = ({label}) => {
  const [value, setValue] = useState("");

  const handleFieldValue = (e, value) => {
    setValue(e.target.value);
  };
  console.log(value);

  return (
    <TextField
      value={value}
      onChange={(e) => handleFieldValue(e)}
      sx={{background:'#F1F2F2',direction:'rtl'}}
      label={label}
    />
  );
};

const NationalCode = (props) => {
  const { nationalCode } = props;

  return (
    <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center', alignItems:'center', gap:'13px'}} my={4} >
      <Typography variant="cardDetail">علی عزیر، احراز هویت رو فقط توی ۳ مرحله تکمیل کن.</Typography>
      <Typography variant='subtitle' >کد ملی خود را بدون فاصله وارد کنید</Typography>
      <AuthField label='مثال: ۰۰۳۱۸۸۵۵۴۴۳۳' />
    </Box>
  );
};

NationalCode.PropTypes = {
  nationalCode: PropTypes.string,
};

const UploadDocuments = () => {
  const [activeStep, setActiveStep] = useState(0);

  const nextStep = (currentStep) => {
    if (activeStep < 3) setActiveStep((currentStep) => currentStep + 1);
  };

  const previousStep = (currentStep) => {
    if (activeStep != 0) setActiveStep((currentStep) => currentStep - 1);
  };

  return (
    <Box >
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
      {activeStep == 0 && <NationalCode />}
      {activeStep == 1 && <h1>im step two</h1>}
      {activeStep == 2 && <h1>im step three</h1>}
      {activeStep == 3 && (
        <p style={{ color: "green" }}>
          your auth levels submitted successfully
        </p>
      )}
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
