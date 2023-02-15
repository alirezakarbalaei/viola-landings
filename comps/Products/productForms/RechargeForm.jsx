import React, { useState, useContext } from "react";
import axios from "axios";
import { object, string } from "yup";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";
import ViolaInput from "../../violaObjects/ViolaInput";
import ViolaMenuItem from "../../violaObjects/ViolaMenuItem";
import SpotifyIconSvg from "../../../public/assets/Products/spotify-icon.svg";
import Us from "../../../public/assets/Products/flags/us.svg";
import England from "../../../public/assets/Products/flags/gb-eng.svg";
import { accountRechargeSchema } from "../../../schemas";
import { useFormik } from "formik";
import AccRechargeOrders from "../../../context/AccRechargeOrders";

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
  const {accRechargeOrder, setAccRechargeOrder} = useContext(AccRechargeOrders)
  const retriveFormValues = () => {
    setAccRechargeOrder({ ...accRechargeOrder, ...values });
  };

  const { values, handleBlur, errors, touched, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        loginAddress: "",
        userSiteId: "",
        userSitePassword: "",
        paymantAddressOfSite: "",
        productPrice: "",
        payUnit: "",
      },
      validationSchema: accountRechargeSchema,
    });

  return (
    <Grid item xs={12} sm={12} md={6} lg={6}>
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <SpotifyIconSvg />
          <Typography variant="h1" sx={{ color: "#7A00D9" }}>
            پرداخت ارزی در سایت‌های بین المللی
          </Typography>
        </Box>
        <Typography variant="h2" my={2}>
          اطلاعات خرید خود را وارد کنید
        </Typography>
        <form onChange={retriveFormValues}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12} md={12} lg={12}>
              <TextField
                sx={{ width: "100%" }}
                value={values.loginAddress}
                onChange={handleChange}
                onBlur={handleBlur}
                id="loginAddress"
                label={
                  errors.loginAddress && touched.loginAddress
                    ? "خطا در فرمت نوشته"
                    : "آدرس لاگین سایت مورد نظر"
                }
                error={errors.loginAddress}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6}>
              <TextField
                sx={{ width: "100%" }}
                value={values.userSiteId}
                onChange={handleChange}
                onBlur={handleBlur}
                id="userSiteId"
                label={
                  errors.userSiteId && touched.userSiteId
                    ? "خطا در آیدی شما"
                    : "آیدی شما در سایت"
                }
                error={errors.userSiteId}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6}>
              <TextField
                sx={{ width: "100%" }}
                value={values.userSitePassword}
                onChange={handleChange}
                onBlur={handleBlur}
                id="userSitePassword"
                label={
                  errors.userSitePassword && touched.userSitePassword
                    ? "خطا در  پسورد"
                    : "پسورد شما در سایت"
                }
                error={errors.userSitePassword}
              />
            </Grid>

            <Grid item sx={12} sm={12} md={6} lg={4}>
              <TextField
                sx={{ width: "100%" }}
                value={values.paymantAddressOfSite}
                onChange={handleChange}
                onBlur={handleBlur}
                id="paymantAddressOfSite"
                label={
                  errors.paymantAddressOfSite && touched.paymantAddressOfSite
                    ? "خطا در آدرس صفحه پرداخت"
                    : "آدرس صفحه پرداخت در سایت"
                }
                error={errors.paymantAddressOfSite}
              />
            </Grid>
            <Grid item sx={12} sm={12} md={6} lg={4}>
              <TextField
                sx={{ width: "100%" }}
                value={values.productPrice}
                onChange={handleChange}
                onBlur={handleBlur}
                id="productPrice"
                label={
                  errors.productPrice && touched.productPrice
                    ? "خطا در مبلغ پرداختی"
                    : "مبلغ پرداختی در سایت"
                }
                error={errors.productPrice}
              />
            </Grid>

            <Grid item sx={12} sm={12} md={6} lg={4}>
              <ViolaMenuItem
                currencies={currencies}
                label="مبلغ پرداختی در سایت"
                name="productPrice"
                sx={{ backDrop: "none" }}
              />
            </Grid>
          </Grid>
        </form>
      </Box>
    </Grid>
  );
}
