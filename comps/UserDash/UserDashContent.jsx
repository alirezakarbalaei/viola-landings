import React, { useState, useContext, useEffect } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Grid,
  Typography,
  styled,
  Container,
  useMediaQuery,
  useTheme
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ColorFulLogo from "../../public/assets/logo/colorful-logo.svg";
import Link from "next/link";
import DashboardSvg from "../../public/assets/userpanel/dashboard.svg";
import Image from "next/image";
import DashboardIcon from "../../public/assets/userpanel/dashboard.svg";
import { object } from "yup";
import Orders from "./Orders";
import Account from './Account'
import AddressForm from './EditInfo/AddressForm'
import useAxios from "../../hooks/useAxios";
import axios from "axios";

const UserDashContent = ({changeMenu}) => {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const [walletData, setWalletData] = useState(0)
  const [rialWalletLoader, setRialWalletLoader] = useState(false)
  // const {data, isError, isLoading} = useAxios({
  //   method:'get',
  //   url:'/panel/wallet/rial/balance',
  //   body:{},
  //   headers:{}
  // })


  useEffect(() => {
    setRialWalletLoader(true)
    axios.get('http://sample.localhost/api/panel/wallet/rial/balance').then(res => {
      setRialWalletLoader(false)
      console.log('this is rial wallet data: ', res)
      setWalletData(res.data.body.sum)
      console.log('this is wallet data: ', walletData)
    }).catch(err => console.log('this is error: ', err))

console.log('im dash content that retrieves menu change number :  ', changeMenu)
  },[changeMenu])
  return (
    <Grid
      item
      sx={{
        position:'relative',
        display: "flex",
        flexDirection: "column",
        flexGrow: 2,
        width: "calc(100% - 60px)",
        left:lessThanMd ? '60px' : '0',
        background: "#ffffff",
        height: "100vh",
        m: 1,
        p: 4,
        borderRadius: "15px",
        boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "30px",
          display: "flex",
          justifyContent:lessThanMd ? "center": "flex-end",
          gap: "20px",
        }}
      >
        {/* <Box
          sx={{
            display:'flex',
            justifyContent:'space-between',
            alignItems:'center',
            width: "fit-content",
            gap:'20px',
            pt:1,
            pl:1,
            pb:1,
            pr:0,
            height: "40px",
            border: "2px solid #FFC23D",
            borderRadius: "100px",
            background: "#fff",
          }}
        >
          <Typography variant='cardDetail' sx={{fontWeight:500,fontSize:lessThanMd ? '10px' : 'inherit'}} >
          توکن UEAD:
          </Typography>
          <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '12px' : 'inherit'}} >223</Typography>
          <Box sx={{width:'40px',height:'40px'}} >
          <Image
          height='100%'
          width='100%'
            layout='responsive'
            src='/assets/logo/uaed-logo.svg'
            />
          </Box>
        </Box> */}
        <Box
          sx={{
            display:'flex',
            justifyContent:'center',
            alignItems:'center',
            width: "fit-content",
            height: "40px",
            borderRadius: "100px",
            background: "yellow",
            color:'#fff',background:'#25D366',
            p:1
          }}
        >
          <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} mx={1} >موجودی:</Typography>
          <Typography variant='cardDetail' sx={{fontSize:lessThanMd ? '10px' : 'inherit'}} >{walletData} تومان</Typography>
        </Box>
      </Box>
      
      <Box sx={{position:'relative',display:"flex", justifyContent:'center',width:'100%'}}  mt={2} >
{changeMenu === 1 && <Account changeMenu={changeMenu === 1} /> }
{changeMenu === 2 && <AddressForm /> }
{changeMenu === 3 && <Orders /> }
      </Box>

      
    </Grid>
  );
};

export default UserDashContent;
