
import {useState, useEffect} from 'react';
import Navbar from "./Navbar"
import Footer from "./Footer"
import {Container, CssBaseline} from "@mui/material";
import { useRouter } from 'next/router'
import UserPanelNav from "./UserPanel/UserPanelNav";

function Layout({children}) {
  const [userpanel, setUserpanel] = useState(false)
  const router = useRouter()
  if(router.asPath.includes('/userpanel')){
    useEffect(() => {
      setUserpanel(true)
    },[router])
    }
 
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