import React, { useState, useContext, useEffect } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Grid,
  Typography,
  styled
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ColorFulLogo from "../../public/assets/logo/colorful-logo.svg";
import Link from 'next/link';
import DashboardSvg from '../../public/assets/userpanel/dashboard.svg';
import Image from 'next/image';
import DashboardIcon from '../../public/assets/userpanel/dashboard.svg'
import { useMediaQuery, useTheme } from '@mui/material';
import {authLevels} from './authLevels'
import { object } from "yup";




const UserDashNav = () => {
  const [userLevel, setUserLevel] = useState('level1')
  const [menuLinks, setMenuLinks] = useState(authLevels)
  let currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  console.log('auth levels: ', menuLinks);

  const ViolaAccordion = ({value}) => (
    <Accordion>
        <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        >
        <Box sx={{ width:'100%',display:'flex',alignItems:'center'}} >
        <DashboardIcon/>
          <Typography variant="upnavText" mx={3} >test</Typography>
        </Box>
        </AccordionSummary>
        <AccordionDetails sx={{background:'#F7F7F7',borderRadius:'10px'}} >
          submenu test
        </AccordionDetails>
       </Accordion>
  )

  return (
    <Box
      style={{
        position: "absolute",
        background: "#fff",
        boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
        width: {xs:'40%',sm:'40%',md:'20%',lg:'20%'},
        height: "100vh",
      }}
      pt="90px"
      px={2}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          aligItems: "center",
        }}
      >
        <Box sx={{ width: 80 }}>
          <ColorFulLogo />
        </Box>
  <Box sx={{display:'flex', flexDirection:'column', justifyContent:'flex-end'}} >
  <Typography variant="cardDetail">
        ویولا
        </Typography>
        <Typography variant="cardDetail">خدمات پرداخت ارزی</Typography>
  </Box>
      </Box>

      <Box mt={4}>
      <Link href='/userpanel' >
          داشبورد
      </Link>
       {authLevels.map((value ,index) => (
        <ViolaAccordion value={value}  />
       ))}
      </Box>
    </Box>
  );
};

export default UserDashNav;
