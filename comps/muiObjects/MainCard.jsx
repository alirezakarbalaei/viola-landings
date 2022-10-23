import React from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const cardContainer = {
  display: "flex",
  margin: "64px auto",
};
const cardBackground = {
  position: "relative",
  borderRadius: "16px",
  background:
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(62, 120, 171, 0.2) 100%)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexGrow: 1,
};

const cardDescription = {
  color: "black",
};

function MainCard({
  iconPath = "1",
  iconOverlayPath = "2",
  title = "3",
  description = "4",
  invert = false,
}) {
  return (
    <Grid
      position="relative"
      container
      style={cardContainer}
      sx={{ flexDirection: invert ? "row-reverse" : "row" }}
    >
      <Grid position="relative" item style={cardBackground} md={6}>
        <img src={iconPath} alt="" />

        <Box
          sx={{
            display: { xs: "none", md: "none", lg: "none",xl:"flex" },
            width:"inherit",
            position: "absolute",
            alignItems: "center",
            right: invert ? "460px" : "-124px",
          }}
        >
          <img
            style={{ 
              margin: "30px",
              width:"200px"
             }}
            src={iconOverlayPath}
            alt=""
          />
        </Box>
      </Grid>
      <Grid item style={cardDescription} py={3} md={6} sx={{ px: "20px" }}>
        <Typography variant="h5" color="text.primary">
          {title}
        </Typography>
        <p>{description}</p>
      </Grid>
    </Grid>
  );
}

export default MainCard;
