import React, {useState} from 'react'
import Products from '../../../comps/Products'
import { giftCards } from './FeaturesConfig'

export const getStaticPaths = async () => {
  const res = await fetch(process.env.REACT_APP_GIFTCARDS_CATEGORY);
  const data = await res.json()
  

  const paths = data.map(product => {
    return {
      params: {id: product.id}
    }
  })
  return {
    paths,
    fallback: false
  }
}

export const getStaticProps = async (context) => {
const id = context.params.id;
const res = await fetch(`${process.env.REACT_APP_PRODUCT}${id}`);
const product = await res.json()

return {
  props: {
    product,
  }
}
}

export default function productType() {
  return (
    <div>
        <Products cpConfig={giftCards} />
    </div>
  )
}
