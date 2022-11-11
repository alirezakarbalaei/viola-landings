import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles";
import Divider from "@mui/material/Divider";
import { Button } from "@mui/material";

const currencies = [
  {
    value: "دلار آمریکا",
    label: "$",
    flag: "/assets/flags/usa.svg",
  },
  {
    value: "دلار کانادا",
    label: "€",
    flag: "/assets/flags/canada.svg",
  },
  {
    value: "ین ژاپن",
    label: "฿",
    flag: "/assets/flags/japan.svg",
  },
  {
    value: "ریال ایران",
    label: "¥",
    flag: "/assets/flags/iran.svg",
  },
];

function Calculator() {
  const calculatorDir = useTheme().direction;
  const [currency, setCurrency] = React.useState("دلار آمریکا");

  const handleChange = (event) => {
    setCurrency(event.target.value);
  };

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        direction:'ltr',
        flexDirection: "column",
        justifyContent: "center",
        padding: "24px 16px",
        gap: "10px",
        width: "100%",
        border: "1px solid gray",
        backdropFilter: "blur(24px)",
        borderRadius: "16px",
      }}
    >
      <Typography variant="subtitle" color="text.tritary">
        قیمت های لحظه ای ویولا
      </Typography>

      <Box sx={{ display: "flex", gap: "4px" }}>
        <TextField
          id="outlined-textarea"
          placeholder="مقدار مورد نظر خود را وارد کنید"
          sx={{
            display: "inline-flex",
            flexGrow: 1,
            "& .MuiInputBase-root": {
              border: "none",
              height: "60px",
              maxHeight: "60px",
              background:
                "linear-gradient(93.8deg, rgba(255, 255, 255, 0.24) -37.53%, rgba(255, 255, 255, 0.24) -37.51%, rgba(255, 255, 255, 0.08) 133.93%)",
              backdropFilter: "blur(20px)",
            },
            "& .MuiInputBase-input": {
              color: "white",
            },
          }}
        />

        <TextField
          id="outlined-select-currency"
          select
          value={currency}
          defaultValue={currency}
          onChange={handleChange}
          //   helperText="Please select your currency"
          SelectProps={{ MenuProps: { disableScrollLock: true } }}
          sx={{
            width: "30%",
            display: "inline-flex",
            justiftyContent: "space-between",

            "& .MuiInputBase-root": {
              height: "60px",
              maxHeight: "60px",
              color: "white",
              background:
                "linear-gradient(93.8deg, rgba(255, 255, 255, 0.24) -37.53%, rgba(255, 255, 255, 0.24) -37.51%, rgba(255, 255, 255, 0.08) 133.93%)",
              backdropFilter: "blur(20px)",
            },
            "& .MuiSvgIcon-root": {
              color: "white",
            },
          }}
        >
          {currencies.map((option) => (
            <MenuItem
              sx={{ display: "flex", justifyContent: "center" }}
              key={option.value}
              value={option.value}
            >
              <Box
                sx={{
                  position: "relative",
                  left: "0",
                  right: { xs: "0", md: "-6px" },
                  top: "0",
                  bottom: "0",
                  display: "flex",
                  flexDirection: {
                    xs: "column",
                    sm: "column",
                    md: "column",
                    lg: "row",
                  },
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: { xs: "10px", md: "1rem" },
                }}
              >
                <img
                  width={25}
                  src={option.flag}
                  style={{ margin: "2px 15px" }}
                  alt={option.value}
                />
                {option.value}
              </Box>
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <Box sx={{ display: "flex", gap: "4px" }}>
        <TextField
          id="outlined-textarea"
          placeholder="0"
          sx={{
            display: "inline-flex",
            flexGrow: "1",
            "& .MuiInputBase-root": {
              height: "60px",
              maxHeight: "60px",
              background:
                "linear-gradient(93.8deg, rgba(255, 255, 255, 0.24) -37.53%, rgba(255, 255, 255, 0.24) -37.51%, rgba(255, 255, 255, 0.08) 133.93%)",
              backdropFilter: "blur(20px)",
            },
            "& .MuiInputBase-input": {
              color: "white",
            },
          }}
        />
        <Box
          sx={{
            position: "relative",
            width: "30%",
            height: "60px",
            maxHeight: "60px",
            borderRadius: "4px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "text.tritary",
            fontSize: { xs: "10px", md: "1rem" },
            background: 'linear-gradient(93.8deg, rgba(255, 255, 255, 0.24) -37.53%, rgba(255, 255, 255, 0.24) -37.51%, rgba(255, 255, 255, 0.08) 133.93%)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <Box
            sx={{
              position: "absolute",
              left: "0",
              right: { xs: "16px", md: "0" },
              top: "0",
              bottom: "0",
              display: "flex",
              flexDirection: { xs: "column", md: "column", lg: "row" },
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              width={25}
              src={currencies[3].flag}
              alt={currencies[3].flag}
              style={{ margin: "2px 15px" }}
            />
            دلار ایران
          </Box>
        </Box>
      </Box>
      <Button
                sx={{ my: 3, color: "#390CA2",background:"#F6F7F6" }}
                variant="contained"
              >
                ثبت سفارش
              </Button>
    </Box>
  );
}

export default Calculator;
