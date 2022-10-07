import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';



export default function BasicCard({children,title}) {
  return (
    <Card sx={{padding:'32px 8px',border:'1px solid #EFE7F8',borderRadius:'12px',display:"flex", flexDirection:'column', alignItems:'center',justifyContent:'center'}}>
      <CardContent sx={{ display:'flex',justifyContent:'center',width:'83px',height:'83px',mb:'30px'}}>
          <Box sx={{mx:'auto'}}>
          {children}
          </Box>
      </CardContent>
        <Typography  sx={{textAlign:'center'}}>
          {title}
        </Typography>
    </Card>
  );
}
