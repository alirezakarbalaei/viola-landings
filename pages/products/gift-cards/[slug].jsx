import React, { useState, useContext, useEffect } from "react";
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
import { useRouter } from "next/router";
import Image from "next/image";
import useAuth from "../../../hooks/useAuth";
import GiftCardsOrder from "../../../context/GiftCardsOrder";
import AuthModal from "../../../comps/Auth/AuthModal";
import axios from "axios";
import Swal from "sweetalert2";
import AuthContext from "../../../context/AuthContext";

export const getStaticPaths = async () => {
  const res = await fetch(
    "http://sample.localhost/api/site/gift-cards/products"
  );
  const data = await res.json();
  const products = data.data.items;

  const paths = await products.map((giftCard) => {
    return {
      params: { slug: giftCard.slug.toString() },
    };
  });

  return {
    paths: paths,
    fallback: false,
  };
};

export const getStaticProps = async (context) => {
  const slug = context.params.slug;
  //  const res = await fetch(`https://violapayment.com/api/site/product/${slug}`)
  const res = await fetch(`http://sample.localhost/api/site/product/${slug}`);
  const data = await res.json();

  return {
    props: { product: data.data },
  };
};

export default function Products({ product }) {
  const { userAuth } = useContext(AuthContext);

  const { giftCardsOrder, setGiftCardsOrder } = useContext(GiftCardsOrder);
  // it's start of submit modal just for upload documents
  const [open, setOpen] = React.useState(false);
  const [addToCartLoader, setAddToCartLoader] = useState(false);

  // it's end of submit modal

  const currentRoute = useRouter();
  const [relatedProducts, setRelatedProducts] = useState(
    product.related_products
  );
  const [otherProducts, setOtherProducts] = useState(product.other_services);
  const [productDetails, setProductDetails] = useState(product.productDetails);
  const [userComments, setUserComments] = useState(product.comments.data);

  const [countryName, setCountryName] = useState(undefined)
  const [giftCard, setGiftCard] = useState();

  // started states for dyamic components
  // Cp keys define component and Cf key defines Config
  const [breadCrumbsCp, setBreadCrumbsCp] = useState(giftCards.breadCrumbsCf);

  const [flagsCp, setFlags] = useState(giftCards.flagsCf);
  const handleGiftCard = (event, newGiftCard) => {
    setGiftCard(newGiftCard);
  };
  const [productName, setProductName] = useState("");
  const [unit, setUnit] = useState(undefined);
  const [amounts, setAmounts] = useState(undefined);
  const [flag, setFlag] = useState("");
  const [selected, setSelected] = useState(0);
  const [selectedAmount, setSelectedAmount] = useState(0);
  const [userInfo, setUserInfo] = useState({});



  const handleAuthModal = () => {
    // here we understand that user submitted the national code and condition can send request for straight payment
    // and code in else section run when the national code is not registered and open the uploaddocuments component in modal with open state
    // here open state is for open and close uploadDocument modal dont attention to its public name because of isolations and props drilling
    console.log('data before send: ',{
      unit :unit,
      selectedAmount: selectedAmount,
      countryName: countryName
    })
    if (
      userAuth.nationalCodeVerify === 1 &&
      unit !== undefined &&
      selectedAmount !== 0 &&
      countryName !== undefined
    ) {
      setOpen(false);
      setAddToCartLoader(true);
      axios
        .post("http://sample.localhost/api/product/addOrderRequest", {
          productName: productName,
          countryName: flag.countryName,
          unit: unit,
          amount: selectedAmount,
          description: userInfo.description,
          note: userInfo.note,
          body: {},
        })
        .then((response) => {
          axios
            .post("http://sample.localhost/api/product/complete/order", {
              orderResultId: response.data.data.body.request.ID,
              gateway: "vandar",
            })
            .then((response) => {
              setAddToCartLoader(false);
              window.location.replace(response.data.URL);
            });
        })
        .then((error) =>
          console.log("error logged when calling add order api: ", error)
        );
    } else if (
      userAuth.authenticated &&
      unit === undefined &&
      selectedAmount === undefined &&
      flag.countryName === undefined
    ) {
      setOpen(false);
      Swal.fire({
        position: "center",
        icon: "error",
        title: "لطفا پرچم کشور و قیمت مدنظر خود را کلیک کنید.",
        showConfirmButton: true,
      });
    } else if (
      userAuth.authenticated &&
      giftCardsOrder.unit === undefined &&
      giftCardsOrder.amount === undefined
    ) {
      setOpen(false);
      Swal.fire({
        position: "center",
        icon: "error",
        title: "برای ادامه یک قیمت انتخاب کنید.",
        showConfirmButton: true,
      });
    } else {
      console.log("gift cards order: ", giftCardsOrder);
      setOpen(true);
    }
  };
  const handleCloseAuthModa = () => setOpen(false);


  console.log('dat on load: ',  {
    productName: productName,
    countryName: flag.countryName,
    unit: unit,
    amount: selectedAmount,
    description: userInfo.description,
    note: userInfo.note,
    body: {},
  })

  useEffect(() => {
   console.log('is this ready for payment: ',  {
    productName: productName,
    countryName: flag.countryName,
    unit: unit,
    amount: selectedAmount,
    description: userInfo.description,
    note: userInfo.note,
    body: {},
  })
    setProductName(product.productDetails.slug);
    setAmounts(flag.amount);
    setUnit(flag.unit);
    setGiftCardsOrder({ ...giftCardsOrder, ...flag });
    console.log("flag data: ", {
      productName,
      ...flag,
      amount: selectedAmount,
      ...userInfo,
      body: {},
    });
  }, [flag, selectedAmount, userInfo]);

  return (
    <Container maxWidth="xl">
      <AuthModal
        open={open}
        setOpen={setOpen}
        handleAuthModal={handleAuthModal}
        handleCloseAuthModa={handleCloseAuthModa}
      />
      {/*this modal will open when submit the product*/}
      {breadCrumbsCp && (
        <BreadCrumbs currentRoute={currentRoute} product={product} />
      )}
      <Grid
        container
        sx={{
          flexDirection: {
            xs: "column-reverse",
            sm: "column-Reverse",
            md: "row",
            lg: "row",
          },
          height: "fit-content",
        }}
      >
        {flagsCp && (
          <Flags
            flags={product.product.body.profile_data.prices}
            flag={flag}
            setFlag={setFlag}
            productDetails={productDetails}
            selected={selected}
            setSelected={setSelected}
            productName={productName}
            setProductName={setProductName}
            setSelectedAmount={setSelectedAmount}
          />
        )}
        <Illustration illustrationSrc={productDetails.illustration} />
      </Grid>
      {amounts !== null && (
        <GiftcardPrices
          unit={unit}
          amounts={amounts}
          selectedAmount={selectedAmount}
          setSelectedAmount={setSelectedAmount}
        />
      )}
      <Grid
        container
        sx={{ justifyContent: "space-between" }}
        spacing={3}
        mb="100px"
      >
        <InvoiceForm setUserInfo={setUserInfo} />


        {/* below invoice is factor in persian */}
     <Invoice
          amount={selectedAmount}
          unit={unit}
          whichProduct="giftcard"
          handleAuthModal={handleAuthModal}
          addToCartLoader={addToCartLoader}
          setAddToCartLoader={setAddToCartLoader}
        />
      </Grid>
      <RelatedProducts relatedProducts={relatedProducts} />
      <ProductDetail productDetails={productDetails} />
      <OtherProducts otherProducts={otherProducts} />
      <CommentForm />
      <ProductComments />
    </Container>
  );
}
