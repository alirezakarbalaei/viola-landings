import React, { useState, useEffect, useContext } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Button,
  Grid,
  Typography,
  Toolbar,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Drawer,
  Box,
  AppBar,
  IconButton,
  Popper,
  Avatar,
  useTheme,
  useScrollTrigger,
  CircularProgress
} from "@mui/material";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";
import Link from "next/link";
import { useRouter } from "next/router";
import { ClickAwayListener } from '@mui/base'
import Fade from '@mui/material/Fade';
import useAuth from "../hooks/useAuth";
import useAxios from "../hooks/useAxios";
import AuthContext from "../context/AuthContext";


const drawerWidth = 240;
const navItems = [
  // {name:'سوالات متداول',path:'/faq'},
  // {name:'راهنمای استفاده',path:'/guide'},
  { name: "تماس با ما", path: "contactUs" },
  { name: "درباره ما", path: "/aboutUs" },
  // {name:'قوانین',path:'/privacyPolicy'},
  // {name:'وبلاگ',path:"/"},
  { name: "پشتیبانی", path: "/" },
  // { name: "پرداخت بین‌الملل", path: "/products/gift-cards" },
  // { name: "رمز ارز", path: "/" },
  // { name: "کارت‌های اعتباری", path: "/" },
  { name: "خانه", path: "/" },
];

function ElevationScroll(props) {
  const {
    children,
    fadeIn,
    fadeOut,
    bgColorBefore,
    bgColorAfter,
    textColorBefore,
    textColorAfter,
  } = {
    fadeIn: "0.3s ease-in",
    fadeOut: "0.3s ease-out",
    bgColorBefore: "#673ab7",
    bgColorAfter: "#673ab7",
    textColorBefore: "#fff",
    textColorAfter: "#fff",
    ...props,
  };

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
    style: {
      background: trigger ? bgColorAfter : bgColorBefore,
      color: trigger ? textColorAfter : textColorBefore,
      transition: trigger ? fadeIn : fadeOut,
    },
  });
}

function Navbar(props) {
  const {
    authenticated,
    userInformation,
    openPopper,
    setOpenPopper,
    logOut,
    loading,
    fetchAccountPopper
  } = useAuth()
  const { userAuth, setUserAuth } = useContext(AuthContext)
  const [anchorEl, setAnchorEl] = React.useState(null); //for account popper
  const [arrowRef, setArrowRef] = useState(null); // its for popper arrow
  const router = useRouter();
  const navDirection = useTheme().direction;
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };


  // start the avatar color and word generator function
  function stringToColor(string) {
    let hash = 0;
    let i;

    /* eslint-disable no-bitwise */
    for (i = 0; i < string.length; i += 1) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = "#";

    for (i = 0; i < 3; i += 1) {
      const value = (hash >> (i * 8)) & 0xff;
      color += `00${value.toString(16)}`.slice(-2);
    }
    /* eslint-enable no-bitwise */

    return color;
  }

  function stringAvatar(name) {
    return {
      sx: {
        bgcolor: stringToColor(name),
      },
      children: `${name.split(" ")[0][0]}`,
    };
  }
  // end the avatar color and word generator function




  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper((prev) => !prev)
  }

  const canBeOpen = openPopper && Boolean(anchorEl);
  const id = canBeOpen ? 'transition-popper' : undefined;

  const handleClickAway = () => {
    setOpenPopper(false );
  }

  const ViolaPopper = ({}) => (
 
    <ClickAwayListener onClickAway={handleClickAway}>
    <Popper
     anchorEl={anchorEl} transition
    id={id}
      open={openPopper}
      sx={{zIndex:1100,position:'absolute',
      boxShadow:' 3px 3px 30px rgba(0, 0, 0, 0.1)'
      }}
    >

    {({ TransitionProps   }) => (
   <Fade  {...TransitionProps } timeout={false} >
   {loading ?
    <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems:'center',
          width: "300px",
          p:3,
          background:'#fff',
          borderRadius:'15px'
        }}
      >
   <CircularProgress />
   </Box>
   :
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "300px",
          p:3,
          background:'#fff',
          borderRadius:'15px'
        }}
      >
    {userAuth.authenticated && <Box sx={{display:'flex', alignItems:'center'}} my={2} >
   <Avatar sx={{ width: 56, height: 56 }} {...stringAvatar(`${userAuth.userInformation.userName !== null ? userAuth.userInformation.userName : 'کاربرگرامی'}`)} />
        <Typography variant="cardDetail" mx={2} >{userAuth.userInformation.userName !== null ? userAuth.userInformation.userName : 'کاربرگرامی'}</Typography>
   </Box>}
      {userAuth.authenticated && <Divider variant="middle" sx={{mb:2}} />}
      { !userAuth.authenticated && <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', gap:'10px'}}  >
      <Link href='/auth' >
      <Button variant='text' onClick={() => setOpenPopper(false)} >
      ورود یا ثبت نام
      </Button>
      </Link>
      </Box>}
      
      { userAuth.authenticated && <Link href='/userpanel' >
      <Button variant='text' textAlign='center'  onClick={() => setOpenPopper(false)} >
         داشبورد
      </Button>
      </Link>}
      <Link href='/' >
      <Button variant='text' textAlign='center'  onClick={() => setOpenPopper(false)}>
        گردونه شانس
      </Button>
      </Link>
      <Link href='/' >
      <Button variant='text' textAlign='center' onClick={() => setOpenPopper(false)}>
        پشتیبانی
      </Button>
      </Link>
      { userAuth.authenticated && 
      <Button variant='text' textAlign='center' onClick={logOut} >
        خروج
      </Button>
      }
      </Box>
   }
</Fade>
    )}
    </Popper>
    </ClickAwayListener>
    
  );

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <img
        style={{ padding: "10px" }}
        width={90}
        height={90}
        layout="fill"
        src="/assets/logo/colorful-logo.svg"
      />
      <Divider />
      <List>
        {/* these navs shown in mobile hamburger menu */}
        {navItems.map((item, index) => (
          <ListItem key={index} disablePadding>
            <Link href={item.path}>
              <ListItemButton sx={{ textAlign: "center" }}>
                <ListItemText primary={item.name} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;
  

  return (
    <Box
      position="absolute"
      sx={{ direction: navDirection === "rtl" ? "rtl" : "ltr" }}
    >
      <ElevationScroll>
        <AppBar component="nav" color="transparent">
          <Toolbar sx={{ maxWidth: "xl", mx: "auto", width: "100%" }}>
            <Box
              variant="h6"
              component="div"
              sx={{
                flexGrow: 1,
                display: { xs: "flex", sm: "flex", md: "none" },
                alignItems: "center",
              }}
            >
              {/* mobile logo place */}
              {/* <Link href='/userpanel'> */}
              <Button aria-describedby={id} type="button" onClick={handleClick}  >
                <AccountCircleOutlinedIcon sx={{ color: "primary.light" }} />
              </Button>
              {/* </Link> */}
              {/* <Link href="/userpanel">
                <Button>
                  <HeadsetMicOutlinedIcon sx={{ color: "primary.light" }} />
                </Button>
              </Link> */}
              {/* <Link href="/userpanel">
                <Button>
                  <SearchOutlined sx={{ color: "primary.light" }} />
                </Button>
              </Link> */}
            </Box>

            {/* this box is for user profile and search btns */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", sm: "none", md: "flex" },
                alignItems: "center",
              }}
            >
              <Button aria-describedby={id} type="button" onClick={handleClick} >
                <AccountCircleOutlinedIcon sx={{ color: "primary.light" }} />
              </Button>
              { openPopper && <ViolaPopper/>}
              {/* <Link href="/userpanel">
                <Button>
                  <HeadsetMicOutlinedIcon sx={{ color: "primary.light" }} />
                </Button>
              </Link> */}
              {/* <Link href="/userpanel">
                <Button>
                  <SearchOutlined sx={{ color: "primary.light" }} />
                </Button>
              </Link> */}
            </Box>
            <IconButton
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                mr: 2,
                display: { sm: "block", md: "block", lg: "none" },
                color: "#fff",
              }}
            >
              <MenuIcon />
            </IconButton>
            <Box
              sx={{
                display: {
                  xs: "none",
                  sm: "none",
                  md: "none",
                  lg: "flex",
                  gap: "20px",
                },
                alignItems: { sm: "center" },
              }}
            >
              {/* these navs are shown in desktop mode */}
              {navItems.map((item, index) => (
                <Link key={index} href={item.path}>
                  {item.name}
                </Link>
              ))}
              {/* this is desktop logo */}
              <img
                src="/assets/logo/white-logo.svg"
                alt="Picture of the author"
                width={40}
                height={40}
                layout="fill"
              />
            </Box>
          </Toolbar>
        </AppBar>
      </ElevationScroll>

      <Box component="nav">
        <Drawer
          anchor={navDirection === "rtl" ? "left" : "right"}
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", sm: "block", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              left: "0",
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Box component="main" sx={{ p: 3 }}>
        <Toolbar />
      </Box>
    </Box>
  );
}

export default Navbar;
