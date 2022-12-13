import React, {useContext} from "react";
import { Grid } from "@mui/material";
import Box from "@mui/material";
import { Typography } from "@mui/material";
import { useRouter } from "next/router";
import Container from "@mui/material/Container";
import {
  BreadCrumbs,
  Flags,
  Illustration,
  GiftcardPrice,
  ProductInvoice,
  ProductDetail,
  ProductComments,
  FormF,
  Invoice,
} from "./ProductsComps";
import Us from "../../public/assets/Products/flags/us.svg";
import England from "../../public/assets/Products/flags/gb-eng.svg";
import Canada from "../../public/assets/Products/flags/ca.svg";
import Spain from "../../public/assets/Products/flags/ea.svg";
import RelatedProducts from "./ProductsComps/RelatedProducts";
import ProductsContext from "../../context/ProductsContext";

export default function Products({ productDetails }) {
  const products = useContext(ProductsContext)
  const router = useRouter();
  const { slug } = router.query;

  console.log("this is product slug in products landing from router: ", slug);
  console.log(" with previus param: ", router.pathname);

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
      <BreadCrumbs />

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
        {/* <Flags countries={countries} /> */}
        <FormF />
        <Illustration />
      </Grid>
      {/* <GiftcardPrice prices={prices}  /> */}

      <Grid container sx={{ justifyContent: "space-between" }} spacing={3} mb='100px' >
        <ProductInvoice />
        <Invoice />
      </Grid>
      <ProductDetail />
      {/* <RelatedProducts /> */}
      <ProductComments />
    </Container>
  );
}
