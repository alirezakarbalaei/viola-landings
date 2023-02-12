import React, {useContext, useState} from "react";
import { Grid, Box, Typograpgy, Container } from "@mui/material";
import { useRouter } from "next/router";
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
} from "../../../comps/Products";
import Us from "../../../public/assets/Products/flags/us.svg";
import England from "../../../public/assets/Products/flags/gb-eng.svg";
import Canada from "../../../public/assets/Products/flags/ca.svg";
import Spain from "../../../public/assets/Products/flags/ea.svg";
import ProductsContext from "../../../context/ProductsContext";
import { accountRecharge } from '../../../comps/Products/VisualConfigs/AccountRecharge';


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
        <ProductInvoice />
        <Invoice />
      </Grid>
      <ProductDetail productDetails={productDetails} />
      <RelatedProducts relatedProducts={relatedProducts} />
      <ProductComments />
    </Container>
  );
}