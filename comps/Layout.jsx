
import {useState, useEffect} from 'react';
import Navbar from "./Navbar"
import Footer from "./Footer"
import {Container, CssBaseline} from "@mui/material";
import { useRouter } from 'next/router'
import UserDashNav from './UserDash/UserDashNav'
import UserDashContent from './UserDash/UserDashContent';
import {Box} from '@mui/material';


function Layout({children}) {
  const { pathname } = useRouter();


  return (
    <>
      <CssBaseline />
        
      <Navbar />
      
        {/* children wrapped with main tag to prevent header and footer stick together in undesigned and empty pages  */}
       { pathname.includes('/userpanel') ?  
       
       <>
       <Box sx={{position:'relative',top:'60px',overflow:'hidden',display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center'}} >
       <UserDashNav />
       <UserDashContent children={children} /> 
       </Box>
       </>
       
       
       : 
       <>
       <main style={{minHeight:'100vh',paddingTop:'80px'}} >
         {children}
        </main>
        <Footer />
        </>
}
    </>
  )
}

export default Layout