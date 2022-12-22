import {useState} from 'react';
import {Typography, Box, Grid, Button, ToggleButtonGroup, ToggleButton} from "@mui/material";
import { styled } from "@mui/material/styles";


const Flags = ({ prices, handlePrices }) => {
  const [flag, setFlag] = useState(prices[0].countryCode)


  
  return (
    <Grid item sx={{ width: "100%" }} xs={12} sm={12} md={6} lg={6} py={2}>
      <Typography variant="h1" mb={3}>
        لوکیشن را انتخاب کنید
      </Typography>
      <ToggleButtonGroup value={flag} exclusive sx={{ display: "flex", flexDirection: "row", gap: "12px" }} >
        {prices.map((price, i) => (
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
              transition:'.5s',
              opacity:0.3,
              filter:'grayscale(1)',
              "&.Mui-selected" : {
                filter:'grayscale(0)',
                opacity:1
              },
              '&.MuiToggleButtonGroup-grouped' : {
                borderRadius:'15px !important'
              },
              ":hover" : {
                textShadow:'2px 2px 20px purple',
                transform:'scale(1.1)'
              }
            }}
            onClick={() => {setFlag(price.countryCode); handlePrices(price) }}
            aria-label ={price.countryCode}
            value={price.countryCode}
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
            <img src={`/assets/flags/${price.countryCode}.svg`} alt="" />
            </Box>
            <Typography variant="cardDetail">{price.countryName}</Typography>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Grid>
  );
};

export default Flags;
