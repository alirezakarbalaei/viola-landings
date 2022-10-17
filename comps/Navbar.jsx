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
import SearchIcon from "@mui/icons-material/Search";
import { useTheme } from "@mui/material/styles";

const drawerWidth = 240;
const navItems = ["وبلاگ", "وبلاگ", "تماس با ما", "درباره ما", "خدمات ما"];

function ElevationScroll(props) {
  const { 
    children ,
    fadeIn,
    fadeOut,
    bgColorBefore, 
    bgColorAfter ,
    textColorBefore,
    textColorAfter
  } 
  = 
  { 
  fadeIn: "0.3s ease-in",
  fadeOut: "0.3s ease-out",
  bgColorBefore: "transparent",
  bgColorAfter: "#390CA2" , 
  textColorBefore: "black",
  textColorAfter: "white",
  ...props};

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
    style: {
      backgroundColor: trigger ? bgColorAfter : bgColorBefore,
      color: trigger ? textColorAfter : textColorBefore,
      transition: trigger ? fadeIn : fadeOut
    }
  });
}


function Navbar(props) {
  const navDirection = useTheme().direction;
  console.log("this is nav direction: ",navDirection)
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        in drawer
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: "center" }}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;

  return (
    <Box position="absolute" sx={{direction: navDirection === 'rtl' ? "ltr" : "rtl"}} >
      <ElevationScroll>
        <AppBar component="nav" color="transparent">
          <Toolbar
            sx={{
              position: "relative",
              width: "100%",
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Box
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, display: { sm: "flex", md: "none" } }}
            >
              {/* mobile logo place */}
              <Image
    
                src="/assets/logo/colorful-logo.svg"
                alt="Picture of the author"
                width={30}
                height={30}
              />
            </Box>
            
            {/* this box is for user profile and search btns */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", sm: "flex", md: "flex" },
                alignItems: "center",
              }}
            >
              <Button sx={{ mx: 1 }} color="textcolor">
                ثبت سفارش
              </Button>
              <Button sx={{ mx: 1,color:'#390CA2' }} variant="contained" color="btnBackground">
                حساب کاربری
              </Button>
              <SearchIcon />
            </Box>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ display: { xs: "none", sm: "flex" },alignItems:{sm:"center"} }}>
              {navItems.map((item) => (
                <Button key={item} sx={{ color: "#fff" }}>
                  {item}
                </Button>
              ))}
              {/* this is desktop logo */}
              <img
                src="/assets/logo/white-logo.svg"
                alt="Picture of the author"
                width={30}
                height={30}
                layout="fill"
              />
            </Box>
          </Toolbar>
        </AppBar>
      </ElevationScroll>

      <Box component="nav">
        <Drawer
          anchor={navDirection === 'rtl' ? 'left':'right'}
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              right: navDirection === 'rtl' ? '0px': 'inherit',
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
