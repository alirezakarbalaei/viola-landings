import React, { useContext, useState } from "react";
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
} from "../../../comps/Products";
import Us from "../../../public/assets/Products/flags/us.svg";
import England from "../../../public/assets/Products/flags/gb-eng.svg";
import Canada from "../../../public/assets/Products/flags/ca.svg";
import Spain from "../../../public/assets/Products/flags/ea.svg";
import ProductsContext from "../../../context/ProductsContext";
import { giftCards } from "./FeaturesConfig";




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
     console.log('this is product slug in ssg: ',slug)
     const res = await fetch(`https://violapayment.com/api/site/product/${slug}`)
     const data = await res.json();

     return {
      props: {product: data.data.product}
     }

    }



export default function Products({product}) {

  console.log('this is ssg product: ', product)
  // const fetchData = async () => {
  //   const res = await fetch(process.env.REACT_APP_GIFTCARDS_CATEGORY)
  //   const data = await res.json();
  //   const products = data.data.items
  //   console.log('this is fetched data: ',products)
  // }
  // fetchData();
  // started states for dyamic components
  // Cp keys define component and Cf key defines Config
  const [breadCrumbsCp, setBreadCrumbsCp] = useState(giftCards.breadCrumbsCf);
  const [commentCp, setCommentCp] = useState("");
  const [relatedCp, setRelatedCp] = useState("");
  const [rechargeFormCp, setRechargeFormCp] = useState(
    giftCards.rechargeFormCf
  );
  const [invoiceCp, setInvoiceCp] = useState("");
  const [invoiceFormCp, setInvoiceFormCp] = useState("");
  const [illustrationCp, setIllustrationCp] = useState("");
  const [giftCardsCp, setGiftCardsCp] = useState(giftCards.giftCardsCf);
  const [flagsCp, setFlags] = useState(giftCards.flagsCf);
  const [datailCp, setDetailCp] = useState("");
  const [otherProductsCp, setOtherProductsCp] = useState("");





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
        {/* {flagsCp && <Flags countries={countries} />} */}
        {rechargeFormCp && <RechargeForm />}
        <Illustration />
        {/* {giftCardsCp && <GiftcardPrices prices={prices} />} */}
      </Grid>


      <Grid
        container
        sx={{ justifyContent: "space-between" }}
        spacing={3}
        mb="100px"
      >
        <ProductInvoice />
        <Invoice />
      </Grid>
      <ProductDetail />
      {/* <RelatedProducts populars={populars} /> */}
      <CommentForm />
      <ProductComments />
    </Container>
  );
}
