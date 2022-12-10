import React from 'react'
import NotFound from '../comps/NotFound'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from 'next/link';

function index() {
  return (
    <Box style={{
        direction:'ltr !important',
      background: '#673ab7',
      height: '100vh',
      overflow: 'hidden',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      perspective: '1000px',
      fontFamily:'sans-serif',
      marginTop:'-60px'
    
    }} >
       <div style={{height:'70%', display:'flex', flexDirection:'column', alignItems:'center',gap:'20px'}} >
        <Typography variant='h1' sx={{color:'#fff'}} >
        صفحه مورد نظر یافت نشد
        </Typography>
        <Link href='/'>
       <Button variant='contained' >بازگشت به صفحه اصلی</Button>
        </Link>
       </div>
        <NotFound />
        
    </Box>
  )
}

export default index