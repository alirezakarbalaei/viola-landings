import UserDashNav from "./UserDashNav"
import { Box, Container, Grid } from '@mui/material'
import UserDashContent from "./UserDashContent"

export default function index({fakeDashboard}) {
  return (
    fakeDashboard ? (
      // show the fake dashboard if fakeDashboard prop declared true
      <Grid >
      <UserDashNav/>
    </Grid>
    ) : (
      // show the main dashboard if fakeDashboard props declared false
      <Grid container >
      <UserDashNav/>
        <UserDashContent/>
    </Grid>
    )
  )
}
