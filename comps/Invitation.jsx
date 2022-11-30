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
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

function Invitation() {
  let currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const lessThanXs = useMediaQuery(currentBreakPoint.breakpoints.down("xs"));
  return (
    <Grid
      container
      sx={{
        position: "relative",
        bottom: "10px",
        overflow: "hidden",
        display: "flex",
        justifyContent: "space-between",
        mt: 15,
        px: 2,
        height: { xs: "auto", sm: "auto", md: "60px" },
        width: "100%",
        flexDirection: "row",
        background: "#FFC23D;",
      }}
    >
      <Grid
        item
        xs={12}
        sm={12}
        md={10}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: {
            xs: "center",
            sm: "center",
            md: "none",
            lg: "none",
          },
        }}
      >
        <Typography
          variant="p"
          sx={{ fontSize: lessThanMd ? "14px" : "18px", color: "#FFFFFF" }}
        >
          با دعوت دوستان خود به استفاده از خدمات ویولا، شارژ و تخفیف‌های هیجان
          انگیز بگیرید.
        </Typography>
      </Grid>

      <Grid
        item
        xs={12}
        sm={12}
        md={2}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          my: { xs: 2, sm: 2, md: 0, lg: 0 },
        }}
      >
        <Button
          variant="contained"
          sx={{
            borderRadius: "100px",
            width: "255px",
            height: "41px",
            fontWeight: "500",
            background: "#8F00FF",
            color: "#FFF",
            fontSize: lessThanMd ? "14px" : "14px",
          }}
        >
          دعوت و دریافت
        </Button>
      </Grid>
    </Grid>
  );
}

export default Invitation;
