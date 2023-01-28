import React, {useState,useContext,useEffect } from "react";
import { Grid, Typography, Box } from "@mui/material";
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
import Image from 'next/image';
import useAuth from "../../../hooks/useAuth";
import GiftCardsOrder from "../../../context/GiftCardsOrder";
import AuthModal from "../../../comps/Auth/AuthModal";
import axios from 'axios'
import { useAxios } from "../../../hooks/useAxios";

export const getStaticPaths = async () => {
  const res = await fetch('http://sample.localhost/api/site/gift-cards/products');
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
  const { authLvl } = useAuth()
  // it's start of submit modal
  const [open, setOpen] = React.useState(false);
  const handleAuthModal = () => {
    setOpen(true)
    const requestBody = {
        "productName": giftCardsOrder.productName,
      "countryName": giftCardsOrder.countryName,
      "unit": giftCardsOrder.unit,
      "amount": giftCardsOrder.amount,
      "description": giftCardsOrder.description,
      "note": giftCardsOrder.note,
      "body": giftCardsOrder.body
      }
    if(authenticated && authLvl === 'level2'){
      // axios.post('http://sample.localhost/api/product/addOrderRequest',requestBody).then(response => console.log('purchased product response: ', response))
   console.log('user lvl 2 and authenticated')
   
    }else {
     console.log('you should complete the documents')
    }
  }
  const handleCloseAuthModa = () => setOpen(false);
// it's end of submit modal

const {authenticated} = useAuth()
const {giftCardsOrder,setGiftCardsOrder} = useContext(GiftCardsOrder)
const currentRoute = useRouter()
  const [relatedProducts, setRelatedProducts] = useState(product.related_products)
  const [otherProducts, setOtherProducts] = useState(product.other_services)
  const [productDetails, setProductDetails] = useState(product.productDetails)
  const [userComments, setUserComments] = useState(product.comments.data)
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
   setGiftCardsOrder({...giftCardsOrder,productName:productDetails.slug})
  }
  useEffect(()=>{
    console.log('this is gift cards orders: ', giftCardsOrder)
  },[giftCardsOrder])


  return (
    <Container maxWidth="xl">
      <AuthModal open={open} setOpen={setOpen} handleAuthModal={handleAuthModal} handleCloseAuthModa={handleCloseAuthModa} /> {/*this modal will open when submit the product*/}
      {breadCrumbsCp && <BreadCrumbs currentRoute={currentRoute} product={product} />}
     
      <Box sx={{display:'flex',flexDirection:'row',alignItems:'center',gap:'7px'}} >
      <Box sx={{width:'48px'}} >
        <Image
        height='100%'
        width='100%'
         layout='responsive'
         src={productDetails.productLogo}
         />
      </Box>
      <Typography variant="h1" sx={{color:'#8f00ff'}} >{productDetails.title}</Typography>
      </Box>

      <Grid
        container
        sx={{
          flexDirection: {
            xs: "column-reverse",
            sm: "column-Reverse",
            md: "row",
            lg: "row",
          },
          height:'fit-content'
        }}
      >
        {flagsCp && <Flags prices={prices} handlePrices={handlePrices}  />}
        {rechargeFormCp && <RechargeForm />}
        <Illustration illustrationSrc={productDetails.illustration}  />
        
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
      <ProductDetail productDetails={productDetails}  />
      <OtherProducts otherProducts={otherProducts} />
      <CommentForm />
      <ProductComments  />
    </Container>
  );
}
