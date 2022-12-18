import React from 'react'
import { Container, Box, Button, Typography, Paper } from '@mui/material';
import Link from 'next/link';
import ViolaLogo from '../public/assets/logo/colorful-logo.svg'
import OtpInput from "react-otp-input";


const signup = () => {
  return (
    <Container maxWidth="xl" sx={{ my: "70px", height:'100vh',display:'flex',gap:'20px', flexDirection:'column', alignItems:'center'}} >
        <Box sx={{width:300}} >
        <ViolaLogo />
        </Box>
        <Typography variant='h1' >
        ویولا، پرداخت آسان ارزی
        </Typography>
        <Paper elevation={1} sx={{width:'70%', height:'40%', display:'flex', flexDirection:'column',alignItems:'center' ,justifyContent:'center'}} >
            <Typography variant='h2' >
            ورود و ثبت نام
            </Typography>
            <Typography variant='h2' >
            لطفا کد 6 رقمی پیامک شده را وارد کنید
            </Typography>
            <OtpInput />
        </Paper>
    </Container>
  )
}

export default signup