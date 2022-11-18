import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function WCavatarCard({ children, title }) {
  return (
    <Card
      sx={{
        position:'relative',
        overflow:'hidden',
        border: '0.5px solid rgba(0, 0, 0, 0.16)',
        borderRadius: "15px",
        display: "flex",
        flexDirection: "column",
        justifyContent:'center',
        alignItems: "center",
        m:1,
        height:{xs:"200px",sm:'200px',md:"211px"},
        maxHeight:"211px",
        width:{xs:"148px",sm:"190px",md:"140px"},
        minWidth:{sm:"240px",md:"180px"},
        fontSize:{sx:"14px"},
        transition:'1s',
        ':hover': {
          cursor:'pointer',
          boxShadow:'1px 2px 10px black',
          zIndex:'1'
        }
      }}
    >
      <CardContent
        sx={{
          position:'relative',
          display: "flex",
          justifyContent: "center",
          // width: {xs:"130px",sm:"200px",md:"240px"},
          height: "83px",
        }}
      >
        <Box>{children}</Box>
      </CardContent>
      <Typography sx={{ textAlign: "center" }}>{title}</Typography>
      <Typography sx={{ textAlign: "center", my:1 }}>۳.۵۴۳</Typography>
      <img width="21px" src="/assets/worldcup/icons/trophy.svg" alt="trophy" />
    </Card>
  );
}
