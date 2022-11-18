import React from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import FolderIcon from "@mui/icons-material/Folder";
import DeleteIcon from "@mui/icons-material/Delete";

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
//   ...theme.typography.body2,
//   padding: theme.spacing(1),
//   textAlign: "center",
//   color: theme.palette.text.secondary,
// }));
const heroHeaderPic = {
  width: "80%",
  margin: "50px auto",
  "@media(maxWidth: 900px)": {
    width: "10px",
  },
};

const Demo = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
}));

function WCheroheader({ handleMouseIcon }) {
  const [dense, setDense] = React.useState(false);
  const heroDirection = useTheme().direction;
  return (
    <Box
      sx={{
        height: "auto",
      }}
      style={{
        background: "rgb(111,255,232)",
        background:
          "linear-gradient(80deg, rgba(111,255,232,1) 2%, rgba(82,123,194,1) 22%, rgba(58,12,162,1) 33%, rgba(114,9,182,1) 58%, rgba(58,12,162,0) 88%),linear-gradient(101deg, rgba(114,9,182,0) 5%, rgba(114,9,182,0.5) 19%, rgba(114,9,182,1) 36%, rgba(114,9,182,1) 82%, rgba(111,255,232,1) 100%)",
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          sx={{
            py: 6,
            direction: "rtl",
            // paddingTop:"10px",
            background: "transparent",
            justifyContent: "center",
            alignItems: { sm: "space-between", md: "center" },
            height: { xs: "auto", sm: "auto", md: "100vh" },
          }}
        >
          {/* this grid is for mobile header content */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              flexDirection: { xs: "column" },
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              style={heroHeaderPic}
              src="/assets/worldcup/heroheader/illustration.png"
              alt=""
            />
            {/* start header information in mobile mode */}
            <Box
              sx={{
                display: { xs: "flex", sm: "flex", md: "none" },
                flexDirection: "column",
                alignItems: "center",
                my: 2,
              }}
            >
              <Typography variant="h6" color="text.tritary">
                با ویولا، برنده جام جهانی باش
              </Typography>
              <Typography variant="subtitle" color="text.tritary" mt={2}>
                .خدمات دریافت و پرداخت ارزی ویولا کنار شماست
              </Typography>
              <Button
                  sx={{
                    my: 1,
                    color: "#390CA2",
                    background: "#FFC23D",
                    ":hover": {
                      background: "purple",
                      color: "#fff",
                    },
                    my:3
                  }}
                  variant="contained"
                >
                 شروع بازی‌ها
                </Button>
                <Typography variant="h6" color="text.tritary">
                اسپانسرینگ
              </Typography>
              <Box sx={{display:'flex',gap:'17px',alignItems:'center',my:2}}>
                <Box>
                  <img  width="100px"  src="/assets/worldcup/logos/bloom.png" alt="bloom-logo" />
                </Box>
                <Box>
                  <img width="100px"  src="/assets/worldcup/logos/viola.png" alt="viola-logo" />
                </Box>
              </Box>

                  <Box sx={{display:'flex',flexDirection:'column',alignItems:'flex-end'}}>
                  <List>
                <ListItem>
                  <Typography variant="subtitle" color="text.tritary" mx={2}>
                    .زمان تکمیل هر بازی، پیش از شروع بازی است
                  </Typography>
                  <ListItemIcon>
                    <img src="/assets/worldcup/icons/time.svg" alt="" />
                  </ListItemIcon>
                </ListItem>
              </List>

              <List>
                <ListItem>
                  <Typography variant="subtitle" color="text.tritary" mx={2}>
                    .به ازای هر پیش‌بینی صحیح امتیاز کسب کنید
                  </Typography>
                  <ListItemIcon>
                    <img src="/assets/worldcup/icons/plus-one.svg" alt="" />
                  </ListItemIcon>
                </ListItem>
              </List>

              <List>
                <ListItem>
                  <Typography variant="subtitle" color="text.tritary" mx={2}>
                    .امتیازات شما در هر مرحله جمع خواهد شد و جوایز به نفرات برتر
                    اعطاء خواهد شد
                  </Typography>
                  <ListItemIcon>
                    <img src="/assets/worldcup/icons/award.svg" alt="" />
                  </ListItemIcon>
                </ListItem>
              </List>
                  </Box>
       
            </Box>


            {/* end header information in mobile mode */}
          </Grid>

          {/* this grid is for desktop header content */}
          <Grid
            item
            sx={{ direction: heroDirection === "rtl" ? "rtl" : "ltr" }}
            xs={12}
            md={6}
          >
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "flex" },
                flexDirection: "column",
                alignItems: "flex-end",
              }}
              px={3}
            >
              <Typography my={3} variant="h5" color="text.tritary">
                با ویولا، برنده جام جهانی باش
              </Typography>
              <Typography variant="subtitle" color="text.tritary" my={3}>
                .تا پایان جام با انجام ۳ بازی پیش‌بینی، صعود و بازی‌های ایران
                جوایز نفیس برنده شوید
              </Typography>
              <List>
                <ListItem>
                  <Typography variant="subtitle" color="text.tritary" mx={2}>
                    .زمان تکمیل هر بازی، پیش از شروع بازی است
                  </Typography>
                  <ListItemIcon>
                    <img src="/assets/worldcup/icons/time.svg" alt="" />
                  </ListItemIcon>
                </ListItem>
              </List>

              <List>
                <ListItem>
                  <Typography variant="subtitle" color="text.tritary" mx={2}>
                    .به ازای هر پیش‌بینی صحیح امتیاز کسب کنید
                  </Typography>
                  <ListItemIcon>
                    <img src="/assets/worldcup/icons/plus-one.svg" alt="" />
                  </ListItemIcon>
                </ListItem>
              </List>

              <List>
                <ListItem>
                  <Typography variant="subtitle" color="text.tritary" mx={2}>
                    .امتیازات شما در هر مرحله جمع خواهد شد و جوایز به نفرات برتر
                    اعطاء خواهد شد
                  </Typography>
                  <ListItemIcon>
                    <img src="/assets/worldcup/icons/award.svg" alt="" />
                  </ListItemIcon>
                </ListItem>
              </List>

              <Box sx={{display:'flex',gap:'17px'}} >
              <Button
                  sx={{ my: 1, color: "#fff" }}
                  variant="outlined"
                  color="btnBackground"
                >
                  مشاهده جوایز
                </Button>
                <Button
                  sx={{
                    my: 1,
                    color: "#390CA2",
                    background: "#FFC23D",
                    ":hover": {
                      background: "purple",
                      color: "#fff",
                    },
                  }}
                  variant="contained"
                >
                  ثبت سفارش
                </Button>
              </Box>
            </Box>
            {/* <Calculator /> */}
          </Grid>
        </Grid>
        <Box
          sx={{
            position: "absolute",
            left: "0",
            right: "0",
            width: "100%",
            display: { xs: "none", sm: "none", md: "flex", lg: "flex" },
            justifyContent: "center",
            alignItems: "center",
            bottom: { md: "-10px" },
            py: 2,
          }}
        >
          <svg
            onClick={handleMouseIcon}
            style={{ cursor: "pointer" }}
            width="41"
            height="64"
            viewBox="0 0 41 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.5 36.6666C27.3833 36.6666 33 31.0499 33 24.1666V15.8333C33 8.94992 27.3833 3.33325 20.5 3.33325C13.6167 3.33325 8 8.94992 8 15.8333V24.1666C8 31.0499 13.6167 36.6666 20.5 36.6666Z"
              stroke="#FBFCFB"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M20.5 18.3333C19.1167 18.3333 18 17.2167 18 15.8333V12.5C18 11.1167 19.1167 10 20.5 10C21.8667 10 23 11.1167 23 12.5V15.8333C23 17.2167 21.8667 18.3333 20.5 18.3333Z"
              stroke="#FBFCFB"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M20.5 9.99992V3.33325"
              stroke="#FBFCFB"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <animate
              attributeType="opacity"
              attributeName="fill"
              dur="4s"
              to="transparent"
            />
            <animate
              attributeType="CSS"
              attributeName="opacity"
              from="1"
              to="0"
              dur="6s"
              repeatCount="indefinite"
            />
            <path
              d="M20.5 57.5C20.0447 57.5 19.5899 57.3245 19.2452 56.9798L13.8119 51.5465C13.7904 51.525 13.7771 51.4942 13.7771 51.4584C13.7771 51.4225 13.7904 51.3918 13.8119 51.3703C13.8334 51.3487 13.8642 51.3354 13.9 51.3354C13.9359 51.3354 13.9666 51.3487 13.9881 51.3703L19.4215 56.8036C20.0167 57.3988 20.9833 57.3988 21.5786 56.8036L27.0119 51.3703C27.0334 51.3487 27.0642 51.3354 27.1 51.3354C27.1359 51.3354 27.1666 51.3487 27.1881 51.3703C27.2097 51.3918 27.2229 51.4225 27.2229 51.4584C27.2229 51.4942 27.2097 51.525 27.1881 51.5465L21.7548 56.9798C21.4101 57.3245 20.9553 57.5 20.5 57.5Z"
              fill="#292D32"
              stroke="#FBFCFB"
            />
          </svg>
        </Box>
      </Container>
    </Box>
  );
}

export default WCheroheader;
