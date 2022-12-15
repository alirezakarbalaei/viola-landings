import React, { useState, use } from "react";
import { Formik, Form, Field, useField, ErrorMessage,TextareaAutosize  } from "formik";
import axios from "axios";
import { object, string } from "yup";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";
import ViolaInput from "../../../violaObjects/ViolaInput";
import ViolaMenuItem from '../../../violaObjects/ViolaMenuItem';
import SpotifySvg from '../../../../public/assets/Products/spotify.svg';
import Us from '../../../../public/assets/Products/flags/us.svg';
import England from '../../../../public/assets/Products/flags/gb-eng.svg'

const InvoiceForm = () => {

    const handleSubmit = (values) => {
        // console.log(values);
      };

  return (
      <Formik
      
      >
        {(formik) => (
          <Box>
            <Typography variant="h1" my={2}
            >تکمیل اطلاعات سفارش شما</Typography>
            <Form>
              <Grid container spacing={1} >
                <Grid item xs={12} sm={12} md={12} lg={12}>
                  <ViolaInput
                    label="نام نام خانوادگی"
                    name="targetLoginSite"
                  />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                  <ViolaInput label="ایمیل" name="userId" />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                  <ViolaInput
                    label="شماره تماس"
                    name="targetPassword"
                  />
                </Grid>

                <Grid item sx={12} sm={12} md={12} lg={12} >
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
                </Grid>
              </Grid>
            </Form>
          </Box>
        )}
      </Formik>
  )
}

export default InvoiceForm