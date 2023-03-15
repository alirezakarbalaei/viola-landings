import React from 'react'
import {Box, Grid, Typography, Container, Button} from '@mui/material';
import PostCard from '../../../comps/violaObjects/PostCard';
import Link from 'next/link'
import CategoryCard from '../../../comps/violaObjects/CategoryCard';
import BreadCrumbs from '../../../comps/Products/BreadCrumbs';
import {useRouter} from 'next/router'

export const getStaticProps = async () => {
  const res = await fetch('http://sample.localhost/api/site/gift-cards/products')
  const data = await res.json()
  const giftCardsCat = data.data.items
  return {
    props: {
      giftCardsCat,
    }
  }
}

export default function Index({giftCardsCat}) {
  const currentRoute = useRouter()
  const productCategory = 'gift-cards'

  return (
    <Container maxWidth='xl'>
      <BreadCrumbs currentRoute={currentRoute} categoryPage={giftCardsCat} />
    <Grid container >
        {
          giftCardsCat.map((giftCard, i) => (
            <Grid item xs={6} sm={6} md={4} lg={4} key={i} my={2} >
            <CategoryCard obj={giftCard} productCategory={productCategory} />
            </Grid>
          ))
        }
    </Grid>
    </Container>
  )
}
