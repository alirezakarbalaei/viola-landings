import React from 'react'
import Typography from '@mui/material/Typography';
import { Breadcrumbs } from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Box from '@mui/material/Box'



function handleClick(event) {
    event.preventDefault();
  }

  

export default function BreadCrumbs({currentRoute}) {
  const router = useRouter();
  return (
    <div role="presentation" onClick={handleClick} style={{marginBottom:'20px'}} >
           <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          ویولا
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/"
        >
          دسته بندی
        </Link>
        <Typography sx={{cursor:'pointer'}} color="text.primary">test</Typography>
      </Breadcrumbs> 
    </div>
  )
}
