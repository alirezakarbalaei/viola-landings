import { useState } from 'react';
import Layout from "../comps/Layout";
import "../styles/globals.css";
import "../styles/slider.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import darkTheme from "../comps/themes/darkTheme";
import lightTheme from "../comps/themes/lightTheme";
import CssBaseline from '@mui/material/CssBaseline';

function MyApp({ Component, pageProps }) {
  const [darkMode, setDarkMode] = useState(false)

  const changeTheme = () => {
    setDarkMode(!darkMode);
  }
  return (
    <ThemeProvider theme={darkMode ? createTheme(darkTheme) : createTheme(lightTheme)}>
      <CssBaseline />
        <Layout>
          <Component {...pageProps} />
        </Layout>
    </ThemeProvider>
  );
}

export default MyApp;
