import { Grid } from "@mui/material";
import Figma from '../../../public/assets/Products/figma.svg';
import Giftcard from '../../../public/assets/Products/giftcard.svg';

export default function Illustration({illustrationSrc}) {
  return (
   <Grid item sx={{width:'100%'}} xs={12} sm={12} md={6} lg={6}  >
    <Giftcard style={{width:'100%',padding:'30px'}} />
   </Grid>
  );
}
