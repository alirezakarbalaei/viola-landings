import React from 'react'
import { TextField, Box, Typography } from '@mui/material';
import { useField } from 'formik';
import { alpha, styled, useTheme } from '@mui/material/styles';


const ViolaInput = ({label, ...props}) => {
    const [ field, meta] = useField(props);
    // console.log('field: ', field);
    // console.log('meta: ', meta);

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
        my={1} {...field} {...props} />
    </Box>
  )
}

export default ViolaInput