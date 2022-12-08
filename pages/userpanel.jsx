import UserPanel from "../comps/UserPanel";
import Box from '@mui/material/Box';
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

function userpanel() {
  return (
    <Container maxWidth="xl" sx={{ my: "70px" }}>
    <Box>
        <UserPanel />
    </Box>
    </Container>
  )
}

export default userpanel