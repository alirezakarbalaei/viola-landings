import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Paper from '@mui/material/Paper';
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import PhoneIcon from '@mui/icons-material/Phone';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles'; 

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));


function FreeConsultation() {
  return (
    <Grid
      container
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius:'15px',
        height: "auto",
        width:'100%',
        my: "50px",
        flexDirection: "row",
        color: "#FFF",
        background:'#6A1B9A',
      }}
    >
      <Grid item xs={12} sm={12} md={6} >
        <Box sx={{height:'490px'}} >
          <img
          width="100%"
          height="100%"
            style={{objectFit:'cover'}}
            src="/assets/dummyPics/2.jpg"
            alt=""
          />
        </Box>
      </Grid>
      <Grid item xs={12} sm={12} md={6} p="80px">
        <Box sx={{
          position:'relative',
          display:'flex',
          flexDirection:'column',
          alignItems:'center',
          width:'100%',
          justifyContent:'center'
          }}>

      <Button variant="contained" sx={{borderRadius:'100px',width:'255px',fontWeight:'500',background:'#fff',color:'#000'}} startIcon={<PhoneIcon />}>
      مشاوره رایگان
      </Button>

      <Stack spacing={2} sx={{display:'flex', flexDirection:'row'}}>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>

        </Box>
      </Grid>
    </Grid>
  );
}

export default FreeConsultation;
