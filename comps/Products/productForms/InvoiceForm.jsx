import React, { useState, useEffect,useContext } from "react";
import axios from "axios";
import { object, string } from "yup";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";
import SpotifySvg from '../../../public/assets/Products/spotify.svg';
import Us from '../../../public/assets/Products/flags/us.svg';
import England from '../../../public/assets/Products/flags/gb-eng.svg'
import { useFormik } from 'formik';
import ReactPhoneInput from 'react-phone-input-material-ui';
import * as yup from 'yup'
import GiftCardsOrder from "../../../context/GiftCardsOrder";






const ProductInvoice = () => {
  const {giftCardsOrder, setGiftCardsOrder} = useContext(GiftCardsOrder)


  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      phone: '',
      discountCode:'',
      description: ''
    },
  })

  const retriveFormValues = () => {
    setGiftCardsOrder({...giftCardsOrder,...formik.values})
  }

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
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  id="username"
                  label='نام کاربری'
                   />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  id="email"
                  label='ایمیل'

                   />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  id="phone"
                  label='شماره تماس'
                   />
                </Grid>


                <Grid item xs={12} sm={12} md={6} lg={6}>
                <TextField 
                sx={{width:'100%'}}
                  value={formik.values.discountCode}
                  onChange={formik.handleChange}
                  id="discountCode"
                  label='کد تخفیف'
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
  )
}

export default ProductInvoice