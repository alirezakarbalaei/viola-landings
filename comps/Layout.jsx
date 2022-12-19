
import Navbar from "./Navbar"
import Footer from "./Footer"
import Container from '@mui/material/Container';
import CssBaseline from "@mui/material/CssBaseline";
import { useRouter } from 'next/router'
import UserPanelNav from "./UserPanel/UserPanelNav";
import {useState, useEffect} from 'react';

function Layout({children}) {
  const [userpanel, setUserpanel] = useState(false)
  const router = useRouter()
  if(router.asPath.includes('/userpanel')){
    useEffect(() => {
      setUserpanel(true)
    },[router])
    }
 
  console.log('this is router from layout: ', router.asPath)
  return (
    <>
      <CssBaseline />
        <Navbar />
        {/* children wrapped with main tag to prevent header and footer stick together in undesigned and empty pages  */}
        {userpanel && <UserPanelNav />}
        <main style={{minHeight:'100vh',paddingTop:'80px'}} >
         {children}
        </main>
        <Footer />
    </>
  )
}

export default Layout