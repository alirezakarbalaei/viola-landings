import {useState, useEffect, useContext} from 'react';
import {Typography, Box, Grid, Button,ToggleButtonGroup, ToggleButton} from "@mui/material";
import FilteredGiftCards from '../../context/filteredGiftCards';
import EuroIcon from '@mui/icons-material/Euro';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CurrencyPoundIcon from '@mui/icons-material/CurrencyPound';


export default function GiftcardPrices({unit}) {
const {filterPrice} = useContext(FilteredGiftCards)
 const [price, setPrice] = useState(null)
useEffect(() => {
console.log('filtered price: ', filterPrice)
},[filterPrice])

  return (
    <Grid item xs={12} sm={12} md={12} lg={12} mb={8}>
    <Typography variant="h1" mb={3}>
    مبلغ گیفت کارت را انتخاب کنید
    </Typography>
    <ToggleButtonGroup 
    container value={price}  exclusive sx={{ display: "flex",width:'100%',flexDirection: "row", gap: "40px", height:'53px'}}  >
        {filterPrice.map((price, i) => (
      
          <ToggleButton
            sx={{
              position: "relative",
              overflow:'hidden',
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              width: "258px",
              borderRadius: "8px",
              border:'none',
              boxShadow: "3px 3px 30px rgba(0, 0, 0, 0.1)",
              transition:'.5s',
              opacity:0.3,
              transition:'.5s',
              boxShadow:'3px 3px 30px rgba(0, 0, 0, 0.1)',
              filter:'grayscale(1)',
              "&.Mui-selected" : {
                filter:'grayscale(0)',
                opacity:1,
                background:'#fff'
              },
              '&.MuiToggleButtonGroup-grouped' : {
                borderRadius:'15px !important'
              },
              ":hover" : {
                background:'#bbbbbb',
                color:'black',
                textShadow:'2px 2px 20px black',
                transform:'scale(1.1)'
              }

            }}
            onClick={() => setPrice(price)}
            aria-label ={price}
            value={price}
            key={i}
          >
        
            <Box
              sx={{
                position: "absolute",
                overflow: "hidden",
                background:'#8F00FF',
                height:'100vh',
                width:'20%',
                top:0,
                bottom:'150px',
                left:0,
                color:'#fff',
                padding:'6px'
               
              }}
            >
                {unit === 'USD' && <AttachMoneyIcon sx={{fontSize:'40px'}}  /> }
                {unit === 'EUR' && <EuroIcon sx={{fontSize:'40px'}}  />  }
                {unit === 'GBP' && <CurrencyPoundIcon sx={{fontSize:'40px'}} />}
                {unit === 'AED' && <i style={{fontSize:'25px' }} >دإ</i>}
            </Box>
            <Typography variant="cardDetail" sx={{width:'100%'}}>{`گیفت کارت ${price} `}{
              unit === 'USD' && 'دلاری' || unit === 'EUR' && 'یورویی' || unit === 'GBP' && 'پوندی' || unit === 'AED' && 'درهمی'
            }</Typography>
          </ToggleButton>
     
        )
        )
         }
      </ToggleButtonGroup>
  </Grid>
  )
}
