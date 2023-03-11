import React, {useState} from "react";
import { Grid, Box, Typography, Button, useMediaQuery, useTheme } from "@mui/material";

const AuthMessage = ({direction, color, body, order}) => {
  let currentBreakPoint = useTheme();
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
      <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}}>
      جهت تکمیل سفارش ابتدا احراز هویت خود را 
با زدن دکمه زیر تکمیل نمایید.
      </Typography><br />
      <Box sx={{display:'flex',justifyContent:'flex-end',width:'100%'}} >
      <Button sx={{background:'#FFC23D',my:2}} >تکمیل احراز هویت</Button>
      </Box>


    <Box sx={{ position:'absolute',left:0,bottom:'-30px',color:'#929292' ,width:'100%',display:'flex',justifyContent:'space-between'}} >
      {/* <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >{order.status === 'pending' && "درحال پردازش"}</Typography> */}
    </Box>
    </Box>
    </Box>
  );
};

export default AuthMessage;
