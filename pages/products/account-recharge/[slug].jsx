import React, {useContext, useState} from "react";
import { Grid, Box, Typograpgy, Container } from "@mui/material";
import { useRouter } from "next/router";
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
} from "../../../comps/Products";
import Us from "../../../public/assets/Products/flags/us.svg";
import England from "../../../public/assets/Products/flags/gb-eng.svg";
import Canada from "../../../public/assets/Products/flags/ca.svg";
import Spain from "../../../public/assets/Products/flags/ea.svg";
import ProductsContext from "../../../context/ProductsContext";
import { accountRecharge } from '../../../comps/Products/VisualConfigs/AccountRecharge';
import AuthModal from "../../../comps/Auth/AuthModal";
import axios from 'axios'
import Swal from "sweetalert2";
import AuthContext from "../../../context/AuthContext";
import AccRechargeOrders from "../../../context/AccRechargeOrders";
import useAuth from "../../../hooks/useAuth";


export const getStaticPaths = async () => {
  const res = await fetch('http://sample.localhost/api/site/account-recharge/products');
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


export default function Products({ product }) {
  const {userAuth} = useContext(AuthContext)

  const {accRechargeOrder, setAccRechargeOrder} = useContext(AccRechargeOrders)
  // it's start of submit modal just for upload documents
  const [open, setOpen] = React.useState(false);
  const [addToCartLoader, setAddToCartLoader] = useState(false)
  const handleAuthModal = () => {
    console.log('test: ', accRechargeOrder)
    // here we understand that user submitted the national code and condition can send request for straight payment
    // and code in else section run when the national code is not registered and open the uploaddocuments component in modal with open state
    // here open state is for open and close uploadDocument modal dont attention to its public name because of isolations and props drilling
    if(userAuth.nationalCodeVerify === 1 && accRechargeOrder.payUnit != null && accRechargeOrder.productPrice !== null ){
      setOpen(false)
        setAddToCartLoader(true)
        axios.post('http://sample.localhost/api/product/addOrderRequest',{
         productName: accRechargeOrder.productName,
       countryName: "آمریکا",
       unit: accRechargeOrder.payUnit,
       amount: accRechargeOrder.productPrice,
       description: accRechargeOrder.description,
       note: accRechargeOrder.note,
       body: {
        username: accRechargeOrder.userSiteId,
        password: accRechargeOrder.userSitePassword,
        AddressDesiredSite: accRechargeOrder.loginAddress,
      }
       }).then(response => {
         axios.post('http://sample.localhost/api/product/complete/order',{
           orderResultId: response.data.data.body.request.ID,
           gateway:'vandar'
         }).then((response) => {
           setAddToCartLoader(false)
           window.location.replace(response.data.URL)
         })
       }).then(error => console.log('error logged when calling add order api: ', error))
    }else if(userAuth.authenticated && accRechargeOrder.productPrice === null){
      setOpen(false)
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'لطفا قیمت محصول مورد نظر را وارد کنید.',
        showConfirmButton: true,
      }); 
     }else if(userAuth.authenticated && accRechargeOrder.productPrice === null){
      setOpen(false)
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'برای ادامه یک قیمت انتخاب کنید.',
        showConfirmButton: true,
      }); 
     }else{
      setOpen(true)
     }
    
    
   
  }
  const handleCloseAuthModa = () => setOpen(false);
// it's end of submit modal


// started states for dyamic components
// Cp keys define component and Cf key defines Config
const [breadCrumbsCp, setBreadCrumbsCp] = useState(accountRecharge.breadCrumbsCf);
const [commentCp, setCommentCp] = useState('')
const [ relatedCp, setRelatedCp] = useState('')
const [rechargeFormCp, setRechargeFormCp] = useState(accountRecharge.rechargeFormCf)
const [invoiceCp, setInvoiceCp] = useState('')
const [invoiceFormCp, setInvoiceFormCp] = useState('')
const [illustrationCp, setIllustrationCp] = useState('')
const [productDetails, setProductDetails] = useState(product.productDetails)
const [giftCardsCp, setGiftCardsCp] = useState(accountRecharge.giftCardsCf)
const [flagsCp, setFlags] = useState(accountRecharge.flagsCf)
const [datailCp, setDetailCp] = useState('')
const [otherProductsCp, setOtherProductsCp] = useState('')
const [relatedProducts, setRelatedProducts] = useState(product.related_products)



  const products = useContext(ProductsContext)
  const router = useRouter();
  const { slug } = router.query;


  const countries = [
    { name: "آمریکا", countryCode: "us", countryFlag: <Us /> },
    { name: "انگلیس", countryCode: "gb-eng", countryFlag: <England /> },
    { name: "کانادا", countryCode: "ca", countryFlag: <Canada /> },
    { name: "اسپانیا", countryCode: "ea", countryFlag: <Spain /> },
  ];

  const prices = [
    {
      unit: "USD",
      amount: [30, 50],
      countryCode: "USA",
      countryName: "آمریکا",
    },
    {
      unit: "IRR",
      amount: [55],
      countryCode: "IR",
      countryName: "ایران",
    },
  ];

  return (
    <Container maxWidth="xl">
            <AuthModal open={open} setOpen={setOpen} handleAuthModal={handleAuthModal} handleCloseAuthModa={handleCloseAuthModa} /> {/*this modal will open when submit the product*/}
{breadCrumbsCp && <BreadCrumbs/> }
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
        mb='100px'
      >
      {flagsCp && <Flags countries={countries} />}
        {rechargeFormCp && <RechargeForm /> }
        <Illustration illustrationSrc={productDetails.illustration} />
      {giftCardsCp && <GiftcardPrices prices={prices} />}
      </Grid>

      <Grid container sx={{ justifyContent: "space-between" }} spacing={3} mb='100px' >
        <InvoiceForm  />
        <Invoice whichProduct='accountrecharge' handleAuthModal={handleAuthModal} addToCartLoader={addToCartLoader} setAddToCartLoader={setAddToCartLoader}  />
      </Grid>
      <ProductDetail productDetails={productDetails} />
      <RelatedProducts relatedProducts={relatedProducts} />
      <ProductComments />
    </Container>
  );
}