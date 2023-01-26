import React,{useState, useContext, useEffect} from "react";
import { Box, Grid, Typography, Divider, Button } from "@mui/material";
import {CircularProgress} from "@mui/material";
import GiftCardsOrder from "../../context/GiftCardsOrder";
import {useAxios} from "../../hooks/useAxios";

const Invoice = ({handleAuthModal}) => {
  const { giftCardsOrder, setGiftCardsOrder } = useContext(GiftCardsOrder)
const { response, loading, error } = useAxios({
  method:'post',
  url:`http://sample.localhost/api/getPrice`,
  headers: { // no need to stringify
    accept: '*/*'
  },
  data: {
    "unit": giftCardsOrder.unit,
    "amount": giftCardsOrder.amount
  }
});
console.log('type num or amount: ',{
    unit: giftCardsOrder.unit,
    amount: giftCardsOrder.amount
  })
  
  console.log('skfjdkjsgs: ', response)
  return (
    <Grid
      item
      xs={12}
      sm={12}
      md={6}
      lg={6}
    >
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
      <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight:'500' }} my={1} >
        <Typography variant="p">قیمت واحد ارزی</Typography>
        {loading ?
          (<CircularProgress color="secondary" />) :
          {/* (<Typography variant="p">{response.data.eachUnit}</Typography>) */}
         }
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight:'500' }} my={1}>
        <Typography variant="p">معادل ریالی</Typography>
        <Typography variant="p">10 $</Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight:'500' }} my={1} mb={3}>
        <Typography variant="p">مبلغ پرداختی</Typography>
        <Typography variant="p">10 $</Typography>
      </Box>

      <Divider variant="middle" />

      <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight:'500' }} my={1} mt={3}>
        <Typography variant="p">مبلغ نهایی</Typography>
        <Typography variant="p">۴۰۰.۰۰۰ تومان</Typography>
      </Box>

      <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end" }} my={2}>
        <Button variant="contained" sx={{ background: "#FFC23D", color:'#3F3F3F', ':hover' : {
          background:'green',
          color:'#fff'
        } }} onClick={handleAuthModal} >
          ثبت و پرداخت
        </Button>
      </Box>
</Box>
    </Grid>
  );
};

export default Invoice;
