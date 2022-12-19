import React from 'react'
import {Box, Grid, Typography, Container, Button} from '@mui/material'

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


  // console.log(giftCardsCat)
  return (
    <Container maxWidth='xl'>
    <Grid container sx={{justifyContent:'center'}} >
        {
          giftCardsCat.map((giftCard) => (
            <Grid item xs={12} sm={6} md={3} lg={3} >
            <Button variant='text' >
            <Box key={giftCard.id} sx={{width:'80%', background:'pink', border:'1px solid black', borderRadius:'10px'}} >
              <Box sx={{ display:'flex',justifyContent:'center', maxHeight:'300px', border:'1px solid red'}} >
              <img width='100%' height='100%' src={giftCard.image} alt="" />
              </Box>
              <Typography variant='h1' >{giftCard.title}</Typography>
            <p>{giftCard.description}</p>
            </Box>
            </Button>
            </Grid>
          ))
        }
    </Grid>
    </Container>
  )
}
