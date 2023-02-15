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
    description: "",
    note: "",
    body: {},
  });
  const [accRechargeOrder, setAccRechargeOrder] = useState({
    loginAddress: '',
    userSiteId: '',
    userSitePassword: '',
    paymantAddressOfSite:'',
    productPrice: '',
    payUnit: ''
  })
  
  const [userTickets, setUserTickets] = useState({})
  const [userAuth, setUserAuth] = useState({
    nationalCodeVerify:0,
    authenticated:false,
    authLvl:0
  })

  const [darkMode, setDarkMode] = useState(false);

  const changeTheme = () => {
    setDarkMode(!darkMode);
  };
  return (
    <CacheProvider value={cacheRtl}>
      <AuthContext.Provider value={{userAuth, setUserAuth}} >
      <ThemeProvider
        theme={darkMode ? createTheme(darkTheme) : createTheme(lightTheme)}
      >
        <CssBaseline />
        <UserTickets.Provider value={{userTickets, setUserTickets}}>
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
        </UserTickets.Provider>
      </ThemeProvider>
      </AuthContext.Provider>
    </CacheProvider>
  );
}

export default MyApp;
