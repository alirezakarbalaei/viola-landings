import * as React from "react";
import {Box, Grid, Typography } from "@mui/material";
import Calculator from "./violaObjects/Calculator";

function LandingClac() {
  return <Box sx={{mt: 18, mb: 5, width: "100%" }}>
    <Calculator where={true} />
  </Box>;
}

export default LandingClac;
