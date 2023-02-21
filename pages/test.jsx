import React from 'react'
import {Box,Grid,Container,TextField,Button, Typography} from '@mui/material'
import ViolaCard from '../comps/violaObjects/ViolaCard'

const test = () => {
  return (
    <Box sx={{width:'100%',height:'100%',background:'gray',display:'flex',justifyContent:'center',alignItems:'center'}} >
        <ViolaCard />
    </Box>
  )
}

export default test