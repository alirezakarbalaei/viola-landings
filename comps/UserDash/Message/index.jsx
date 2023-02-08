import React, {useState, useEffect} from "react";
import { Grid, Box, Typography, Button, useMediaQuery, useTheme } from "@mui/material";


const Message = ({direction, color ,text, adminOrUser,msgDirection}) => {
 
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const [textDirection, setTextDirection] = useState(`${msgDirection}`)

  return (
    <Box  sx={{position:'relative',height:'auto',width:'100%',display:'flex',flexDirection:'column',alignItems:direction === 'right' ? 'flex-start' : 'flex-end'}} 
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
      <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : 'inherit', textAlign:msgDirection === 'right' ? 'right' : 'left'}}>
        {text}
      </Typography>


    <Box sx={{ position:'absolute',left:0,bottom:'-30px',color:'#929292' ,width:'100%',display:'flex',justifyContent:'space-between'}} >
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} ></Typography>
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >
        {adminOrUser === 'User' ? 'کاربر' : 'پشتیبانی'}
      </Typography>
      {/* <Box sx={{display:'flex',gap:'20px'}} >
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >{order.created}</Typography>
      <Typography variant='subtitle' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >۱۲:۲۳</Typography>
      </Box> */}
    </Box>
    </Box>
    </Box>
  );
};

export default Message;
