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
        border: "1px solid #E6E6E6",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        justifyContent:'center',
        alignItems: "center",
        m:2,
        height:{xs:"200px",sm:'268px',md:"268px",lg:"268px"},
        maxHeight:"211px",
        width:{xs:"128px",sm:"190px",md:"209px",lg:'208px'},
        minWidth:{sm:"240px",md:"180px",lg:'208px'},
        fontWeight:'700',
        transition:'1s',
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          justifyContent: "center",
          // width: {xs:"130px",sm:"200px",md:"240px"},
          height: "83px",
          mb: "40px",
        }}
      >
          <CardContent
        sx={{
          position:'relative',
          display: "flex",
          justifyContent: "center",
          // width: {xs:"130px",sm:"200px",md:"240px"},
          height: "43px",
        }}
      >
        <Box>{children}</Box>
      </CardContent>
      </CardContent>
      <Typography variant='p' sx={{ textAlign: "center", my: 2, fontSize:{xs:'14px',sm:'18px'} }}>{title}</Typography>
    </Card>
  );
}
