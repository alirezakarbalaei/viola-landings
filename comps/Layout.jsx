
import {useState, useEffect} from 'react';
import Navbar from "./Navbar"
import Footer from "./Footer"
import {Container, CssBaseline} from "@mui/material";
import { useRouter } from 'next/router'


function Layout({children}) {
  return (
    <>
      <CssBaseline />
        <Navbar />
        {/* children wrapped with main tag to prevent header and footer stick together in undesigned and empty pages  */}
        <main style={{minHeight:'100vh',paddingTop:'80px'}} >
         {children}
        </main>
        <Footer />
    </>
  )
}

export default Layout