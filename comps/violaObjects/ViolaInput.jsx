import React from 'react'
import { TextField, Box, Typography } from '@mui/material';
import { useField } from 'formik';
import { alpha, styled, useTheme } from '@mui/material/styles';


const ViolaInput = ({label, value}) => {


  return (
    <Box sx={{display:'flex', flexDirection:'column',mb:'16px'}} >
        <Typography variant='p' >{label}</Typography>
        <TextField
        size="small"
        variant="outlined"
        sx={{
          outline:'none',
          '& .MuiInputBase-input' : {
            boxShadow:'3px 3px 10px rgba(0, 0, 0, 0.1)',
          },    
        }}
        my={1} />
    </Box>
  )
}

export default ViolaInput