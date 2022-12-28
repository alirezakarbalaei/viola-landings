import {Typography, Breadcrumbs, Box} from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';



function handleClick(event) {
    event.preventDefault();
  }

  

export default function BreadCrumbs({currentRoute,product}) {
  console.log('from bread crumb: ', product)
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
          href="./"
        >
          دسته بندی
        </Link>
        <Typography sx={{cursor:'pointer'}} color="text.primary">
          {product.productDetails.title}
        </Typography>
      </Breadcrumbs> 
    </div>
  )
}
