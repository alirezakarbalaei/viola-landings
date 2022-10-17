import React from 'react'
import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography";

const cardContainer = {
    display:"flex",
    margin:'64px auto'
}
const cardBackground = {
    position:"relative",
    borderRadius:"16px",
    background:'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(62, 120, 171, 0.2) 100%)',
    display:"flex",justifyContent:"center",alignItems:"center",flexGrow:1
}

const cardDescription = {
    color:"black"
}

function MainCard({iconPath="1",iconOverlayPath="2",title="3",description="4",invert=false}) {
  return (
    <Grid container spacing={4} style={cardContainer} sx={{flexDirection: invert ? 'row-reverse' : 'row'}}>
        <Grid item style={cardBackground} md={6} sx={{}} >
            <img src={iconPath} alt="" />
            <img style={{position:"absolute",

display:"flex",
alignItems:"center",
width:'250px',right: invert ? '460px' : '-124px'}} src={iconOverlayPath} alt="" />
        </Grid>
        <Grid item style={cardDescription} md={6} sx={{px:"20px"}} >
            <Typography variant="h5" color="text.primary">{title}</Typography>
            <p>
                {description}
            </p>
        </Grid>
    </Grid>
  )
}

export default MainCard