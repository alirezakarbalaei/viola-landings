
import React, {useState, useEffect} from 'react';
import Products from "../../comps/Products";
import { useRouter } from 'next/router';

export async function getStaticProps() {
  const res = await fetch(`${process.env.REACT_APP_ALL_PRODUCTS}`)
  const data = await res.json()
const productsData = data.data
  return {
    props: {
      productsData,
    }
  }
}

export default function index({productsData}) {

  const products = productsData

console.log('products in products page: ', products)
  return (
    <div>
        {/* {products.map((product) =>(
          <p key={product.id} >{product.name}</p>
        ))} */}
        hello
    </div>
  )
}





