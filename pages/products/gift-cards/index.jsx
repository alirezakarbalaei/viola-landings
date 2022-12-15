import React from 'react'
import {Box} from '@mui/material'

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
    <div>
        {
          giftCardsCat.map((giftCard) => (
            <Box key={giftCard.id} >
              <h1>{giftCard.title}</h1>
              <img width='100px' src={giftCard.image} alt="" />
            <p>{giftCard.description}</p>
            </Box>
          ))
        }
    </div>
  )
}
