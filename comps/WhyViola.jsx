import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from "@mui/material/Typography";


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

export default function WhyViola() {
  return (
    <Box sx={{ flexGrow: 1, my:10 }}>
        <Typography sx={{textAlign:'center',mb:10}}>
             چرا ویولا را انتخاب کنیم؟
        </Typography>
      <Grid container spacing={2} sx={{display:"flex",justifyContent:'center'}}>
        <Grid item xs={6} md={2}>
          <Item>xs=6 md=2</Item>
        </Grid>
        <Grid item xs={6} md={2}>
          <Item>xs=6 md=2</Item>
        </Grid>
        <Grid item xs={6} md={2}>
          <Item>xs=6 md=2</Item>
        </Grid>
        <Grid item xs={6} md={2}>
          <Item>xs=6 md=2</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
