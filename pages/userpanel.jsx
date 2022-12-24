import UserPanel from "../comps/UserPanel";
import {Box, Grid, Container} from '@mui/material';

function Userpanel() {
  return (
    <Container maxWidth="xl" sx={{ my: "70px" }}>
    <Box>
        <UserPanel />
    </Box>
    </Container>
  )
}

export default Userpanel