import React, {useContext, useState,useEffect} from "react";
import { Grid, Box, Typography, Container } from "@mui/material";
import { useRouter } from "next/router";
import {
  BreadCrumbs,
  Illustration,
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
import AuthModal from "../../../comps/Auth/AuthModal";
import axios from 'axios'
import Swal from "sweetalert2";
import AuthContext from "../../../context/AuthContext";
import AccRechargeOrders from "../../../context/AccRechargeOrders";
import useAuth from "../../../hooks/useAuth";
import Tether from '../../../comps/Products/Tether'
import Image from 'next/image'



export const getStaticPaths = async () => {
  const res = await fetch('http://sample.localhost/api/site/exchange/products');
      const data = await res.json();
      const products = data.data.items

      const paths = await products.map( crypto => {
        return {
          params: {slug: crypto.slug.toString()}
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


  const currentRoute = useRouter();

  // it's start of submit modal just for upload documents
  const [open, setOpen] = React.useState(false);
  const [addToCartLoader, setAddToCartLoader] = useState(false)
  const [userInfo, setUserInfo] = useState({});
  const [productName, setProductName] = useState("");
  const [countryName, setCountryName] = useState(undefined)
  const [selectedAmount, setSelectedAmount] = useState(0);


//start of default form states for account recharge
const [username, setUserName] = useState('')
const [email, setEmail] = useState('')
const [phoneNumber, setPhoneNumber] = useState('')
const [discountCode, setDiscountCode] = useState('')
const [description, setDescription] = useState('')
//end of default form states for account recharge

//start of account-recharge states
// const [loginAddress, setLoginAddress] = useState('')
// const [userSiteId, setUserSiteId] = useState('')
// const [userSitePassword, setUserSitePassword] = useState('')
// const [productPrice, setProductPrice] = useState('')
// const [payUnit, setPayUnit] = useState('')
//end of account-recharge states





  const handleAuthModal = () => {
    // here we understand that user submitted the national code and condition can send request for straight payment
    // and code in else section run when the national code is not registered and open the uploaddocuments component in modal with open state
    // here open state is for open and close uploadDocument modal dont attention to its public name because of isolations and props drilling
    if(userAuth.nationalCodeVerify === 1 && cryptoNetwork !== '' && tetherAmount !== 0 ){
     console.log('collected exchange data: ',{
      "productName": "tether",
      "countryName": "آمریکا",
      "unit": "usd",
      "amount": parseInt(tetherAmount),
      "description": " sample test",
      "note": "request to test the service",
      "body": {
          "transmissionNetwork": cryptoNetwork,
          "walletAddress": walletAddress
      }
  })
      setOpen(false)
        setAddToCartLoader(true)
        axios.post('http://sample.localhost/api/product/addOrderRequest',{
          "productName": "tether",
          "countryName": "آمریکا",
          "unit": "usd",
          "amount": parseInt(tetherAmount),
          "description": " sample test",
          "note": "request to test the service",
          "body": {
              "transmissionNetwork": cryptoNetwork,
              "walletAddress": walletAddress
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
    }else if(userAuth.authenticated && tetherAmount === 0){
      setOpen(false)
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'مقدار تتر را وارد کنید.',
        showConfirmButton: true,
      }); 
     }else{
      setOpen(true)
     }
    
    
   
  }
  const handleCloseAuthModa = () => setOpen(false);
// it's end of submit modal


// started states for dyamic components
const [productDetails, setProductDetails] = useState(product.productDetails)
const [relatedProducts, setRelatedProducts] = useState(product.related_products)
const [cryptoNetwork, setCryptoNetwork] = useState('Tron (TRC20)')


// just for test for dropdown
const [age, setAge] =  useState('');






// retrive values single
const [tetherAmount, setTetherAmount] = useState(0)
const [walletAddress, setWalletAddress] = useState('')
const [isExchange, setIsExchange] = useState(true)
//set values as an object
const [collectedValue, setCollectedValue] = useState({})



 useEffect(() => {
  // console.log('cryptonetwork: ', {
  //   cryptoNetwork:cryptoNetwork,
  //   walletAddress:walletAddress,
  //   tetherAmount:tetherAmount
  // })
  console.log(walletAddress)
  setCollectedValue(
    {
      "productName": "tether",
      "countryName": "آمریکا",
      "unit": "usd",
      "amount": parseInt(tetherAmount),
      "description": " sample test",
      "note": "request to test the service",
      "body": {
          "transmissionNetwork": "erc20",
          "walletAddress": walletAddress
      }
  })
  setProductName(product.productDetails.slug)
 },[userInfo,walletAddress,tetherAmount])

  return (
    <Container maxWidth="xl">
            <AuthModal 
           collectedValue={collectedValue}
            userInfo={userInfo}
            productName={productName}
                     open={open}
        setOpen={setOpen}
        handleAuthModal={handleAuthModal}
        handleCloseAuthModa={handleCloseAuthModa}
        setAddToCartLoader={setAddToCartLoader}
            /> {/*this modal will open when submit the product*/}
 <BreadCrumbs currentRoute={currentRoute} product={product} />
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
      

    


       <Tether tetherAmount={tetherAmount} setTetherAmount={setTetherAmount} walletAddress={walletAddress} setWalletAddress={setWalletAddress} productDetails={productDetails} />
        <Illustration illustrationSrc={productDetails.illustration} />
      </Grid>

      <Grid container sx={{ justifyContent: "space-between" }} spacing={3} mb='100px' >
      <InvoiceForm isExchange={isExchange} setCryptoNetwork={setCryptoNetwork} cryptoNetwork={cryptoNetwork} setUserInfo={setUserInfo} />
      <Invoice
      amount={tetherAmount}
          unit='usd'
          whichProduct="exchange"
          handleAuthModal={handleAuthModal}
          addToCartLoader={addToCartLoader}
          setAddToCartLoader={setAddToCartLoader}
        />
      </Grid>
      <ProductDetail productDetails={productDetails} />
      <RelatedProducts relatedProducts={relatedProducts} />
      {/* <ProductComments /> */}
    </Container>
  );
}