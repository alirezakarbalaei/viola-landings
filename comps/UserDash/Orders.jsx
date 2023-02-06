import React, {useContext,useState, useEffect} from "react";
import {
  Grid,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Button,
} from "@mui/material";
import Message from './Message'
import useAxios from "../../hooks/useAxios";

function Orders() {
    let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  const [data, setData] = useState(null);
  const [orders, isError, isLoading] = useAxios({
        url: '/panel/orders/pending',
        method: 'get',
        body: {},
        headers: {}
  });

  useEffect(() => {
    if(orders && orders.data) setData(orders.data)
    console.log('data is: ', data)
 }, [orders]);


  return (
    
    <Box
      sx={{
        position:'relative',
        width: "90%",
        height: "100%",
      }}
    >
        {/* this is overlaped Box */}
        <Box
          sx={{
            position:'absolute',
            zIndex:"1",
            top:'15px',
            left: "-60px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100px",
            height: "auto",
            gap: "20px",
            fontWeight: 700,
            color: "#fff",
            boxShadow: '3px 3px 30px rgba(0, 0, 0, 0.1)',
            borderRadius:'15px',
            background:'#fefefe',
            py:5
          }}
        >
          <Box
            sx={{
              width: "80px",
              height: "80px",
              background: "#555555",
              border: "7px solid #FFC23D",
              borderRadius:'8px',
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              ":nth-of-type(1)": {
                borderRadius: "8px",
              },
            }}
          >
            <Typography variant="cardDetail">#1</Typography>
          </Box>


        </Box>
    
        <Box sx={{ position:'relative',zIndex:1 , height:'100%',background:'#fefefe',border:'6px solid #FFC23D',borderRadius:'15px',p:2,
        boxShadow: '3px 3px 30px rgba(0, 0, 0, 0.2)'
        }} >
                  <Message body='dsgsdg' direction='right' color='dark' />
                  <Message body='sdfghdfghdd' direction='left' color='gray' />
                  <Message body='tfgujd wrter  ret erty e tyetety  ety' direction='right' color='dark' />
        </Box>
    </Box>
  );
}

export default Orders;
