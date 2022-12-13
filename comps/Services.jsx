import React, { useContext } from 'react';
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./violaObjects/BasicCard";
import ProductsContext from '../context/ProductsContext';

export default function Services({scrollToRef}) {
  const {products} = useContext(ProductsContext);
  const categories = products.categories;
  // console.log('products retrived from servicers field: ', categories)
  
  return (
    <Box ref={scrollToRef} sx={{ mt: 18,width:"100%"}}>
      <Typography variant="h1" sx={{ textAlign: "center", mb: 3 }} color="text.primary" >
      با ویولا، خدمات ارزی تو 
      </Typography>
      <Grid  container sx={{display:"flex",justifyContent:"center"}}>

        {categories.map((category) => (
          <BasicCard key={category.id} title={category.name}>
              <img
            width="90px"
            src={category.image}
            alt=""
          />
          </BasicCard>
        ))}
      </Grid>
    </Box>
  );
}
