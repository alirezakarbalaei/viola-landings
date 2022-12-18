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

export default function Products() {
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

  const {products} = useContext(ProductsContext);
  const populars = products.products;
  const router = useRouter();
  const { slug } = router.query;
  console.log(populars)

  console.log("this is product component configs: ", giftCards);
  // console.log("this is product slug in products landing from router: ", slug);
  // console.log(" with previus param: ", router.pathname);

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
    {
      unit: "IRR",
      amount: [55],
      countryCode: "IR",
      countryName: "ایران",
    },
    {
      unit: "IRR",
      amount: [55],
      countryCode: "IR",
      countryName: "ایران",
    },
    {
      unit: "IRR",
      amount: [55],
      countryCode: "IR",
      countryName: "ایران",
    }
  ];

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
        {flagsCp && <Flags countries={countries} />}
        {rechargeFormCp && <RechargeForm />}
        <Illustration />
        {giftCardsCp && <GiftcardPrices prices={prices} />}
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
      <RelatedProducts populars={populars} />
      <CommentForm />
      <ProductComments />
    </Container>
  );
}
