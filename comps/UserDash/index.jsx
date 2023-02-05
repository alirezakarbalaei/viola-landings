import { useState, useEffect, useContext } from 'react';
import UserDashNav from "./UserDashNav"
import { Box, Container, Grid,
  useMediaQuery,
  useTheme
} from '@mui/material'
import UserDashContent from "./UserDashContent"
import axios from 'axios';
import UserTickets from '../../context/UserTickets';
import useAxios from '../../hooks/useAxios';


export default function index({fakeDashboard,req}) {
  const {userTickets, setUserTickets} = useContext(UserTickets)
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));
  const [data, setData] = useState()


const { response, error, loading } = useAxios({
  method: 'get',
  url: 'http://sample.localhost/api/panel/orders/pending',
  headers: null,
  data:null
})


useEffect(() => {
  if (response !== null) {
      setData(response);
  }
}, [response]);

  return (
    fakeDashboard ? (
      // show the fake dashboard if fakeDashboard prop declared true
      <Grid >
      <UserDashNav/>
    </Grid>
    ) : (
      // show the main dashboard if fakeDashboard props declared false
      <Box sx={{position:'relative',overflow:'hidden',display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center'}} >
      <UserDashNav/>
        <UserDashContent/>
    </Box>
    )
  )
}
