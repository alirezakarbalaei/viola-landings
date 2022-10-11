import Layout from "../comps/Layout";
import "../styles/globals.css";
import "../styles/slider.css";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../comps/themes/Theme";
import CssBaseline from '@mui/material/CssBaseline';

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
        <Layout>
          <Component {...pageProps} />
        </Layout>
    </ThemeProvider>
  );
}

export default MyApp;
