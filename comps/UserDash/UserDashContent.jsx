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
import { object } from "yup";




const UserDashContent = () => {
  return (
    <Grid item  sx={{display:'flex',flexGrow:2,width:'80%',background:'#ffffff',height:'100vh',mx:3,p:4, borderRadius:'15px', boxShadow:'3px 3px 30px rgba(0, 0, 0, 0.1)'}} >
        fake dash content
    </Grid>
  )
}

export default UserDashContent