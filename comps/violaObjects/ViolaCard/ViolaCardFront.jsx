import React from "react";
import { Box, Typography, Stack, TextField, InputBase } from "@mui/material";
import Image from "next/image";
import AppleIcon from "@mui/icons-material/Apple";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import TwitterIcon from "@mui/icons-material/Twitter";
import WebIcon from "@mui/icons-material/Web";
import ViolaCardBack from "./ViolaCardBack";
import ThreeSixtyOutlinedIcon from '@mui/icons-material/ThreeSixtyOutlined';

const ViolaCardFront = ({handleMouseEnter, cardRotated}) => {
  return (
    <Box
      sx={{
        position: "absolute",
        zIndex:1,
        p: 1,
        overflow: "hidden",
        width: "100%",
        height: "100%",
        backfaceVisibility:'hidden',
        background: "#120f1a",
        borderRadius: "5px",
        display:'flex',
        flexDirection: "column",
        gap: "20px",
     
      }}
      
    >
        <Box sx={{position:'absolute',color:'#fff'}} 
        >
        <ThreeSixtyOutlinedIcon />
        </Box>
      {/* start of gradient magic */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          zIndex: "1",
          background: "transparent",
          width: "100%",
          height: "100%",
        }}
      >
        {/* top left gradient */}
        <Box
          sx={{
            position: "absolute",
            right:'50%',
            transform:'translateX(50%)',
            width: "80px",
            height: "80px",
            background: '#2f0245ad',
            borderRadius:'50%',
            boxShadow:'0px 0px 100px 80px #2f0245ad',
          }}
        >
          
        </Box>
        <Box
          sx={{
            position: "absolute",
            right:'20px',
            bottom:'15px',
            width: "40px",
            height: "40px",
            background: '#2f024586',
            borderRadius:'50%',
            boxShadow:'0px 0px 100px 70px #2f0245ad',
          }}
        >
        </Box>
        <Box
          sx={{
            position: "absolute",
            left:'20px',
            bottom:'15px',
            width: "40px",
            height: "40px",
            background: '#2f024586',
            borderRadius:'50%',
            boxShadow:'0px 0px 100px 70px #2f0245ad',
          }}
        >
        </Box>
      </Box>
      {/* end of gradient magic */}

      <Box
        sx={{
          position: "relative",
          zIndex: "2",
          width: "100%",
          textAlign: "right",
        }}
      >
        <Typography variant="h1" sx={{ color: "#fff",fontStyle:'italic' }}>
          $?
        </Typography>
      </Box>
      <Box
        sx={{
          position: "relative",
          zIndex: "2",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box sx={{ width: "100px", height: "100px" }}>
          <Image
            width="100%"
            height="100%"
            layout="responsive"
            src="/assets/logo/white-logo.svg"
          />
        </Box>
        <Typography variant="h1" sx={{ color: "#fff" }}>
          VIOLAPAY.COM
        </Typography>
      </Box>
      <Box
        sx={{
          position: "relative",
          zIndex: "2",
          display: "flex",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <AppleIcon fontSize="large" />
        <Box>
          <Typography variant="h2">GIFT</Typography>
          <Typography variant="h2">CARD</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ViolaCardFront;
