import { useState, useEffect } from 'react';
import UserDashNav from "./UserDashNav"
import { Box, Container, Grid,
  useMediaQuery,
  useTheme
} from '@mui/material'
import UserDashContent from "./UserDashContent"


export default function index({fakeDashboard,req}) {
  
  const currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

  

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
