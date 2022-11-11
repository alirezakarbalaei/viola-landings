import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import * as yup from 'yup';
import {Formik, Form, Field, ErrorMessage } from "formik";
import Script from 'next/script'
import Link from "next/link";
import Map from "../comps/Map";


 


let schema = yup.object().shape({
    name: yup.string().required(),
    email: yup.string().email(),
    description: yup.string().required(),
    createdOn: yup.date().default(function () {
        return new Date();
    })
})

schema
  .isValid({
    name: 'jimmy',
    age: 24,
  })
  .then(function (valid) {
    valid; // => true
  });



export default function contactUs() {



  return (
    <>
    <Container maxWidth="xl" sx={{my:'70px'}} >
    <Grid container>
    <Grid item xs={12} sm={12} md={6} lg={6}>
        <Typography variant="h6" color="text.primary" >تماس با ویولا</Typography>
        <Typography variant="subtitle" color="text.primary" >
        کاربران گرامی، ویولا آماده دریافت هـرگونه انتقاد، پیشنهاد و نظرات شما است.در صورت داشتن سوال یا ابهام در مورد پرداخت های ارزی ابتدا می توانید سوالات متداول را مطالعه کنید ، چنانچه پاسخ خود را دریافت نکردید می‌توانید از طریق فرم زیر یا سیستم پشتیبانی با ما در ارتباط باشید.
        </Typography>

        <Typography>ارسال پیام</Typography>
        {/* this grid container is for contact us form */}
        <Box
      component="form"
      sx={{
        '& .MuiTextField-root': { m: 1, width: '25ch' },
      }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-password-input"
          label="Password"
          type="text"
          autoComplete="current-password"
          name='name'
        />
        <TextField
          id="outlined-password-input"
          label="email"
          type="email"
          autoComplete="current-password"
          name="email"
        /> <br />
        <TextField
          id="outlined-password-input"
          label="description"
          type="text"
          autoComplete="current-password"
          name="description"
        />
      </div>
      </Box>
    </Grid>

    <Grid item xs={12} sm={12} md={6} lg={6}>
        <Typography variant="h6" color="text.primary" >اطلاعات تماس</Typography>
        {/* this grid container is for contact info */}
      
      <Box sx={{width:'100%',height:'100vh'}} position='relative' >

      <Map />

      </Box>
      
    </Grid>
    </Grid>
    </Container>
    </>
  )
}

