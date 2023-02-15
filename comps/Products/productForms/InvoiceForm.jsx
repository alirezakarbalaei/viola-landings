import React, { useState, useEffect,useContext } from "react";
import axios from "axios";
import { object, string } from "yup";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";
import SpotifySvg from '../../../public/assets/Products/spotify.svg';
import Us from '../../../public/assets/Products/flags/us.svg';
import England from '../../../public/assets/Products/flags/gb-eng.svg'
import { useFormik } from 'formik';
import ReactPhoneInput from 'react-phone-input-material-ui';
import GiftCardsOrder from "../../../context/GiftCardsOrder";
import { invoiceSchema } from "../../../schemas";






const ProductInvoice = () => {
  const {giftCardsOrder, setGiftCardsOrder} = useContext(GiftCardsOrder)


  
  const retriveFormValues = () => {
    setGiftCardsOrder({...giftCardsOrder,...values})
  }

  const {values, handleBlur, errors, touched, handleChange, handleSubmit} = useFormik({
    initialValues: {
      username: '',
      email: '',
      phoneNumber: '',
      discountCode:'',
      description: ''
    },
    validationSchema: invoiceSchema,
    
  })


  return (
      <form onChange={retriveFormValues} >
          <Box>
            <Typography variant="h1" my={3}
            >تکمیل اطلاعات سفارش شما</Typography>
              <Grid container spacing={2} my={2} >
                <Grid item xs={12} sm={12} md={6} lg={6}>
                  <TextField 
                  sx={{width:'100%',

                  }}
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  id="username"
                  label={errors.username  && touched.username ? 'خطا در فرمت نوشته' : 'نام کاربری'}
                  error={errors.username}
                   />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  id="email"
                  label={errors.email  && touched.email ? 'ایمیل نامعتبر است' : 'ایمیل'}
                  error={errors.email}
                   />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={values.phoneNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  id="phoneNumber"
                  label={errors.phoneNumber  && touched.phoneNumber ? 'نقص در فرمت شماره' : 'شماره تماس'}
                  error={errors.phoneNumber}
                   />
                </Grid>


                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={values.discountCode}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  id="discountCode"
                  label={errors.discountCode  && touched.discountCode ? 'کد تخفیف نامعتبر است' : 'کد تخفیف'}
                  error={errors.discountCode}
                  placeholder='cWsz0rW3Kt'
                   />
                </Grid>

                <Grid item xs={12} sm={12} md={12} lg={12} >
                <TextField
                value={values.description}
                onChange={handleChange}
                    label="پیام خود را وارد کنید"
                    multiline
                    maxRows={4}
                    id="description"
                  name="description"
                  sx={{
                    width:'100%',
                      my:1,
                    ".MuiOutlinedInput-root" : {
                      height:'200px',
                    }
                  }}
                />
                </Grid>
              </Grid>
          </Box>
      </form>
  )
}

export default ProductInvoice