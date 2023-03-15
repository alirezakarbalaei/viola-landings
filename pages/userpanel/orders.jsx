import React, { useContext, useState, useEffect } from "react";
import {
  Grid,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Button,
  CircularProgress,
  TextField,
  OutlinedInput
} from "@mui/material";
import Message from '../../comps/UserDash/Message'
import OrderMessage from '../../comps/UserDash/Message/orderMessage'
import AuthMessage from '../../comps/UserDash/Message/authMessage'
import useAxios from "../../hooks/useAxios";
import SendIcon from "@mui/icons-material/Send";
import useAuth from "../../hooks/useAuth";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import axios from "axios";
import Image from 'next/image';
// changed

function Orders() {
  const {authLvl} = useAuth()
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const[customMessages, setCustomMessages] = useState()
  const [loading1, setLoading1] = useState(false)



  // openOrder used for unique open close in map function
  const [openOrder, setOpenOrder] = useState(false);

  //order id get order ID from api and set
  const [orderId, setOrderId] = useState(0);

  // open and close orders with this logic:
  // here i got the Order ID from api and store it in orderId state instead of open order
  // that is a boolean value works unique with consition on map function in ui for open and close specific elements
  // if after click orderId value(product ID) was true and openOrder toggle was true and each of them was equal to straight retrived orderId
  // in map function then you can toggle the specific order (open and close with click)
  const orderSelector =  (id, e) => {
    setOrderId(id);
    setOpenOrder(!openOrder);
    // below condition executes when a specific order is open and you want when click on another order
    // prev order get closed and new clicked order toggle correctlly
    if (orderId != id) {
      setOpenOrder(true);
    }
    // const res = await axios.get(`http://sample.localhost/api/panel/order/${id}`)
    setLoading1(true)
    axios.get(`http://sample.localhost/api/panel/order/${id}`).then(res => {
      setLoading1(false)
      if(res.data.data.messages !== null){
        setCustomMessages(res.data.data.messages.items)
      }else{
        setCustomMessages(null)
      }
    })
    
  };

  const [orders, isError, isLoading] = useAxios({
    url: "/panel/orders",
    method: "get",
    body: {},
    headers: {},
  });

  //bellow code is fetchingg each order details
  

  // useEffect(() => {
  //   if (orders && orders.data) {

  //   }
  // }, [orders, orderDetails]);


  return isLoading ? (
    <Box sx={{
      position: "relative",
      display:'flex',
      flexDirection:'column',
      alignItems:'center',
      justifyContent:'center',
      width: "90%",
      height: "100vh",
    }} >
<Image className='violaLoader' width={180} height={180} src='/assets/logo/colorful-logo.svg'  />
    <CircularProgress  color='secondary' />
</Box>
  ) : (
    <>
      {orders.data.data === [] && <Typography>محصولی برای نمایش یافت نشد.</Typography> }
      {/* this is overlaped Box */}

      {/* boxes container */}
      <Box
        sx={{
          position: "relative",
          zIndex: "1",
          top: "15px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          overflowY: "auto",
          direction: "rtl",
          gap: "20px",
          fontWeight: 500,
          color: "#fff",
          background: "#fefefe",
        }}
      >
        {orders.data.data.map((order, i) => (
          //design container for box and box detail every single row
          <Box
            key={i}
            sx={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              color: "#fff",
              cursor: "pointer",
            }}
            data-orderindex={order.ID}
            onClick={(e) => orderSelector(order.ID, e)}
          >
            {/* row container for implementing positions and z-indexes */}
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                right: "50px",
                zIndex: "-1px",
                borderRadius: "8px",
                background: "#646464",
                width: "100%",
                height: openOrder && orderId === order.ID ? "fit-content" : "80px",
                borderRadius: "15px",
                transition: "1s",
                ":hover": {
                  background: "purple",
                },
              }}
            >

              {openOrder && orderId === order.ID ? (
                // this is opened order ticket box
                <Box
                  sx={{
                    position: "relative",
                    overflowY: "scroll",
                    zIndex: 1,
                    maxHeight: "100%",
                    width: "100%",
                    background: "#fefefe",
                    border: "6px solid #FFC23D",
                    borderRadius: "15px",
                    boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.2)",
                    m:1,
                    transition:'1s',
                    direction:'ltr'
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                <Box sx={{width:'100%',height:'30px',color:'#333',p:4,display:'flex',justifyContent:'center', alignItems:'center'}} >{order.productName}</Box>
                <OrderMessage  order={order} direction="right" />
                {authLvl ==='level1' && <AuthMessage order={order} direction="left" color="dark" />}

                {loading1 ? 
                (
                  <>
                  <p style={{color:'#333'}} >Retrieving messages</p>
                  <CircularProgress color="secondary" />
                  </>
                )
                :
                 customMessages !== null && customMessages.map((customMessage, i) => (
                  <Message textDirection='right'  color={customMessage.repliable_type === 'User' ? 'gray' : 'dark'}direction = {customMessage.repliable_type === 'User' ? 'right' : 'left'} text={customMessage.text} adminOrUser={customMessage.repliable_type} />
                ))
                }
                
                  {/* this is message sender */}
                  <OutlinedInput
                    sx={{
                      position: "sticky",
                      bottom: 0,
                      background:'#fff',
                      direction: "ltr",
                      width: "100%",
                      boxShadow: "1px 1px 10px rgba(0, 0, 0, 0.1)",
                    }}
                    type="textarea"
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton sx={{ transform: "rotate(180deg)" }}>
                          <SendIcon color="secondary" />
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                </Box>
              ) : (
                // this is a excerpt of order before you open it
                <Box
                  sx={{
                    display: "flex",
                    flexDirection:lessThanMd ? 'column-reverse' : 'row',
                    justifyContent: "space-between",
                    alignItems:'center',
                    width: "80%",

                  }}
                >
                  <Typography variant="cardDetail" sx={{
          fontSize: lessThanMd ? '16px': 'inherit',

                  }} >{order.created}</Typography>
                  <Typography variant="cardDetail"
                  sx={{
          fontSize: lessThanMd ? '16px': 'inherit',

                  }}
                  >
                    {order.unit_price}
                  </Typography>
                  <Typography variant="cardDetail"
                  sx={{
          fontSize: lessThanMd ? '16px': 'inherit',

                  }}
                  >
                    {order.productName}
                  </Typography>
                </Box>
              )}
            </Box>

            {/* order numberbox  */}
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                width: "80px",
                minHeight: "80px",
                maxHeight: "80px",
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
    </>
  );
}

export default Orders;
