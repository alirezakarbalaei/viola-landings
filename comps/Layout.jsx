
import Navbar from "./Navbar"
import Footer from "./Footer"
import Container from '@mui/material/Container';
import CssBaseline from "@mui/material/CssBaseline";

function Layout({children}) {
  return (
    <>
      <CssBaseline />
        <Navbar />
         {children}
        <Footer />
    </>
  )
}

export default Layout