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

const UserDashNav = () => {
  return (
    <Box
      style={{
        position: "absolute",
        background: "#fff",
        boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
        width: "20%",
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
       
       <Accordion>
        <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        >
          ef
        </AccordionSummary>
        <AccordionDetails>
          dsgfghfgds
          dsgfghfgds
          dsgfghfgds
        </AccordionDetails>
       </Accordion>
      </Box>
    </Box>
  );
};

export default UserDashNav;
