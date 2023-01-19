
import React, {useState, useEffect} from 'react';
import Products from "../../comps/Products";
import { useRouter } from 'next/router';
import {Breadcrumbs, Container, Grid, Box, Typography} from '@mui/material';
import Link from 'next/link'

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

  return (
    <Container
   maxWidth='xl'
    >
    <Breadcrumbs aria-label="breadcrumb">
     <Link href={'/'} >خانه</Link>
     <Link href={'/products'} >تمامی محصولات</Link>
    </Breadcrumbs>
      
    
    </Container>
  )
}





