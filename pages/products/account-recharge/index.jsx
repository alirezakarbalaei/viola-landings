import React from 'react'
import {Box, Grid, Typography, Container, Button} from '@mui/material';
import PostCard from '../../../comps/violaObjects/PostCard';
import Link from 'next/link'
import CategoryCard from '../../../comps/violaObjects/CategoryCard';
import BreadCrumbs from '../../../comps/Products/BreadCrumbs';
import {useRouter} from 'next/router'

export const getStaticProps = async () => {

  const res = await fetch('http://sample.localhost/api/site/account-recharge/products')
  const data = await res.json();
  const rechargeCat = data.data.items;
  return {
    props: {
      rechargeCat 
    }
  }

}

export default function AccountRecharge({rechargeCat}) {
  const currentRoute = useRouter()
  const productCategory = 'account-recharge'

  console.log('account recharge: ', rechargeCat)

  return (
    <Container maxWidth='xl'>
    <BreadCrumbs currentRoute={currentRoute} categoryPage={rechargeCat} />
  <Grid container >
      {
        rechargeCat.map((rechargeObj, i) => (
          <Grid item xs={6} sm={6} md={4} lg={4} key={i} my={2} >
          <CategoryCard obj={rechargeObj} productCategory={productCategory} />
          </Grid>
        ))
      }
  </Grid>
  </Container>
  )
}