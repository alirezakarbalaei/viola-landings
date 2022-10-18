import Grid from "@mui/material/Grid" 
import Box from "@mui/material/Grid"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import Typography from "@mui/material/Typography"
import Image from "next/image"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack"
import { styled } from '@mui/material/styles';
import Paper from "@mui/material/Paper"
import { useTheme } from "@mui/material/styles"
import { InputBase } from "@mui/material"
import Divider from "@mui/material/Divider"


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

function Footer() {
  const footerDirection = useTheme().direction;
  return (
    <Box sx={{px:"80px",my:"100px",textAlign:"right"}}>
    <Grid container>
      {/* this grid is for subscribe textfield */}
      <Grid item md={6}>
        <img width={114} height={36} layout="fill" src="/assets/logo/logo-footer.svg" />
        <Typography sx={{display:"block"}} variant="subtitle" color="text.primary">آخرین به‌روزرسانی‌ها را درباره ویژگی‌های جدید و به‌روزرسانی‌های محصول ویولا دریافت کنید.</Typography>
        <Box>
        <InputBase sx={{border:"1px solid #828382",borderRadius:"8px",flexGrow:1,height:"42px"}} />
      <Button sx={{mx:"16px"}} variant="contained" color="primary" >عضویت</Button>
        </Box>
      </Grid>
      {/* this grid is for list items */}
      <Grid container spacing={2} md={6}>
        <Grid item md={4} xs={12} sm={12} sx={{textAlign:'right'}}>
          <List>
            <Typography variant="h5" color="text.primary">ویولا</Typography>
            <ListItem sx={{color:"text.secondary"}} >درباره ما</ListItem>
            <ListItem sx={{color:"text.secondary"}} >دعوت دوستان</ListItem>
            <ListItem sx={{color:"text.secondary"}} >امکانات</ListItem>
            <ListItem sx={{color:"text.secondary"}} >نقشه سایت</ListItem>
            <ListItem sx={{color:"text.secondary"}} >فرصت های شغلی</ListItem>
          </List>
        </Grid>
        <Grid item md={4} xs={12} sm={12}>
          <List>
            <Typography variant="h5" color="text.primary">پشتیبانی</Typography>
            <ListItem sx={{color:"text.secondary"}} >تماس با ما</ListItem>
            <ListItem sx={{color:"text.secondary"}} >سوالات متداول</ListItem>
            <ListItem sx={{color:"text.secondary"}} >انتقادات و پیشنهادات</ListItem>
          </List>
        </Grid>
        <Grid item md={4} xs={12} sm={12}>
          <List>
            <Typography variant="h5" color="text.primary">اطلاعات قانونی</Typography>
            <ListItem sx={{color:"text.secondary"}} >قوانین و مقررات</ListItem>
            <ListItem sx={{color:"text.secondary"}} >شرایط استفاده</ListItem>
            <ListItem sx={{color:"text.secondary"}} >حریم خصوصی</ListItem>
          </List>
        </Grid>
      </Grid>
    </Grid>
    {/* this is for copyright section */}
    <Divider variant="middle" />
           <Grid container sx={{display:"flex",flexDirection:"row",justifyContent:"space-between",pt:"34px",pb:"54px"}}>
            <Grid item md={6} >
            <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 1, sm: 2, md: 4 }}
      >
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
            </Grid>
            <Grid item md={6} >
              <Typography variant="subtitle" color="text.primary" >تمامی حقوق این سایت نزد ویولا محفوظ است</Typography>
            </Grid>
            </Grid>     
    </Box>
  )
}

export default Footer