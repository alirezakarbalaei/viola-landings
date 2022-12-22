import React, { useEffect, useState,useContext } from "react";
import { Grid } from "@mui/material";
import Box from "@mui/material";
import { Typography } from "@mui/material";
import { useRouter } from "next/router";
import Container from "@mui/material/Container";
import {
  BreadCrumbs,
  Flags,
  Illustration,
  GiftcardPrices,
  ProductInvoice,
  ProductDetail,
  ProductComments,
  RechargeForm,
  RelatedProducts,
  Invoice,
  CommentForm,
  OtherProducts,
  StepperForm
} from "../../../comps/Products";
import Us from "../../../public/assets/Products/flags/us.svg";
import England from "../../../public/assets/Products/flags/gb-eng.svg";
import Canada from "../../../public/assets/Products/flags/ca.svg";
import Spain from "../../../public/assets/Products/flags/ea.svg";
import ProductsContext from "../../../context/ProductsContext";
import FilteredGiftCards from "../../../context/filteredGiftCards";
import { giftCards } from "./FeaturesConfig";
import { useFormik } from 'formik';



export const getStaticPaths = async () => {
      const res = await fetch(process.env.REACT_APP_GIFTCARDS_CATEGORY);
      const data = await res.json();
      const products = data.data.items

      const paths = await products.map( giftCard => {
        return {
          params: {slug: giftCard.slug.toString()}
        }
      });

      return {
        paths: paths,
        fallback: false
      }
    }

    export const getStaticProps = async (context) => {
     const slug = context.params.slug;
     const res = await fetch(`https://violapayment.com/api/site/product/${slug}`)
     const data = await res.json();

     return {
      props: {product: data.data}
     }

    }



export default function Products({product}) {
  const [relatedProducts, setRelatedProducts] = useState(product.related_products)
  const [otherProducts, setOtherProducts] = useState(product.other_services)
  const [prices, setPrices] = useState(product.product.body.profile_data.prices);
 
const [countries, setCountries] = useState(prices.countryName)
const [giftCard, setGiftCard] = useState()

  // started states for dyamic components
  // Cp keys define component and Cf key defines Config
  const [breadCrumbsCp, setBreadCrumbsCp] = useState(giftCards.breadCrumbsCf);
  const [rechargeFormCp, setRechargeFormCp] = useState(giftCards.rechargeFormCf);
  const [giftCardsCp, setGiftCardsCp] = useState(giftCards.giftCardsCf);
  const [flagsCp, setFlags] = useState(giftCards.flagsCf);
  const handleGiftCard = (event, newGiftCard) => {
    setGiftCard(newGiftCard)
  }
const {filterPrice, setFilterPrice} = useContext(FilteredGiftCards);
const [unit, setUnit] = useState(null)
  const handlePrices = ( clickedFlag) => {
   setFilterPrice([...clickedFlag.amount])
   setUnit(clickedFlag.unit)
  }





  return (
    <Container maxWidth="xl">
      {breadCrumbsCp && <BreadCrumbs />}
      <Grid
        container
        sx={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: {
            xs: "column-reverse",
            sm: "column-Reverse",
            md: "row",
            lg: "row",
          },
        }}
        mb="100px"
      >
        {flagsCp && <Flags prices={prices} handlePrices={handlePrices}  />}
        {rechargeFormCp && <RechargeForm />}
        <Illustration />
        
      </Grid>
        {giftCardsCp && <GiftcardPrices unit={unit}  />}


      <Grid
        container
        sx={{ justifyContent: "space-between" }}
        spacing={3}
        mb="100px"
      >
        <ProductInvoice />
        <Invoice />
      </Grid>
      <RelatedProducts relatedProducts={relatedProducts} />
      <ProductDetail />
      <OtherProducts otherProducts={otherProducts} />
      <CommentForm />
      <ProductComments />
      <StepperForm/>
    </Container>
  );
}
