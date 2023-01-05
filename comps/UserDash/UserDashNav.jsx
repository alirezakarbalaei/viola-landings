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
  IconButton
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ColorFulLogo from "../../public/assets/logo/colorful-logo.svg";
import Link from "next/link";
import DashboardSvg from "../../public/assets/userpanel/dashboard.svg";
import DashboardIcon from "../../public/assets/userpanel/dashboard.svg";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const UserDashNav = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [subMenu, setSubMenu] = useState(false)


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
          background:'#fff',
          boxShadow:'1px 1px 6px 1px rgba(0,0,0, .1)',
          transition:'.8s',
          ":hover" : {
            background:'#6a1b9a',
            color:'white',
          boxShadow:'1px 1px 6px 1px #6a1b9a)',

          }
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
          boxShadow:'1px 1px 6px 1px rgba(0,0,0, .1)',
          width: "40px",
          height: "40px",
          background:'#fff',
          transition:'.8s',
          transform:'rotate(180deg)',
          ":hover" : {
            background:'#6a1b9a',
            color:'white',
          boxShadow:'1px 1px 6px 1px #6a1b9a',

          }
        }}
      >
                <ArrowForwardIosIcon />
      </IconButton>
    );
  };

  const ViolaAccordion = ({ value, props }) => {
    console.log('this is sub menu state: ', subMenu)
   return ( <Accordion sx={{width:'100%',p:1}}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}  sx={{
        '&.Mui-expanded': {
          
   }
      }}  >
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
        width: collapsed ? "60px" : "250px",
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
