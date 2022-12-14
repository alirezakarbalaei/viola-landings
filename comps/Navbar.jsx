import * as React from "react";
import PropTypes from "prop-types";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { makeStyles } from "@mui/styles";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import Image from "next/image";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';
import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Link from "next/link";
import { useRouter } from 'next/router';

const drawerWidth = 240;
const navItems = [
  // {name:'سوالات متداول',path:'/faq'},
  // {name:'راهنمای استفاده',path:'/guide'},
  // { name: "تماس با ما", path: "contactUs" },
  // { name: "درباره ما", path: "/aboutUs" },
  // {name:'قوانین',path:'/privacyPolicy'},
  // {name:'وبلاگ',path:"/"},
  {name:'پشتیبانی',path:"/"},
  {name:'پرداخت بین‌الملل',path:"/"},
  {name:'رمز ارز',path:'/'},
  {name:'کارت‌های اعتباری',path:'/'},
  {name:'خانه',path:"/"},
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
  const router = useRouter();
  const navDirection = useTheme().direction;
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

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
      sx={{ direction: navDirection === "rtl" ? "rtl" : "ltr"}}
    >
      <ElevationScroll>
        <AppBar component="nav" color="transparent">
          <Toolbar sx={{ maxWidth: "xl", mx: "auto", width: "100%" }}>
            <Box
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, display: { xs:'flex',sm: "flex", md: "none" },alignItems: "center" }}
            >
              {/* mobile logo place */}
              <Link href='/userpanel'>
                <Button>
              <AccountCircleOutlinedIcon sx={{ color: "primary.light" }} />
                </Button>
              </Link>
              <Link href='/userpanel'>
                <Button>
              <HeadsetMicOutlinedIcon sx={{  color: "primary.light" }} />
              </Button>
              </Link>
              <Link href='/userpanel'>
                <Button>
              <SearchOutlinedIcon sx={{ color: "primary.light" }} />
              </Button>
              </Link>
            </Box>

            {/* this box is for user profile and search btns */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", sm: "none", md: "flex" },
                alignItems: "center",
              }}
            >
              <Link href='/userpanel'>
                <Button>
              <AccountCircleOutlinedIcon sx={{ color: "primary.light" }} />
                </Button>
              </Link>
              <Link href='/userpanel'>
                <Button>
              <HeadsetMicOutlinedIcon sx={{  color: "primary.light" }} />
              </Button>
              </Link>
              <Link href='/userpanel'>
                <Button>
              <SearchOutlinedIcon sx={{ color: "primary.light" }} />
              </Button>
              </Link>
            </Box>
            <IconButton
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                mr: 2,
                display: { sm: "block", md: "block",lg:'none' },
                color:'#fff',
              }}
            >
              <MenuIcon />
            </IconButton>
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "none",lg:'flex',gap:'20px' },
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
            display: { xs: "block", sm: "block",md:'block' },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              left:'0'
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
