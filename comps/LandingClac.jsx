import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./violaObjects/BasicCard";
import Travel from "../public/assets/services/travel.svg";
import Embassy from "../public/assets/services/embassy.svg";
import Gaming from "../public/assets/services/gaming.svg";
import University from "../public/assets/services/university.svg";
import Brokerage from "../public/assets/services/Brokerage.svg";
import PublicPayment from "../public/assets/services/publicPayment.svg";
import Calculator from "./violaObjects/Calculator";

function LandingClac() {
  return <Box sx={{mt: 18, mb: 5, width: "100%" }}>
    <Calculator where={true} />
  </Box>;
}

export default LandingClac;
