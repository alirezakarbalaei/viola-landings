import React, {useState,useContext,useEffect } from "react";
import { Grid, Typography, Box } from "@mui/material";
import Container from "@mui/material/Container";
import {
  BreadCrumbs,
  Flags,
  Illustration,
  GiftcardPrices,
  InvoiceForm,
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
import Swal from "sweetalert2";
import AuthContext from "../../../context/AuthContext";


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
  const {userAuth} = useContext(AuthContext)

const {giftCardsOrder,setGiftCardsOrder} = useContext(GiftCardsOrder)
  // it's start of submit modal just for upload documents
  const [open, setOpen] = React.useState(false);
  const [addToCartLoader, setAddToCartLoader] = useState(false)
  const handleAuthModal = () => {
    // here we understand that user submitted the national code and condition can send request for straight payment
    // and code in else section run when the national code is not registered and open the uploaddocuments component in modal with open state
    // here open state is for open and close uploadDocument modal dont attention to its public name because of isolations and props drilling
    if(userAuth.nationalCodeVerify === 1 && giftCardsOrder.unit != null && giftCardsOrder.amount !== null && giftCardsOrder.countryName !== null ){
      setOpen(false)
        setAddToCartLoader(true)
        axios.post('http://sample.localhost/api/product/addOrderRequest',{
         productName: giftCardsOrder.productName,
       countryName: giftCardsOrder.countryName,
       unit: giftCardsOrder.unit,
       amount: giftCardsOrder.amount,
       description: giftCardsOrder.description,
       note: giftCardsOrder.note,
       body: giftCardsOrder.body
       }).then(response => {
         axios.post('http://sample.localhost/api/product/complete/order',{
           orderResultId: response.data.data.body.request.ID,
           gateway:'vandar'
         }).then((response) => {
           setAddToCartLoader(false)
           window.location.replace(response.data.URL)
         })
       }).then(error => console.log('error logged when calling add order api: ', error))
    }else if(userAuth.authenticated && giftCardsOrder.unit === null && giftCardsOrder.amount === null && giftCardsOrder.countryName === null){
      setOpen(false)
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'لطفا پرچم کشور و قیمت مدنظر خود را کلیک کنید.',
        showConfirmButton: true,
      }); 
     }else if(userAuth.authenticated && giftCardsOrder.unit === null && giftCardsOrder.amount === null){
      setOpen(false)
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'برای ادامه یک قیمت انتخاب کنید.',
        showConfirmButton: true,
      }); 
     }else{
      console.log('gift cards order: ', giftCardsOrder)
      setOpen(true)
     }
    
    
   
  }
  const handleCloseAuthModa = () => setOpen(false);
// it's end of submit modal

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



  return (
    <Container maxWidth="xl">
      <AuthModal open={open} setOpen={setOpen} handleAuthModal={handleAuthModal} handleCloseAuthModa={handleCloseAuthModa} /> {/*this modal will open when submit the product*/}
      {breadCrumbsCp && <BreadCrumbs currentRoute={currentRoute} product={product} />}
     <Grid
        container
        sx={{
          flexDirection: {
            xs: "column-reverse",
            sm: "column-Reverse",
            md: "row",
            lg: "row",
          },
          height:'fit-content',
        }}
      >
        {flagsCp && <Flags prices={prices} handlePrices={handlePrices} productDetails={productDetails}  />}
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
        <InvoiceForm whichProduct='giftcards' giftCardsOrder={giftCardsOrder} setGiftCardsOrder={setGiftCardsOrder} />
        <Invoice whichProduct='giftcard' handleAuthModal={handleAuthModal} addToCartLoader={addToCartLoader} setAddToCartLoader={setAddToCartLoader} />
      </Grid>
      <RelatedProducts relatedProducts={relatedProducts} />
      <ProductDetail productDetails={productDetails}  />
      <OtherProducts otherProducts={otherProducts} />
      <CommentForm />
      <ProductComments  />
    </Container>
  );
}
