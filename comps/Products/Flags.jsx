import React from 'react';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";

const Flags = ({ countries }) => {
  const [flag, setFlag] = React.useState('us')
  const handleFlags = (event, newFlag) => {
    setFlag(newFlag)
  }
  return (
    <Grid item sx={{ width: "100%" }} xs={12} sm={12} md={6} lg={6} py={2}>
      <Typography variant="h1" mb={3}>
        لوکیشن را انتخاب کنید
      </Typography>
      <ToggleButtonGroup value={flag} exclusive sx={{ display: "flex", flexDirection: "row", gap: "12px" }} onChange={ handleFlags} >
        {countries.map((country, i) => (
          <ToggleButton
            sx={{
              position: "relative",
              overflow:'hidden',
              background: "red",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2px",
              width: "100%",
              background: "#FFF",
              width: "fit-content",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
              border:'none',
              filter:'grayscale(1)',
              "&:focus" : {
                filter:'grayscale(0)',
              }
            }}
            aria-label ={country.name}
            value={country.name}
            key={i}
          >
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100px",
                height: "70px",
                borderRadius: "10px",
              }}
            >
              {country.countryFlag}
            </Box>
            <Typography variant="cardDetail">{country.name}</Typography>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Grid>
  );
};

export default Flags;
