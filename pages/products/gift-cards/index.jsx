import React from 'react'
import {Box, Grid, Typography, Container, Button} from '@mui/material';
import PostCard from '../../../comps/violaObjects/PostCard';
import Link from 'next/link'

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
    <Grid container sx={{justifyContent:'center'}} >
        {
          giftCardsCat.map((giftCard, i) => (
            <Grid item xs={6} sm={6} md={3} lg={3} key={i} >
            <Link href={`/products/gift-cards/${giftCard.slug}`} >
            <Button variant='text' >
            <PostCard 
            title={giftCard.title}
            views={giftCard.views}
            excerpt={giftCard.short_description}
            >
              
              <img
                width="100%"
                height='100%'
     
                src={giftCard.image}
                alt=""
              />
            </PostCard>
            </Button>
            </Link>
            </Grid>
          ))
        }
    </Grid>
    </Container>
  )
}
