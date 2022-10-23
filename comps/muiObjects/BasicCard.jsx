import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function BasicCard({ children, title }) {
  return (
    <Card
      sx={{
        position:'relative',
        overflow:'hidden',
        border: "1px solid #EFE7F8",
        borderRadius: "12px",
        display: "flex",
        flexDirection: "column",
        justifyContent:'center',
        alignItems: "center",
        m:1,
        height:{xs:"200px",sm:'200px',md:"211px"},
        maxHeight:"211px",
        width:{xs:"148px",sm:"190px",md:"240px"},
        minWidth:{sm:"240px",md:"180px"},
        fontSize:{sx:"14px"},
        background:"#F6F7F6",
        transition:'1s',
        ':hover': {
          cursor:'pointer',
          transform:"scale(1.1)",
          boxShadow:'1px 2px 20px 2px purple',
          zIndex:'1'
        }
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          justifyContent: "center",
          // width: {xs:"130px",sm:"200px",md:"240px"},
          height: "83px",
          mb: "30px",
        }}
      >
        <Box>{children}</Box>
      </CardContent>
      <Typography sx={{ textAlign: "center", my: 2 }}>{title}</Typography>
    </Card>
  );
}
