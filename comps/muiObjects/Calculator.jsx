import React from 'react'
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography";
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles"


const currencies = [
    {
      value: 'دلار آمریکا',
      label: '$',
      flag:"1"
    },
    {
      value: 'دلار کانادا',
      label: '€',
      flag:"1"
    },
    {
      value: 'ین ژاپن',
      label: '฿',
      flag:"1"
    },
    {
      value: 'ریال ایران',
      label: '¥',
      flag:"1"
    },
  ];

    
function Calculator() {
const calculatorDir = useTheme().direction;
    const [currency, setCurrency] = React.useState('EUR');
  
    const handleChange = (event) => {
      setCurrency(event.target.value);
    };


  return (
    <Box sx={{
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        padding:"24px 16px",
        gap:"10px",
        width:"100%",
        border:"1px solid #EBECEB",
        backdropFilter:"blur(24px)",
        borderRadius:"16px",
        margin:"66px auto"
    }}>
        <Typography variant='subtitle' color="textcolor.main">قیمت های لحظه ای ویولا</Typography>
      <Grid container sx={{
        width:"100%",
        display:"flex",
        justifyContent:"center",
        gap:"24px",
      }}>
                <TextField
          id="outlined-textarea"
          placeholder="مقدار مورد نظر خود را وارد کنید"
          sx={{
            display:"inline-flex",
            flexGrow:"1",
            '& .MuiInputBase-root':{
                border:"1px solid white"
            },
            '& .MuiInputBase-input':{
                color:'white'
            }
          }}
        />
      <TextField
          id="outlined-select-currency"
          select
          value={currency}
          onChange={handleChange}
        //   helperText="Please select your currency"
          sx={{
            width:"30%",
            display:"inline-flex",
            '& .MuiInputBase-root':{
                border:"1px solid white"
            }
          }}
          
        >
          {currencies.map((option) => (
            <MenuItem  key={option.value} value={option.value}>
              {option.value}
              
            </MenuItem>
          ))}
        </TextField>

      </Grid>
      <Grid container sx={{
        width:"100%",
        display:"flex",
        justifyContent:"center",
        gap:"24px"
      }}>
                <TextField

          id="outlined-textarea"
          placeholder="0"
          sx={{
            display:"inline-flex",
            flexGrow:"1",
            '& .MuiInputBase-root':{
                border:"1px solid white"
            },
            '& .MuiInputBase-input':{
                color:'white'
            }
          }}
        />
      <TextField
          id="outlined-select-currency"
          value="ریال ایران"
          onChange={handleChange}
        //   helperText="Please select your currency"
          sx={{
            width:"30%",
            display:"inline-flex",
            '& .MuiInputBase-root':{
                border:"1px solid white"
            },
            '& .MuiInputBase-input':{
                color:'white',
            }
          }}
        />


      </Grid>

    </Box>
  )
}

export default Calculator