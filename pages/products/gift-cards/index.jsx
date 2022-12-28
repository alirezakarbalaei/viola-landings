import React from 'react'
import {Box, Grid, Typography, Container, Button} from '@mui/material';
import PostCard from '../../../comps/violaObjects/PostCard';
import Link from 'next/link'
import CategoryCard from '../../../comps/violaObjects/CategoryCard';

export const getStaticProps = async () => {
  const res = await fetch(process.env.REACT_APP_GIFTCARDS_CATEGORY)
  const data = await res.json()
  const giftCardsCat = data.data.items

  return {
    props: {
      giftCardsCat,
    }
  }
}

export default function index({giftCardsCat}) {
  return (
    <Container maxWidth='xl'>
    <Grid container >
        {
          giftCardsCat.map((giftCard, i) => (
            <Grid item xs={6} sm={6} md={4} lg={4} key={i} my={2} >
            <CategoryCard giftCard={giftCard} />
            </Grid>
          ))
        }
    </Grid>
    </Container>
  )
}
