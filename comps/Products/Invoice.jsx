import React,{useState, useContext, useEffect} from "react";
import { Box, Grid, Typography, Divider, Button } from "@mui/material";
import {CircularProgress} from "@mui/material";
import GiftCardsOrder from "../../context/GiftCardsOrder";
import axios from "axios";
import LoadingButton from '@mui/lab/LoadingButton';
import ShoppingBasketOutlinedIcon from '@mui/icons-material/ShoppingBasketOutlined';
import useTomans from "../../hooks/useTomans";

const Invoice = ({handleAuthModal,addToCartLoader}) => {
  const { giftCardsOrder, setGiftCardsOrder } = useContext(GiftCardsOrder)
const [loading, setLoading] = useState(false)
const [calculatedInvoice, setCalculatedInvoice] = useState({})
const [commafy] = useTomans()

  
 useEffect(() => {
   try{
     if(giftCardsOrder.unit !== null && giftCardsOrder.amount !== null) {
      setLoading(true)
      setCalculatedInvoice({})
      axios.post('http://sample.localhost/api/getPrice',{
        "unit": giftCardsOrder.unit,
        "amount": giftCardsOrder.amount
      }).then(response => { 
        setLoading(false)
    setCalculatedInvoice(response.data.data)
    })
    }
  }catch(err){
  
  }

 },[giftCardsOrder])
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
        {loading ? <CircularProgress color="secondary"  />:
        <Typography variant="p">{commafy(calculatedInvoice.eachUnit)}</Typography> 
         }
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight:'500' }} my={1}>
        <Typography variant="p">معادل ریالی</Typography>
        {loading ? 
        <CircularProgress color="secondary"  />
        :
        <Typography variant="p">{calculatedInvoice.amount}</Typography> 
         }
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight:'500' }} my={1} mb={3}>
        <Typography variant="p">زمان تحویل</Typography>
        {loading ? (<CircularProgress color="secondary"  />):
        <Typography variant="p">لحظه‌ای / فوری</Typography> 
         }
      </Box>

      <Divider variant="middle" />

      <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight:'500' }} my={1} mt={3}>
        <Typography variant="p">مبلغ نهایی</Typography>
        {loading ? <CircularProgress color="secondary"  />:
        <Typography variant="p">{commafy(calculatedInvoice.total)}</Typography> 
         }
      </Box>

      <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end" }} my={2}>
        <LoadingButton variant="contained" 
             loading={addToCartLoader}
        loadingPosition="start"
        startIcon={<ShoppingBasketOutlinedIcon />}
        sx={{ background: "#FFC23D", color:'#3F3F3F', ':hover' : {
          background:'green',
          color:'#fff'
        } }} onClick={handleAuthModal} >
          ثبت و پرداخت
        </LoadingButton>
      </Box>
</Box>
    </Grid>
  );
};

export default Invoice;
