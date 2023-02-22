import React, { useState, useContext, useEffect } from "react";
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
  const { accRechargeOrder, setAccRechargeOrder } =
    useContext(AccRechargeOrders);
  // const retriveFormValues = () => {
  //   // setAccRechargeOrder({values});
  //   console.log("recharge form formik.values: ", ...values);
  // };

  const formik =
    useFormik({
      initialValues: {
        loginAddress: null,
        userSiteId: null,
        userSitePassword: null,
        productPrice: null,
        payUnit: "usd",
      },
      validationSchema: accountRechargeSchema,
    });

    useEffect(() => {
      console.log("recharge form formik.values: ", formik.values);
setAccRechargeOrder({...accRechargeOrder,...formik.values})
    },[formik.values])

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
        <form>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12} md={12} lg={12}>
              <TextField
                sx={{ width: "100%" }}
                value={formik.values.loginAddress}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                id="loginAddress"
                label={
                  formik.errors.loginAddress && formik.touched.loginAddress
                    ? "خطا در فرمت نوشته"
                    : "آدرس لاگین سایت مورد نظر"
                }
                error={formik.errors.loginAddress}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6}>
              <TextField
                sx={{ width: "100%" }}
                value={formik.values.userSiteId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                id="userSiteId"
                label={
                  formik.errors.userSiteId && formik.touched.userSiteId
                    ? "خطا در آیدی شما"
                    : "آیدی شما در سایت"
                }
                error={formik.errors.userSiteId}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6}>
              <TextField
                sx={{ width: "100%" }}
                value={formik.values.userSitePassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                id="userSitePassword"
                label={
                  formik.errors.userSitePassword && formik.touched.userSitePassword
                    ? "خطا در  پسورد"
                    : "پسورد شما در سایت"
                }
                error={formik.errors.userSitePassword}
              />
            </Grid>

            <Grid item sx={12} sm={12} md={6} lg={4}>
              <TextField
                sx={{ width: "100%" }}
                value={formik.values.productPrice}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                id="productPrice"
                label={
                  formik.errors.productPrice && formik.touched.productPrice
                    ? "خطا در مبلغ پرداختی"
                    : "مبلغ پرداختی در سایت"
                }
                error={formik.errors.productPrice}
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
