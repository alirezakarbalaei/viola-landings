import React, { useState, useContext, useEffect } from "react";
import { Box, Grid, Typography, Divider, Button } from "@mui/material";
import { CircularProgress } from "@mui/material";
import axios from "axios";
import LoadingButton from "@mui/lab/LoadingButton";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import useTomans from "../../hooks/useTomans";
import Image from 'next/image'

const Invoice = ({ handleAuthModal, addToCartLoader, whichProduct,amount, unit,accFormik='' }) => {
 
  const [loading, setLoading] = useState(false);
  const [calculatedInvoice, setCalculatedInvoice] = useState({});
  const [commafy] = useTomans();

  useEffect(() => {
    console.log('accFormik: ', accFormik.productPrice)
    if (whichProduct === "giftcard" && unit !== undefined && amount ) {
      console.log("entered calculation of gc invoice");
      try {
          setLoading(true);
          setCalculatedInvoice({});
          axios
            .post("http://sample.localhost/api/getPrice", {
              unit: unit,
              amount: amount,
            })
            .then((response) => {
              setLoading(false);
              setCalculatedInvoice(response.data.data);
            });
        
      } catch (err) {
        console.log('this error is about invoice price calculation: ',err)
      }
    }
     else if (whichProduct === "accountrecharge" && accFormik !== '' && amount !== undefined) {
      console.log("entered calculation of acc invoice");
      try {
          setLoading(true);
          setCalculatedInvoice({});
          axios
            .post("http://sample.localhost/api/getPrice", {
              unit: "usd",
              amount: accFormik.productPrice,
            })
            .then((response) => {
              setLoading(false);
              setCalculatedInvoice(response.data.data);
            });
        
      } catch (err) {
        console.log("this error logged from invoice", err);
      }
    }else if(amount !== 0 && amount !== null && amount !== '' && whichProduct === 'exchange'){
      console.log('tether data from invoice: ',typeof tetherAmount);
      try {
          setLoading(true);
          setCalculatedInvoice({});
          axios
            .post("http://sample.localhost/api/getPrice", {
              unit: "usdt",
              amount:parseInt(amount),
            })
            .then((response) => {
              setLoading(false);
              setCalculatedInvoice(response.data.data);
            });
        
      } catch (err) {
        console.log("this error logged from invoice", err);
      }
    }else {
      console.log("this is a custom product");
    }
  }, [unit, amount]);
  return (
    <Grid item xs={12} sm={12} md={6} lg={6}>
      <Box
        sx={{
          position: "relative",
          border: "1px solid black",
          background: "#FFFFFF",
          height: "500px",
          border: "0.5px solid #E6E6E6",
          borderRadius: "8px",
        }}
        p={2}
      >
        <Typography variant="h1" my={2}>
          مجموع فاکتور شما
        </Typography>
        {/* <Box
        sx={{
          position: "absolute",
          background: "#8F00FF",
          height: "55px",
          width: "60%",
          top: "-30px",
          right: "15px",
          border: "0.5px solid #E6E6E6",
          borderRadius: "8px",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        با این خرید ۳۲ توکن UAED دریافت کنید
      </Box> */}
      { loading ? 

<>
{/* <CircularProgress color='secondary' /> */}
<Box sx={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',p:2}} >
<Box sx={{
      position: "relative",
      display:'flex',
      flexDirection:'column',
      alignItems:'center',
      justifyContent:'center',
      width: "100px",
      height: "100px",
    }} >
<Image className='violaLoader' width='100%' height='100%' src='/assets/logo/colorful-logo.svg'  />
    <CircularProgress  color='secondary' />
</Box>
</Box>
</>
        
        :
        <>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "500",
          }}
          my={1}
        >
          <Typography variant="p">قیمت واحد ارزی</Typography>

          <Typography variant="p">
            {calculatedInvoice.total ? commafy(calculatedInvoice.eachUnit) : '0'}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "500",
          }}
          my={1}
        >
          <Typography variant="p">معادل ارزی</Typography>

          <Typography variant="p">{calculatedInvoice.amount}</Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "500",
          }}
          my={1}
          mb={3}
        >
          <Typography variant="p">زمان تحویل</Typography>

          <Typography variant="p">لحظه‌ای / فوری</Typography>
        </Box>
      </>}

        <Divider variant="middle" />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "500",
          }}
          my={1}
          mt={3}
        >
          <Typography variant="p">مبلغ نهایی</Typography>
          {/* ikg0hgv0lhj203yi931rduy1ljufjfgkfh3  */}

          <Typography variant="p">
            {calculatedInvoice.total ? commafy(calculatedInvoice.total) : '0'}
          </Typography>
        </Box>

        <Box
          sx={{ width: "100%", display: "flex", justifyContent: "flex-end" }}
          my={2}
        >
          <LoadingButton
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
          </LoadingButton>
        </Box>
      </Box>
    </Grid>
  );
};

export default Invoice;
