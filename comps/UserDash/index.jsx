import UserDashNav from "./UserDashNav"
import { Box, Container } from '@mui/material'

export default function index({fakeDashboard}) {
  return (
    fakeDashboard ? (
      // show the fake dashboard if fakeDashboard prop declared true
      <Box maxWidth="xl">
      <UserDashNav/>
    </Box>
    ) : (
      // show the main dashboard if fakeDashboard props declared false
      <Box maxWidth="xl">
      <UserDashNav/>
      im fake
    </Box>
    )
  )
}
