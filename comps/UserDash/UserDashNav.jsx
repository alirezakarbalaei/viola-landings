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
  useMediaQuery,
  useTheme
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ColorFulLogo from "../../public/assets/logo/colorful-logo.svg";
import Link from "next/link";
import DashboardIcon from '@mui/icons-material/DashboardOutlined';
import User from "../../public/assets/userpanel/user.svg";
import Giftcard from "../../public/assets/userpanel/giftcard.svg";
import Ticket from "../../public/assets/userpanel/ticket.svg";
import Internationalpayment from "../../public/assets/userpanel/internationalpayment.svg";
import Cryptoservices from "../../public/assets/userpanel/cryptoservices.svg";
import Charge from "../../public/assets/userpanel/charge.svg";
import Account from '@mui/icons-material/PersonOutlineOutlined';
import Orders from '@mui/icons-material/AssignmentOutlined';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import About from '@mui/icons-material/HelpCenterOutlined';
import CustomPayment from '@mui/icons-material/DashboardCustomizeOutlined';

const UserDashNav = () => {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  const [collapsed, setCollapsed] = useState(true);

  const menuList = [
    {
      menuname:'داشبورد',
    submenu:false,
    icon:<DashboardIcon />,
    menuName:'',
    subMenu:[
      {
        subMenuName:'مثال'
      }
    ]
  },
    {
      menuname:'حساب کاربری',
    submenu:false,
    icon:<Account />,
    menuName:'',
    subMenu:[
      {
        subMenuName:'مثال'
      }
    ]
  },
    {
    menuname:'سفارشات',
    submenu:false,
    icon:<Orders />,
    menuName:'',
    subMenu:[
      {
        subMenuName:'مثال'
      }
    ]
  },
    {
    menuname:'پرداخت کاستوم',
    submenu:false,
    icon:<CustomPayment />,
    menuName:'',
    subMenu:[
      {
        subMenuName:'مثال'
      }
    ]
  },
    {
      menuname:'درباره ویولا',
    submenu:false,
    icon:<About />,
    menuName:'',
    subMenu:[
      {
        subMenuName:'مثال'
      }
    ]
  },


]

  const NavCollapser = ({ collapsed }) => {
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
          transform:'rotate(180deg)',
          transition:'.8s',
          ":hover" : {
            background:'#6a1b9a',
            color:'white',
          boxShadow:'1px 1px 6px 1px #6a1b9a)',

          }
        }}
      >
        <ArrowBackIosIcon  />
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
          ":hover" : {
            background:'#6a1b9a',
            color:'white',
          boxShadow:'1px 1px 6px 1px #6a1b9a',

          }
        }}
      >
                <ArrowBackIosIcon  />
      </IconButton>
    );
  };

  const ViolaAccordion = (props) => {

   

   return ( <Accordion 
  //  data-id= {props.menuId}
  //  onClick={getMenuId}
        disableGutters={props.subMenu}
    sx={{width:'100%',p:1}}>
      <AccordionSummary   
      //expandIcon={<ExpandMoreIcon />}
      expanded={false}
        sx={{
        '&.Mui-expanded': {
   },
   '&.Mui-selected': {
        color:'red'
      }
      }} 
      
       >
           <Box 
        sx={{ width: "100%", display: "flex", alignItems: "center", borderBottom:'none' }}>
          {props.icon}
          {!props.collapsed
            &&
       <Typography variant="p" sx={{fontSize:'14px'}} mx={1}>
            {props.menuname}
          </Typography>
          }
        </Box>
      </AccordionSummary>
      {props.submenu
            &&<AccordionDetails sx={{ background: "#F7F7F7", borderRadius: "10px" }}>
        {/* {props.subMenuName} */}
      </AccordionDetails>}
    </Accordion>
  )
}

const getMenuId = e => {

  console.log(';: ',e.target)
}

  return (
    <Grid
      item
      style={{
        position:lessThanMd ? 'absolute' : 'relative',
        zIndex:'2',
        right: lessThanMd ? collapsed ? '-40px' : '0' : 'inherit',
        background: '#fff',
        boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
        height: "100vh",
        display: 'flex',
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
      <Box sx={{position:'relative',overflow:'hidden',width: collapsed ? "60px" : 'auto',
        opacity: lessThanMd ? collapsed ? '0' : '1' : 'inherit',
    
       }}>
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
        {
          menuList.map((menuItem , i)=>(
          <ViolaAccordion data-test={menuItem} onClick={(e) => getMenuId(e)} collapsed={collapsed} key={i} menuId={i} {...menuItem} />
          ))
        }      
        </Box>
      </Box>
    </Grid>
  );
};

export default UserDashNav;
