import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

function Faq() {
  return (
    <Grid container sx={{position:"relative",overflow:"hidden",height:"180px",my:"50px",display:'flex',direction:"rtl",flexDirection:"row",justifyContent:"space-around",alignItems:"center", color:"#FFF",px:3}} style={{background: 'linear-gradient(90.87deg, #24126A -2.51%, #42E8E0 101.13%)'}}>
      <Grid item >
        <Typography>سوالات خود را مطرح کنید</Typography>
        <Typography>
          به سادگی درخواست مشاوره دهید، تمام سوالات پاسخ داده میشوند!
        </Typography>
      </Grid>
      
      <Button variant="outlined" sx={{border:'1px solid #F6F7F6', color:"#F6F7F6",width:"200px"}}>درخواست مشاوره</Button>
    </Grid>
  );
}

export default Faq;
