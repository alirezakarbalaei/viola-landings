import React from 'react'
import {Box, Grid, Typography, Container, Button, Breadcrumbs} from '@mui/material';
import PostCard from '../../comps/violaObjects/PostCard';
import Link from 'next/link'
import CategoryCard from '../../comps/violaObjects/CategoryCard';

import {useRouter} from 'next/router'

export async function getStaticProps() {
  const res = await fetch('http://sample.localhost/api/site/products')
  const data = await res.json()
const productsData = data.data
  return {
    props: {
      productsData,
    }
  }
}

function handleClick(event) {
  event.preventDefault();
}

export default function index({productsData}) {
  const currentRoute = useRouter()
  const productCategory = productsData.productType
console.log('products data from all products: ', productsData)
  return (
    <Container
   maxWidth='xl'
    >
    <Breadcrumbs aria-label="breadcrumb">
     <Link href={'/'} >خانه</Link>
     <Link href={'/products'} >تمامی محصولات</Link>
    </Breadcrumbs>
      
    <Grid container >
        {
          productsData.map((productData, i) => (
            <Grid item xs={6} sm={6} md={4} lg={4} key={i} my={2} >
            <CategoryCard obj={productData} productCategory={productCategory} />
            </Grid>
          ))
        }
    </Grid>
    </Container>
  )
}





