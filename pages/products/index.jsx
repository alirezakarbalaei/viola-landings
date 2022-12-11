
import React, {useState, useEffect} from 'react';
import Products from "../../comps/Products";
import { useRouter } from 'next/router';

export default function index(productsData) {

console.log('products: ', productsData)
  return (
    <div>
        products category
    </div>
  )
}

export async function getStaticProps() {
  const res = await fetch('https://violapayment.com/api/site/products')
  const data = await res.json()
const productsData = data.data
  return {
    props: {
      productsData,
    }
  }
}



