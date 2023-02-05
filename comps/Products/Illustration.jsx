import { Grid, Box } from "@mui/material";
import Figma from '../../public/assets/Products/figma.svg';
import Giftcard from '../../public/assets/Products/giftcard.svg';
import Image from 'next/image';

export default function Illustration({illustrationSrc}) {
  return (
   <Grid item width='100%' sx={{display:'flex',justifyContent:'center',alignItems:'center'}}  xs={12} sm={12} md={6} lg={6}  >
   <Box sx={{position:'relative',width:'80%'}} >
    <Image
            width="100%"
            height='70%'
            layout="responsive"
            src={illustrationSrc}
            style={{position:'absolute'}}
          />
   </Box>
   </Grid>
  );
}
