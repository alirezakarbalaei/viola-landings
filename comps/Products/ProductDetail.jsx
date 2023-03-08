import {useState} from 'react';
import {
  Grid,
  Box,
  Button,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import SpotifySvg from "../../public/assets/Products/spotify.svg";
import {ExpandMore, ExpandLess} from '@mui/icons-material';
import Image from 'next/image';
import ReactHtmlParser from 'react-html-parser'


export default function ProductDetail({ productDetails }) {
  const [open, setOpen] = useState(false)

  const handleExpands = () => {
    setOpen(!open)
  }

  return (
    <Box
    sx={{
      p: 3,
        borderRadius: "8px",
        background: "#FFFFFF",
        boxShadow: "3px 3px 10px rgba(0, 0, 0, 0.1)",
      
    }}
    my='100px'
    >
    <Accordion sx={{
   
      boxShadow:'none',
      width:'100%',
      '& .MuiAccordion-root' : {
        cursor:'none'
      },
      '& .MuiAccordionSummary-content': {
        cursor: 'default',
      }
    }} >
      <AccordionSummary
         aria-controls="panel1a-content"
         id="panel1a-header"
    >
        <Grid container>
          <Grid
            item
            xs={12}
            sm={12}
            md={3}
            lg={3}
            sx={{display:'flex',justifyContent:'center'}}
            mb={{xs:5}}
          >
          <Box sx={{width:'60%'}} >
            <Image 
            width='100%'
            height='100%'
            layout='responsive'
            src={productDetails.productLogo}
             />
          </Box>
          </Grid>
          <Grid
            item
            xs={12}
            sm={12}
            md={9}
            lg={9}
            sx={{ display:'flex',flexDirection:'column',justifyContent: "center", gap:'15px' }}
          >
            <Typography variant="h1">
            {productDetails.titleOfShortDes}
            </Typography>
            {/* this is for excerpt */}
            <Typography variant="p" >
             {ReactHtmlParser(productDetails.shortDes)}
            </Typography>

            <Box sx={{display:'flex', justifyContent:'flex-end'}} >
              
            <Button onClick={handleExpands} variant='container' sx={{ background:'#FFC23D', ":hover" : {
              background:'gray',color:'#FFF'
            },
            cursor:'pointer'
            }} >
            ادامه مطلب
            {open ? <ExpandLess/> : <ExpandMore/>}

            </Button>
            </Box> 
          </Grid>
         
        </Grid>
        
      </AccordionSummary>
      <AccordionDetails>
      {/* this is accordion details for full description */}
        <Box >
          
         
        {ReactHtmlParser(productDetails.description)}
          
        </Box>
      </AccordionDetails>
    </Accordion>
    </Box>
  );
}
