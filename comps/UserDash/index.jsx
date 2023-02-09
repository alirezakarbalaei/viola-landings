import { useState, useEffect, useContext } from 'react';
import UserDashNav from "./UserDashNav"
import { Box, Container, Grid,
  useMediaQuery,
  useTheme
} from '@mui/material'
import UserDashContent from "./UserDashContent"
import UserTickets from '../../context/UserTickets';




export default function index() {
  const {userTickets, setUserTickets} = useContext(UserTickets)
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));
  const [changeMenu, setChangeMenue] = useState(1)

  const handleChangeMenu = (id) => {
    setChangeMenue(id)
    console.log('this is selected menu id: ',id)
  }
 
  return (
   
      // show the main dashboard if fakeDashboard props declared false
      <Box sx={{position:'relative',overflow:'hidden',display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center'}} >
      
    <UserDashNav handleChangeMenu={handleChangeMenu} />
        <UserDashContent changeMenu={changeMenu} />
    </Box>
  )
}
