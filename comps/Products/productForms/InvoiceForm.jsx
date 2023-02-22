import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { object, string } from "yup";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";
import SpotifySvg from '../../../public/assets/Products/spotify.svg';
import Us from '../../../public/assets/Products/flags/us.svg';
import England from '../../../public/assets/Products/flags/gb-eng.svg'
import { useFormik } from 'formik';
import { invoiceSchema } from "../../../schemas";
import ImplicitInvoiceContext from "../../../context/ImplicitInvoiceContext";






const InvoiceForm = () => {
const {implicitInvoice, setImplicitInvoice} = useContext(ImplicitInvoiceContext)

  
  

  const formik = useFormik({
    initialValues: {
      username: null,
      email: null,
      phoneNumber: null,
      discountCode:null,
      description: null
    },
    validationSchema: invoiceSchema,
     
  })

 useEffect(() => {
   console.log('implicit invoice: ', implicitInvoice)
  setImplicitInvoice(() => formik.values)
  },[formik])

  return (
    <Grid item xs={12} sm={12} md={6} lg={6}>
      <form>
          <Box>
            <Typography variant="h1" my={3}
            >تکمیل اطلاعات سفارش شما</Typography>
              <Grid container spacing={2} my={2} >
                <Grid item xs={12} sm={12} md={6} lg={6}>
                  <TextField 
                  sx={{width:'100%',

                  }}
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  id="username"
                  label={formik.errors.username  && formik.touched.username ? 'خطا در فرمت نوشته' : 'نام کاربری'}
                  error={formik.errors.username}
                   />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  id="email"
                  label={formik.errors.email  && formik.touched.email ? 'ایمیل نامعتبر است' : 'ایمیل'}
                  error={formik.errors.email}
                   />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={formik.values.phoneNumber}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  id="phoneNumber"
                  label={formik.errors.phoneNumber  && formik.touched.phoneNumber ? 'نقص در فرمت شماره' : 'شماره تماس'}
                  error={formik.errors.phoneNumber}
                   />
                </Grid>


                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={formik.values.discountCode}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  id="discountCode"
                  label={formik.errors.discountCode  && formik.touched.discountCode ? 'کد تخفیف نامعتبر است' : 'کد تخفیف'}
                  error={formik.errors.discountCode}
                  placeholder='cWsz0rW3Kt'
                   />
                </Grid>

                <Grid item xs={12} sm={12} md={12} lg={12} >
                <TextField
                value={formik.values.description}
                onChange={formik.handleChange}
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
      </Grid>
  )
}

export default InvoiceForm