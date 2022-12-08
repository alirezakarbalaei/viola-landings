import React from 'react'
import { useRouter } from 'next/router'
import {ProductDetail, Illustration } from './ProductsComps';


export default function Products() {
    const router = useRouter();
    const { slug } = router.query;

    console.log('this is product slug in products landing from router: ', slug)
    console.log(' with previus param: ',router.pathname)
  return (
    <div>
      <Illustration />
      <ProductDetail />
    </div>
  )
}
