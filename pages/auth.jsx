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
} from "@mui/material";
import Link from "next/link";
import ViolaLogo from "../public/assets/logo/colorful-logo.svg";
import OtpInput from "react-otp-input";
import { useFormik } from "formik";
import IRsvg from "../public/assets/flags/iran.svg";
import { useRouter } from "next/router";
import { useLocalStorage } from "../hooks/useLocalStorage";
import Swal from 'sweetalert2'


const Auth = () => {
  const router = useRouter()
 
  const [userTempInfo, setUserTempInfo] = useLocalStorage('userTempInfo',null)
  // console.log("this is current router obj: ", router);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+98");
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));


  const phoneVerificationHandle =  (phoneNumber) => {
    setPhoneNumber(phoneNumber);
    const wordCounter = phoneNumber.split("");
    if(wordCounter[0] == 0){
      setPhoneNumber(null)
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'شماره تماس خود را بدون صفر و پیش شماره وارد نمایید.',
        showConfirmButton: true,
        confirmButtonText:'تلاش مجدد'
      }); 
    }
    if (wordCounter.length === 10) {
   axios.post("http://sample.localhost/api/auth/register",{
    phone: phoneNumber,
    country_code:countryCode
}).then(response => {
          console.log('this is secret: ', response)
          setUserTempInfo(response.data.secret)
    router.push('/otp')      
        });
    }
  };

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
      <Box sx={{ width: { xs: 150, sm: 150, md: 200, lg: 300 } }}>
        <ViolaLogo />
      </Box>
      <Typography variant="h1">ویولا، پرداخت آسان ارزی</Typography>
      <Paper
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
        <Typography variant="h2" my={3}>
          ورود و ثبت نام
        </Typography>
        <Typography variant="cardHeader" my={3}>
          لطفا کد 6 رقمی پیامک شده را وارد کنید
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
              <Typography variant="h2">+98</Typography>
              <Box sx={{ position: "relative", overflow: "hidden" }}>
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
            <Typography variant="subtitle">ثبت نام</Typography>
          </Link>
          /
          <Link href="/">
            <Typography variant="subtitle">پشتیبانی</Typography>
          </Link>
        </Box>
      </Paper>
    </Container>
  );
};

export default Auth;
