import React, { useContext, useState, useEffect } from "react";
import {
  Grid,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Button,
  CircularProgress,
} from "@mui/material";
import Message from "./Message";
import useAxios from "../../hooks/useAxios";

function Orders() {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  const [orders, isError, isLoading] = useAxios({
    url: "/panel/orders/pending",
    method: "get",
    body: {},
    headers: {},
  });

  useEffect(() => {
    if (orders && orders.data) {
      console.log("data is: ", orders.data.data);
    }
  }, [orders]);

  return isLoading ? (
    <CircularProgress color="secondary" />
  ) : (
    <Box
      sx={{
        position: "relative",
        width: "90%",
        height: "100vh",
      }}
    >
      {/* this is overlaped Box */}

      {/* boxes container */}
      <Box
        sx={{
          position: "absolute",
          zIndex: "1",
          top: "15px",
          left: "-70px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          width: "100%",
          overflowY: "auto",
          direction: "rtl",
          height: "100%",
          gap: "20px",
          fontWeight: 700,
          color: "#fff",
          boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
          borderRadius: "15px",
          background: "#fefefe",
          py: 5,
        }}
      >
        {orders.data.data.map((order, i) => (
          //design container for box and box detail
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              color: "#fff",
            }}
          >
            {/* this is detail box */}
            <Box
              sx={{
                position: "relative",
                display:'flex',
                justifyContent:'center',
                alignItems:'center',
                right: "50px",
                zIndex: "-1px",
                borderRadius: "8px",
                background: "#646464",
                width: "100%",
                minHeight: "80px",
                borderRadius: "15px",
              }}
            >
            {/* excerpt design container */}
            <Box sx={{display:'flex',justifyContent:'space-between',width:'80%'}} >
              <Typography variant="cardDetail" >estgserryy</Typography>
              <Typography variant="cardDetail" >estgserryy</Typography>
              <Typography variant="cardDetail" >estgserryy</Typography>
            </Box>
            </Box>

            {/* order box */}
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                width: "80px",
                minHeight: "80px",
                background: "#555555",
                border: "7px solid #FFC23D",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                ":nth-of-type(1)": {
                  borderRadius: "8px",
                },
              }}
            >
              <Typography variant="cardDetail">#{i + 1}</Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* <Box sx={{ position:'relative',zIndex:1 , height:'100%',background:'#fefefe',border:'6px solid #FFC23D',borderRadius:'15px',p:2,
        boxShadow: '3px 3px 30px rgba(0, 0, 0, 0.2)'
        }} >
                  <Message body='dsgsdg' direction='right' color='dark' />
                  <Message body='sdfghdfghdd' direction='left' color='gray' />
                  <Message body='tfgujd wrter  ret erty e tyetety  ety' direction='right' color='dark' />
        </Box> */}
    </Box>
  );
}

export default Orders;
