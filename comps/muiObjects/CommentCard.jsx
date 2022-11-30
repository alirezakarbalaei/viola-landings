import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

export default function CommentCard({
  userName = "زهیر دانش",
  userPic = "a",
  userComment = "fgsdg",
  jobField = "ویولا",
}) {

  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  return (
    <Card
      position="relative"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "232px",
        boxShadow: "none",
        fontSize:lessThanMd ? '14px':'18px'
      }}
    >
      {/* this is partial blur */}
  
      <CardContent>
        <Typography variant='p' sx={{lineHeight: '38px'}} >{userComment}</Typography>
      </CardContent>

      <CardContent
        sx={{
          fontSize: 14,
          width: "100%",
          height: "100px",
        }}
        color="text.secondary"
      >
        <Box
          sx={{
            position: "absolute",
            bottom: "-100px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            left: "0",
            right: "0",
            width: "100%",
            justifyContent: "flex-start",
          }}
        >
          <Avatar
            sx={{ width: 100, height: 100 }}
            alt="Remy Sharp"
            src={userPic}
          />
          <Typography variant="h6" sx={{color:'#8F00FF'}}>{userName}</Typography>
          <Typography variant="subtitle">{jobField}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
