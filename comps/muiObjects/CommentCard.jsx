import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';



export default function CommentCard({comment = 'a',avatar= 'a',userName='زهیر دانش',field="ویولا"}) {
  return (
    <Card position='relative' sx={{
      display:"flex",
      flexDirection:"column",
      justifyContent:"space-between",
      border:'1px solid #EFE7F8',
      height:"260px",
      borderRadius:'12px',
      boxShadow:'none',
      borderRadius:'12px'
      }}>
      <CardContent>
      <Typography   sx={{textAlign:'right'}} >
          {comment}
        </Typography>
      </CardContent>
  
        <CardContent sx={{ fontSize: 14,width:"100%",height:"100px",borderTop:"1px solid #EBECEB" }} color="text.secondary" gutterBottom>
        <Stack sx={{display:"flex",flexDirection:"row",width:"100%",justifyContent:"flex-end"}}>
          <Box sx={{direction:"rtl",mx:'17px',my:"auto"}}>
            <Typography variant="h6">{userName}</Typography>
            <Typography>{field}</Typography>
          </Box>
          <Avatar sx={{ width: 50, height: 50 }} alt="Remy Sharp" src={avatar} />
        </Stack>
      </CardContent>
    </Card>
  );
}
