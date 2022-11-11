import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import * as yup from "yup";
import { useFormik } from 'formik';
import Script from "next/script";
import Link from "next/link";
import Map from "../comps/Map";
import Button from '@mui/material/Button';

let schema = yup.object().shape({
  name: yup.string().required(),
  email: yup.string().email(),
  description: yup.string().required(),
  createdOn: yup.date().default(function () {
    return new Date();
  }),
});

schema
  .isValid({
    name: "jimmy",
    age: 24,
  })
  .then(function (valid) {
    valid; // => true
  });

export default function contactUs() {
  const formik = useFormik({
    initialValues: {
      firstName:"",
      email:"",
      textarea:"",
    }
  })
  return (
    <>
      <Container maxWidth="xl" sx={{ my: "70px" }}>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <Box sx={{ my: 8 }}>
              <Typography variant="h6" color="text.primary" mb={2}>
                تماس با ویولا
              </Typography>
              <Typography variant="subtitle" color="text.primary">
                کاربران گرامی، ویولا آماده دریافت هـرگونه انتقاد، پیشنهاد و
                نظرات شما است.در صورت داشتن سوال یا ابهام در مورد پرداخت های
                ارزی ابتدا می توانید سوالات متداول را مطالعه کنید ، چنانچه پاسخ
                خود را دریافت نکردید می‌توانید از طریق فرم زیر یا سیستم پشتیبانی
                با ما در ارتباط باشید.
              </Typography>
            </Box>

            <Typography variant="h6" color="text.primary" mb={2}>
              ارسال پیام
            </Typography>
            {/* this grid container is for contact us form */}
            <Box
              component="form"
              noValidate
              autoComplete="off"
            >
                <Box sx={{
                  display:'flex',
                  flexDirection:{xs:'column',md:'row'},
                  justifyContent:'space-between',
                }} >
                <TextField
                  id="outlined-password-input"
                  label="نام و نام خانوادگی"
                  type="text"
                  autoComplete="current-password"
                  name="firstname"
                  onChange={formik.handleChange}
                  value={formik.values.firstName}
                  
                  sx={{
                    width:{md:'48%', xs:'100%'},
                    my:1
                  }}
                />
                <TextField
                  id="outlined-password-input"
                  label="ایمیل"
                  type="email"
                  autoComplete="current-password"
                  name="email"
                  sx={{
                    width:{md:'48%',xs:'100%'},
                    my:1
                  }}
                />
                </Box>
                
                <TextField
                    id="outlined-multiline-flexible"
                    label="پیام خود را وارد کنید"
                    multiline
                    maxRows={4}
                  autoComplete="current-password"
                  name="description"
                  sx={{
                    width:'100%',
                      my:1,
                    ".MuiOutlinedInput-root" : {
                      height:'200px',
                    }
                  }}
                />
                <Button  sx={{ my: 1, color: "#FFF" }}
                variant="contained"
                color="primary" >ارسال پیام</Button>
            </Box>
          </Grid>

          <Grid item xs={12} sm={12} md={6} lg={6} sx={{display:'flex',flexDirection:'column',justifyContent:'center'}}>
            <Typography variant="h6" color="text.primary">
              اطلاعات تماس
            </Typography>
            {/* this grid container is for contact info */}
                  <Grid container sx={{display:'flex',justifyContent:'space-around'}}>
                    <Grid item >
                      <Box sx={{
                        display:'flex',
                        gap:'2px'
                      }}>
                        <img src="/assets/contactus/support.svg" width="24px" alt="" />
                        <p>پشتیبانی</p>
                      </Box>
                      <Typography variant="p" color="text.primary" >۰۲۱ - ۶۶۵۳۵۵۴۱</Typography>
                    </Grid>

                    <Grid item >
                      <Box sx={{
                        display:'flex',
                        gap:'2px'
                      }}>
                        <img src="/assets/contactus/sms.svg" width="24px" alt="" />
                        <p>ایمیل</p>
                      </Box>
                      <Typography variant="p" color="text.primary" >info@viola.com</Typography>
                    </Grid>

                    <Grid item >
                      <Box sx={{
                        display:'flex',
                        gap:'2px'
                      }}>
                        <img src="/assets/contactus/location.svg" width="24px" alt="" />
                        <p>آدرس</p>
                      </Box>
                      <Typography variant="p" color="text.primary" >خیابان سی تیر کوچه مدبر ساختمان ویولا</Typography>
                    </Grid>
                  
                  </Grid>
            <Box sx={{position:'relative',overflow:'hidden' ,width: "100%", height: "60%",borderRadius:'17px', mt:3 }} position="relative">
              <Map />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
