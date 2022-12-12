import React from "react";
import { Box, Grid, Typography, Divider, Button } from "@mui/material";

const Invoice = () => {
  return (
    <Grid
      item
      xs={12}
      sm={12}
      md={6}
      lg={6}
    >
<Box
      sx={{
        position: "relative",
        border: "1px solid black",
        background: "#FFFFFF",
        height: "500px",
        border: "0.5px solid #E6E6E6",
        borderRadius: "8px",
      }}
      p={2}
>
<Typography variant="h1" my={1}>
        مجموع فاکتور شما
      </Typography>
      <Box
        sx={{
          position: "absolute",
          background: "#8F00FF",
          height: "55px",
          width: "60%",
          top: "-30px",
          right: "15px",
          border: "0.5px solid #E6E6E6",
          borderRadius: "8px",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        با این خرید ۳۲ توکن UAED دریافت کنید
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="p">مبلغ پرداختی</Typography>
        <Typography variant="p">10 $</Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="p">مبلغ پرداختی</Typography>
        <Typography variant="p">10 $</Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="p">مبلغ پرداختی</Typography>
        <Typography variant="p">10 $</Typography>
      </Box>

      <Divider variant="middle" />

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="p">مبلغ نهایی</Typography>
        <Typography variant="p">۴۰۰.۰۰۰ تومان</Typography>
      </Box>

      <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" sx={{ background: "#FFC23D" }}>
          ثبت و پرداخت
        </Button>
      </Box>
</Box>
    </Grid>
  );
};

export default Invoice;
