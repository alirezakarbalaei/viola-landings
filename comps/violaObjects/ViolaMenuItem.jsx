import React, { useState } from "react";
import { TextField, Box, Typography, MenuItem, Select, InputAdornment,ListItemText, ListItemIcon } from "@mui/material";

const ViolaMenuItem = ({ currencies, ...props }) => {
  const [currency, setCurrency] = useState("دلار");

  const handleChange = (event) => {
    setCurrency(event.target.value);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
          <TextField
          select
          value={currency}
          defaultValue={currency}
          onChange={handleChange}
          //   helperText="Please select your currency"
          SelectProps={{ MenuProps: { disableScrollLock: true } }}
        >
          {currencies.map((currency) => (
            <MenuItem
              sx={{ display: "flex", justifyContent: "space-between" }}
              key={currency.value}
              value={currency.value}
            >
              <Box
                sx={{
                  position: "relative",
                  left: "0",
                  right: { xs: "0", md: "-6px" },
                  top: "0",
                  bottom: "0",
                  display: "flex",
                  justifyContent: "flex-start",
                  gap:'10px',
                  alignItems: "center",
                  
                }}
              >
                <Box sx={{width:'20px',padding:'0'}}>
                {currency.flag}
                </Box>
                <Box>
                {currency.value}
                </Box>
              </Box>
            </MenuItem>
          ))}
        </TextField>
    </Box>
  );
};

export default ViolaMenuItem;
