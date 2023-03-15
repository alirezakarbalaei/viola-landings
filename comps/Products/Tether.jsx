import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Button,
  Typography,
  TextField,
  InputBase,
  Grid,
} from "@mui/material";
import Image from "next/image";
import { useFormik } from "formik";
import * as yup from "yup";
import { tetherSchemas } from "../../schemas";
import useAxios from "../../hooks/useAxios";
import LoadingButton from "@mui/lab/LoadingButton";
import CheckIcon from "@mui/icons-material/Check";
import axios from "axios";
import Swal from "sweetalert2";


const Tether = ({
  productDetails,
  tetherAmount,
  setTetherAmount,
  walletAddress,
  setWalletAddress,
}) => {
  const [loading, setLoading] = useState(false);
  const [walletExist, setWalletExist] = useState(false);







  const walletAddressValidator = () => {
    console.log("wallet address is : ", walletAddress);
    setLoading(true);
    setWalletExist(true);
    axios
      .post("http://sample.localhost/api/tether/address/check", {
        address: walletAddress,
      })
      .then((res) => {
        setLoading(false);
        if(res.data.code === 0){
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: '<p>آدرس کیف پول وارد شده در شبکه معتبر می باشد.</p>',
            showConfirmButton: true,
            confirmButtonText:'ادامه'
          }); 
        }else{
          Swal.fire({
            position: 'center',
            icon: 'error',
            title: `<p>${res.data.message}</p>`,
            showConfirmButton: true,
            confirmButtonText:'ادامه'
          }); 
        }
        console.log("asfgsdg: ", res.data.code);
      });
  };



  return (
    <Grid
      item
      xs={12}
      sm={12}
      md={6}
      lg={6}
      py={2}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        justifyContent: "center",
      }}
    >
      <Box>
        {/* product header */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flexDirection: "row",
            alignItems: "center",
            gap: "7px",
          }}
          my={3}
        >
          <Box sx={{ width: "48px" }}>
            <Image
              height="100%"
              width="100%"
              layout="responsive"
              src={productDetails.productLogo}
            />
          </Box>
          <Typography variant="h1" sx={{ color: "#8f00ff" }}>
            {productDetails.title}
          </Typography>
        </Box>

        {/* buy & sell buttons container */}

        <Box sx={{ display: "flex", gap: "40px", my: 2 }}>
          <Button
            sx={{
              px: 2,
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: "13px",
              width: "200px",
              height: "50px",
              color: "#000000",
              background: "#fff",
              boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Box sx={{ position: "relative", width: "40px" }}>
              <Image
                width="100%"
                height="100%"
                layout="responsive"
                src="/assets/exchange/tether.svg"
              />
            </Box>
            خرید تتر
          </Button>
          <Button
            disabled="true"
            sx={{
              px: 2,
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: "13px",
              width: "200px",
              height: "50px",
              color: "#000000",
              background: "#fff",
              boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Box sx={{ position: "relative", width: "40px" }}>
              <Image
                width="100%"
                height="100%"
                layout="responsive"
                src="/assets/exchange/graytether.svg"
              />
            </Box>
            فروش تتر
          </Button>
        </Box>

        <Typography variant="h2" sx={{ color: "#3F3F3F" }} my={2}>
          مقدار تتر را وارد کنید
        </Typography>
        <TextField
          sx={{ width: "100%" }}
          value={tetherAmount}
          onChange={(e) => setTetherAmount(e.target.value)}
        />
        <Typography variant="h2" sx={{ color: "#3F3F3F" }} my={2}>
          آدرس کیف پول خود را وارد کنید.
        </Typography>
        <TextField
          sx={{ width: "100%" }}
          value={walletAddress}
          onChange={(e) => setWalletAddress(e.target.value)}
        />
        <LoadingButton
          onClick={walletAddressValidator}
          loading={loading}
          variant="contained"
          color="success"
          sx={{ color: "#fff", my: 2 }}
        >
          {walletExist ? <CheckIcon /> : "اعتبارسنجی"}
        </LoadingButton>

        {/* <LoadingButton
            variant="contained"
            loading={addToCartLoader}
            loadingPosition="start"
            startIcon={<ShoppingBasketOutlinedIcon />}
            sx={{
              background: "#FFC23D",
              color: "#3F3F3F",
              ":hover": {
                background: "green",
                color: "#fff",
              },
            }}
            onClick={handleAuthModal}
          >
            ثبت و پرداخت
          </LoadingButton> */}
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#616161",
        }}
        my={1}
      >
        <Typography variant="p">
          <strong>کمترین</strong> میزان قابل درخواست: 0.025
        </Typography>
        <Typography variant="p">
          <strong>بیشترین</strong> میزان قابل درخواست: 28
        </Typography>
      </Box>
    </Grid>
  );
};

export default Tether;
