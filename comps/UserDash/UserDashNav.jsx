import React, { useState, useContext, useEffect } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Grid,
  Typography,
  styled,
  Button,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ColorFulLogo from "../../public/assets/logo/colorful-logo.svg";
import Link from "next/link";
import DashboardSvg from "../../public/assets/userpanel/dashboard.svg";
import Image from "next/image";
import DashboardIcon from "../../public/assets/userpanel/dashboard.svg";
import { useMediaQuery, useTheme } from "@mui/material";
import { object } from "yup";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

const UserDashNav = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [subMenu, setSubMenu] = useState(false)
  let currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  const handleCollapsed = () => {

  }

  const NavCollapser = ({ collapsed }) => {
    console.log("situation of collapser state: ", collapsed);
    return collapsed ? (
      <IconButton
        onClick={() => setCollapsed(false)}
        sx={{
          position: "absolute",
          zIndex: 2,
          right: "-20px",
          top:'30px',
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          background:'#fff'
        }}
      >
        <ArrowForwardIosIcon />
      </IconButton>
    ) : (
      <IconButton
        onClick={() => setCollapsed(true)}
        sx={{
          position: "absolute",
          zIndex: 2,
          right: "-20px",
          top:'30px',
          borderRadius: "50%",
          background: "#fff",
          width: "40px",
          height: "40px",
          background:'#fff'
        }}
      >
        <ArrowBackIosIcon />
      </IconButton>
    );
  };

  const ViolaAccordion = ({ value }) => {
    console.log('this is sub menu state: ', subMenu)
   return ( <Accordion sx={{width:'100%'}}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Box sx={{ width: "100%", display: "flex", alignItems: "center", borderBottom:'none' }}>
          <DashboardIcon />
       <Typography variant="upnavText" mx={3}>
            test
          </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ background: "#F7F7F7", borderRadius: "10px" }}>
        submenu test
      </AccordionDetails>
    </Accordion>
  )
}

  return (
    <Grid
      item
      style={{
        position: "relative",
        background: "#fff",
        boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        width: collapsed ? "60px" : "15%",
        borderRadius: "15px",
        boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
        transition: "1s",
      }}
      pt="90px"
    >
      <NavCollapser collapsed={collapsed} />
      {/* this field is for when menu collapsed */}
      <Box sx={{position:'relative',overflow:'hidden',width: collapsed ? "60px" : 'auto' }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            aligItems: "center",
          }}
        >
          <Box sx={{ width: 80, p:1 }}>
            <ColorFulLogo />
          </Box>
          <Box
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
          >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
              transition: "2s",
                  opacity: collapsed ? 0 : 1,
                }}
              >
            {!collapsed && (
              <>
                <Typography variant="cardDetail">ویولا</Typography>
                <Typography variant="cardDetail">خدمات پرداخت ارزی</Typography>
                </>
            )}
              </Box>
          </Box>
        </Box>
        <Box
        mt={collapsed? 0 : 4}
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
            minWidth:'160px',
          }}
        >
          <ViolaAccordion />
          <ViolaAccordion />
          <ViolaAccordion />
          <ViolaAccordion />
        </Box>
      </Box>
    </Grid>
  );
};

export default UserDashNav;
