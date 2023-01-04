import React, {useState,useContext } from "react";
import { Grid } from "@mui/material";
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
} from "../../../comps/Products";
import FilteredGiftCards from "../../../context/FilteredGiftCards";
import { giftCards } from "../../../comps/Products/VisualConfigs/GiftCards";
import {useRouter} from 'next/router';

import AuthModal from "../../../comps/Auth/AuthModal";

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
    //  const res = await fetch(`https://violapayment.com/api/site/product/${slug}`)
     const res = await fetch(`http://sample.localhost/api/site/product/${slug}`)
     const data = await res.json();

     return {
      props: {product: data.data}
     }

    }



export default function Products({product}) {
  // it's start of submit modal
  const [open, setOpen] = React.useState(false);
  const handleAuthModal = () => setOpen(true);
  const handleCloseAuthModa = () => setOpen(false);
// it's end of submit modal

const currentRoute = useRouter()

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
      <AuthModal open={open} setOpen={setOpen} handleAuthModal={handleAuthModal} handleCloseAuthModa={handleCloseAuthModa} /> {/*this modal will open when submit the product*/}
      {breadCrumbsCp && <BreadCrumbs currentRoute={currentRoute} product={product} />}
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
        <ProductInvoice  />
        <Invoice handleAuthModal={handleAuthModal}  />
      </Grid>
      <RelatedProducts relatedProducts={relatedProducts} />
      <ProductDetail />
      <OtherProducts otherProducts={otherProducts} />
      <CommentForm />
      <ProductComments />
    </Container>
  );
}
