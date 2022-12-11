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


function Calculator({where}) {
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
        display: where ? {xs:'flex',sm:'none',md:'none'} : {xs:'none',sm:'flex',md:'flex'},
        direction:'ltr',
        flexDirection: "column",
        justifyContent: "center",
        padding: "24px 16px",
        gap: "10px",
        width: "100%",
        borderRadius: "8px",
        mt:3,
        padding:'10px'
      }}
    >
      <Typography variant="subtitle" color= { where ?  "text.primary" : "text.tritary"}>
      تبدیل لحظه‌ای قیمت ارز‌ها
      </Typography>

      <Box sx={{ display: "flex", gap: "4px"  }} mb="12px">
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
              background:"#F4F4F4",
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
              background:"#F4F4F4",
            }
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
              background:"#F4F4F4",
            }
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
            fontSize: { xs: "10px", md: "1rem" },
            background: '#F4F4F4',
            color:'primary.main',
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
      {/* <Button
                sx={{ my: 3, color: "#390CA2",background:"#F6F7F6",":hover": {
                  color:'#fff'
                } }}
                variant="contained"
              >
                ثبت سفارش
              </Button> */}
    </Box>
  );
}

export default Calculator;
