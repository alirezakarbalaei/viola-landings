import React, { useContext } from 'react';
import {Box, Grid, Typography} from "@mui/material";
import BasicCard from "./violaObjects/BasicCard";
import ProductsContext from '../context/ProductsContext';
import Image from 'next/image';

export default function Services({scrollToRef}) {
  const {products} = useContext(ProductsContext);
  const categories = products.categories;
  
  return (
    <Box ref={scrollToRef} sx={{ mt: 18,width:"100%"}}>
      <Typography variant="h1" sx={{ textAlign: "center", mb: 3 }} color="text.primary" >
      با ویولا، خدمات ارزی تو 
      </Typography>
      <Grid  container sx={{display:"flex",justifyContent:"center"}}>

        {categories.map((category) => (
          <BasicCard key={category.id} title={category.name}>
              <Image
            width="100%"
            height='100%'
            src={category.image}
          />
          </BasicCard>
        ))}
      </Grid>
    </Box>
  );
}
