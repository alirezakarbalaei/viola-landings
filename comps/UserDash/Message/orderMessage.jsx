import React, {useState} from "react";
import { Grid, Box, Typography, Button, useMediaQuery, useTheme } from "@mui/material";
import useAuth from "../../../hooks/useAuth";

const OrderMessage = ({direction, color, order}) => {
  const {userInformation} = useAuth()
  console.log('user Information: ', userInformation)
  let currentBreakPoint = useTheme()
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const [msgDirection, setMsgDirection] = useState(`${direction}`)
  return (
    <Box  sx={{position:'relative',height:'auto',width:'100%',display:'flex',flexDirection:'column',alignItems:msgDirection === 'right' ? 'flex-start' : 'flex-end'}} 
    my={4}  p={2}
    >
    <Box
      sx={{
        position: "relative",
        width: "60%",
        minHeight: "fit-content",
        background: color === 'dark' ? "#6A1B9A" : '#f1f1f1',
        borderRadius: "15px",
        color: color === 'dark' ? "#fff" : "#3F3F3F",
        p: 3,
      }}
    >

      <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : 'inherit', lineHeight:2}}>
      درخواست ثبت سفارش:
      </Typography><br />
      
      <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : '13px', lineHeight:2}}>
      سفارش: 
      {order.productName}
      </Typography><br />
      <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : '13px', lineHeight:2}}>
      مبلغ قابل پرداخت: 
      {order.unit_price} 
      تومان
      </Typography><br />
      <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : '13px', lineHeight:2}}>
      نام پرداخت کننده: 
      {order.userName == null ? 'کاربر گرامی' : userName}
      </Typography>


    <Box sx={{ position:'absolute',left:0,bottom:'-30px',color:'#929292' ,width:'100%',display:'flex',justifyContent:'space-between'}} >
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >{order.status === 'pending' && "درحال پردازش"}</Typography>
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >{order.created}</Typography>
      {/* <Box sx={{display:'flex',gap:'20px'}} >
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >{order.created}</Typography>
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >۱۲:۲۳</Typography>
      </Box> */}
    </Box>
    </Box>
    </Box>
  );
};

export default OrderMessage;
