import React, { useState, use } from "react";
import { Formik, Form, Field, useField, ErrorMessage } from "formik";
import axios from "axios";
import { object, string } from "yup";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";
import ViolaInput from "../../../violaObjects/ViolaInput";
import ViolaMenuItem from '../../../violaObjects/ViolaMenuItem';
import SpotifyIconSvg from '../../../../public/assets/Products/spotify-icon.svg';
import Us from '../../../../public/assets/Products/flags/us.svg';
import England from '../../../../public/assets/Products/flags/gb-eng.svg'

const NameValidation = object().shape({
  email: string().email().required("Required"),
  address: string().required("Required"),
});


const currencies = [
  {
    value: "دلار",
    label: "$",
    flag: <Us />,
  },
  {
    value: "یورو",
    label: "€",
    flag: <England />,
  },
];

export default function RechargeForm() {
  const handleSubmit = (values) => {
    // console.log(values);
  };

  return (
    <Grid item xs={12} sm={12} md={6} lg={6}>
      <Formik
        initialValues={{
          targetLoginSite: "",
          userId: "",
          targetPassword: "",
          paymentPage: "",
          paymentAmount: "",
          productPrice: "",
          cashUnit: "",
        }}
      >
        {(formik) => (
          <Box>
            <Box sx={{display:'flex', alignItems:'center', gap:'15px' }} >
            <SpotifyIconSvg />
            <Typography variant="h1"
            sx={{color: "#7A00D9" }}
            >پرداخت ارزی در سایت‌های بین المللی</Typography>
            </Box>
            <Typography variant="h2" my={2}>اطلاعات خرید خود را وارد کنید</Typography>
            {/* {console.log(formik)} */}
            <Form>
              <Grid container spacing={1} >
                <Grid item xs={12} sm={12} md={12} lg={12}>
                  <ViolaInput
                    label="آدرس لاگین سایت مورد نظر"
                    name="targetLoginSite"
                  />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                  <ViolaInput label="آی دی شما در سایت" name="userId" />
                </Grid>

                <Grid item xs={12} sm={12} md={6} lg={6}>
                  <ViolaInput
                    label="پسورد شما در سایت"
                    name="targetPassword"
                  />
                </Grid>

                <Grid item sx={12} sm={12} md={4} lg={4} >
                  <ViolaInput
                    label="آدرس صفحه پرداخت در سایت"
                    name="paymentPage"
                  />
                </Grid>
                <Grid item sx={12} sm={12} md={4} lg={4}>
                  <ViolaInput
                    label="مبلغ پرداختی در سایت"
                    name="productPrice"
                  />
                </Grid>

                <Grid item sx={12} sm={12} md={4} lg={4}>
                  <ViolaMenuItem
                  currencies={currencies}
                    label="مبلغ پرداختی در سایت"
                    name="productPrice"
                  />
                </Grid>

              </Grid>
            </Form>
          </Box>
        )}
      </Formik>
    </Grid>
  );
}
