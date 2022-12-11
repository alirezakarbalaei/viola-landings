import  React, { useState } from 'react';
import Layout from "../comps/Layout";
import "../styles/globals.css";
import "../styles/slider.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import darkTheme from "../comps/themes/darkTheme";
import lightTheme from "../comps/themes/lightTheme";
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import rtlPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import ProductsContext from '../context/ProductsContext';

const cacheRtl = createCache({
  key: 'css',
  stylisPlugins: [prefixer, rtlPlugin],
});

function MyApp({ Component, pageProps,productsData }) {

  console.log('products: ', productsData);

  const [darkMode, setDarkMode] = useState(false);

  const changeTheme = () => {
    setDarkMode(!darkMode);
  }
  return (
    <CacheProvider value={cacheRtl}>
    <ThemeProvider  theme={darkMode ? createTheme(darkTheme) : createTheme(lightTheme)}>
    <ProductsContext.Provider >
      <CssBaseline />
        <Layout>
          <Component {...pageProps} />
        </Layout>
    </ProductsContext.Provider>
    </ThemeProvider>
    </CacheProvider>
  );
}

export default MyApp;


