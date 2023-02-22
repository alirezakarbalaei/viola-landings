import React, { useState } from "react";
import Layout from "../comps/Layout";
import "../styles/globals.css";
import "../styles/slider.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import darkTheme from "../comps/themes/darkTheme";
import lightTheme from "../comps/themes/lightTheme";
import CssBaseline from "@mui/material/CssBaseline";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import FilteredGiftCards from "../context/FilteredGiftCards";
import GiftCardsOrder from "../context/GiftCardsOrder";
import AccRechargeOrders from "../context/AccRechargeOrders";
import { NextResponse } from "next/server";
import { useRouter } from "next/router";
import UserTickets from "../context/UserTickets";
import AuthContext from "../context/AuthContext";
import ViolaCardContext from "../context/ViolaCardContext";
import ImplicitInvoiceContext from "../context/ImplicitInvoiceContext";

const cacheRtl = createCache({
  key: "css",
  stylisPlugins: [prefixer, rtlPlugin],
});

function MyApp({ Component, pageProps }) {
  const [filterPrice, setFilterPrice] = useState(["?", "?"]);
  const [giftCardsOrder, setGiftCardsOrder] = useState({
    productName: null,
    countryName: null,
    unit: null,
    amount: null,
    description: null,
    note: null,
    body: {},
  });
  const [accRechargeOrder, setAccRechargeOrder] = useState({
    loginAddress: null,
    userSiteId: null,
    userSitePassword: null,
    productPrice: null,
    payUnit: "usd"
  })
  
  const [userTickets, setUserTickets] = useState({})
  const [userAuth, setUserAuth] = useState({})
  const [vcardData, setVcardData] = useState({})
  const [implicitInvoice,setImplicitInvoice] = useState({
    username: null,
    email: null,
    phoneNumber: null,
    discountCode:null,
    description: null
  })

  const [darkMode, setDarkMode] = useState(false);

  const changeTheme = () => {
    setDarkMode(!darkMode);
  };
  return (
    <CacheProvider value={cacheRtl}>
      <AuthContext.Provider value={{userAuth, setUserAuth}} >
        <ViolaCardContext.Provider value={{vcardData, setVcardData}}>
      <ThemeProvider
        theme={darkMode ? createTheme(darkTheme) : createTheme(lightTheme)}
      >
        <CssBaseline />
        <UserTickets.Provider value={{userTickets, setUserTickets}}>
        <ImplicitInvoiceContext.Provider value={{implicitInvoice,setImplicitInvoice}}>
          <GiftCardsOrder.Provider
            value={{ giftCardsOrder, setGiftCardsOrder }}
          >
            <AccRechargeOrders.Provider value={{accRechargeOrder, setAccRechargeOrder}}>
            <FilteredGiftCards.Provider value={{ filterPrice, setFilterPrice }}>
              <Layout>
                <Component {...pageProps} />
              </Layout>
            </FilteredGiftCards.Provider>
            </AccRechargeOrders.Provider>
          </GiftCardsOrder.Provider>
          </ImplicitInvoiceContext.Provider>
        </UserTickets.Provider>
      </ThemeProvider>
      </ViolaCardContext.Provider>
      </AuthContext.Provider>
    </CacheProvider>
  );
}

export default MyApp;
