import React, {useContext, useEffect} from "react";
import { Box, Typography, Stack, TextField, InputBase } from "@mui/material";
import Image from "next/image";
import AppleIcon from "@mui/icons-material/Apple";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import TwitterIcon from "@mui/icons-material/Twitter";
import WebIcon from "@mui/icons-material/Web";

const ViolaCardBack = ({vcardUsername, vcardPassword,setVcardUsername,setVcardPassword}) => {
  return (
    <Box
      sx={{
        position:'absolute',
        overflow: "hidden",
        width: "100%",
        height: "100%",
        backfaceVisibility:'hidden',
        background: "rgb(19,16,27)",
        background:
          "linear-gradient(128deg, rgba(19,16,27,1) 65%, rgba(46,2,64,1) 85%, rgba(49,0,68,1) 87%)",
        borderRadius: "5px",
        display:  "flex",
        flexDirection: "column",
        transform:'rotateY(180deg)'
      }}
    >
      {/* scratch place */}
      <Box sx={{ width: "100%", height: "40px", background: "black" }}></Box>

      {/* place of input(card data) */}
      <Box
        sx={{
          display: "flex",
          direction: "rtl !important",
          justifyContent: "space-around",
          width: "100%",
          height: "70px",
          background: "#fff",
          color: "#9e9e9e",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <label style={{ color: "#333", fontWeight: "500" }}>password:</label>
          <InputBase
            variant="standard"
            size="small"
            sx={{ border: "none" }}
            type="text"
            value={vcardPassword}
            onChange={e => setVcardPassword(e.target.value)}
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <label style={{ color: "#333", fontWeight: "500" }}>username:</label>
          <InputBase
            variant="standard"
            size="small"
            sx={{ border: "none" }}
            type="text"
            value={vcardUsername}
            onChange={e => setVcardUsername(e.target.value)}
          />
        </Box>
      </Box>

      {/* midddle card container */}
      <Box
        sx={{
          p: 1,
          display: "flex",
          flexDirection: "column",
          fontSize: "10px",
          color: "#fff",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            height: "fitContent",
          }}
        >
          {/* social media container */}
          <Box sx={{ color: "#fff" }}>
            <Stack sx={{ display: "flex", gap: "3px", flexDirection: "row" }}>
              <InstagramIcon fontSize="small" />
              <Typography variant="p">violapay</Typography>
            </Stack>

            <Stack sx={{ display: "flex", gap: "3px", flexDirection: "row" }}>
              <TelegramIcon fontSize="small" />
              <Typography variant="p">violapay</Typography>
            </Stack>

            <Stack sx={{ display: "flex", gap: "3px", flexDirection: "row" }}>
              <TwitterIcon fontSize="small" />
              <Typography variant="p">violapayment</Typography>
            </Stack>

            <Stack sx={{ display: "flex", gap: "3px", flexDirection: "row" }}>
              <WebIcon fontSize="small" />
              <Typography variant="p">violapay.com</Typography>
            </Stack>
          </Box>
          {/* qr code */}
          <Box sx={{ width: "60px", height: "60px" }}>
            <Image
              width="100%"
              height="100%"
              layout="responsive"
              src="/assets/ViolaCard/qrcode.png"
            />
          </Box>
        </Box>

        {/* bottom info */}
        <Typography variant="p" sx={{ fontSize: "12px" }}>
          شما با در دست داشتن این کارت می توانید با اسکن QR code و یا وارد کردن
          آدرس violapay.com
        </Typography>
        <Typography variant="p" sx={{ fontSize: "12px" }}>
          به پنل کاربری خود وارد شده و به میزان اعتبار درج شده روی کارت از خدمات
          App store استفاده کنید.
        </Typography>
      </Box>
    </Box>
  );
};

export default ViolaCardBack;
