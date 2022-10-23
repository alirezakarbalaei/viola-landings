import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Image from "next/image";
import AppSectionImg from "../public/assets/users/1.jpg";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Card } from "@mui/material";

function DownloadApp() {
  let currentBreakPoint = useTheme();
  const lessThanMid = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const lessThanXs = useMediaQuery(currentBreakPoint.breakpoints.down("xs"));
  console.log("breakpoints from download app components: ", lessThanMid);
  return (
    <Box sx={{ position: "relative", overflow: "hidden", my: 20, py: 6 }}>
      <Grid
        container
        sx={{
          height: "auto",
          py: 6,
          mt: 20,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#FFF",
          background: "#fbfcfb",
        }}
      >
        <Grid item sx={{ height: {xs:'10px',sm:'10px',md:'100px'} }}>
          <img
            width={lessThanXs ? "300px" : lessThanMid ? "340px" : "500px"}
            height="auto"
            style={{
              position: "relative",
              top: lessThanXs ? "-150px" : "-250px",
            }}
            src="/assets/mobileApp/main.svg"
          />
        </Grid>

        <Grid item>
          <Box
          pt={5}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "20px",
              mb: 2,
            }}
          >
            <Card
              item
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "16px",
                background: "#F1F3F1",
                transition:'1s',
                width: "150px",
                height: "110px",
                ':hover': {
                  cursor:'pointer',
                  transform:"scale(1.1)",
                  boxShadow:'1px 2px 20px 2px purple',
                  zIndex:'1'
                }
              }}
            >
              <img src="/assets/mobileApp/bazzar.svg" alt="" />
              <Typography variant="subtitle" color="text.primary">
                نمونه 1
              </Typography>
            </Card>
            <Card
              item
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "16px",
                background: "#F1F3F1",
                transition:'1s',
                width: "150px",
                height: "110px",
                ':hover': {
                  cursor:'pointer',
                  transform:"scale(1.1)",
                  boxShadow:'1px 2px 20px 2px purple',
                  zIndex:'1'
                }
              }}
            >
              <img src="/assets/mobileApp/playStore.svg" alt="" />
              <Typography variant="subtitle" color="text.primary">
                نمونه 2
              </Typography>
            </Card>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              justifyContent: "center",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <Card
              item
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "16px",
                background: "#F1F3F1",
                transition:'1s',
                width: "150px",
                height: "110px",
                ':hover': {
                  cursor:'pointer',
                  transform:"scale(1.1)",
                  boxShadow:'1px 2px 20px 2px purple',
                  zIndex:'1'
                }
              }}
            >
              <img src="/assets/mobileApp/android.svg" alt="" />
              <Typography variant="subtitle" color="text.primary">
                نمونه 3
              </Typography>
            </Card>
            <Card
              item
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "16px",
                background: "#F1F3F1",
                transition:'1s',
                width: "150px",
                height: "110px",
                ':hover': {
                  cursor:'pointer',
                  transform:"scale(1.1)",
                  boxShadow:'1px 2px 20px 2px purple',
                  zIndex:'1'
                }
              }}
            >
              <img src="/assets/mobileApp/sibApp.svg" alt="" />
              <Typography variant="subtitle" color="text.primary">
                نمونه 4
              </Typography>
            </Card>
          </Box>
          <Box px={3}>
            <Typography color="#000" mt={4}>
              اپلیکیشن ویولا رو نصب کن ...
            </Typography>
            <Typography color="#000">
              با اپلیکیشن ویولا در هر مکان و زمان، بدون محدودیت به مدیریت سفارش
              های خود بپردازید.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default DownloadApp;
