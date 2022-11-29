import Grid from "@mui/material/Grid";
import Box from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import { useTheme } from "@mui/material/styles";
import { InputBase } from "@mui/material";
import Divider from "@mui/material/Divider";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

function Footer() {
  const footerDirection = useTheme().direction;
  return (
    <Box sx={{ px: "40px", mt: "100px", textAlign: "right",background:'#282828' }}>
      <Grid container>
        {/* this grid is for subscribe textfield */}
        <Grid item sx={{display:'flex',flexDirection:'column', gap:'22px',my:3,alignItems:{xs:'center',sm:'center',md:'flex-start',lg:"flex-start"}}} xs={12} md={6}>
          <img
            width={90}
            height={100}
            layout="fill"
            src="/assets/logo/nav-logo.svg"
          />
          <Typography
            sx={{ display: "block" }}
            variant="subtitle"
            color="text.primary"
          >
            آخرین به‌روزرسانی‌ها را درباره ویژگی‌های جدید و به‌روزرسانی‌های
            محصول ویولا دریافت کنید.
          </Typography>
          <Box sx={{width:{xs:"100%",sm:'100%',md:'50%'},display:"flex"}}>
            <InputBase
              sx={{
                border: "1px solid #828382",
                borderRadius: "8px",
                flexGrow: 1,
                height: "42px",
                display:"inline-flex"
              }}
            />
            <Button sx={{ display:'inline-flex',mx: "16px" }} variant="contained" color="primary">
              عضویت
            </Button>
          </Box>
        </Grid>
        {/* this grid is for list items */}
        <Grid container spacing={2} sx={{textAlign:'left'}}>
          <Grid item md={4} xs={6} sm={6}>
            <List sx={{fontSize:{xs:'.8rem',display:'flex',flexDirection:'column',gap:'10px'}}}>
              <Typography variant="h5" color="text.primary">
                ویولا
              </Typography>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>درباره ما</ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>دعوت دوستان</ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>امکانات</ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>نقشه سایت</ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>
                فرصت های شغلی
              </ListItem>
            </List>
          </Grid>
          <Grid item md={4} xs={6} sm={6}>
            <List sx={{fontSize:{xs:'.8rem'},display:'flex',flexDirection:"column",gap:'10px'}}>
              <Typography variant="h5" color="text.primary">
                پشتیبانی
              </Typography>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>تماس با ما</ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>
                سوالات متداول
              </ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>
                انتقادات و پیشنهادات
              </ListItem>
            </List>
          </Grid>
          <Grid item md={4} xs={6} sm={6}>
            <List sx={{fontSize:{xs:'.8rem'},display:'flex',flexDirection:"column",gap:'10px'}}>
              <Typography variant="h5" color="text.primary">
                اطلاعات قانونی
              </Typography>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>
                قوانین و مقررات
              </ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>
                شرایط استفاده
              </ListItem>
              <ListItem sx={{ color: "text.secondary",padding:{xs:'0',sm:'0',textAlign:'right'} }}>حریم خصوصی</ListItem>
            </List>
          </Grid>
        </Grid>
      </Grid>
      {/* this is for copyright section */}
      <Divider sx={{display:{xs:'none',sm:"none"}}} variant="middle" />
      <Grid
        container
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          pt: "34px",
          pb: "54px",
        }}
      >
        <Grid item sm={6} md={12} sx={{width:'100%',display:'flex',flexDirection:{xs:'column',sm:'column',md:'row',lg:'row'},justifyContent:{xs:'center',sm:"center",md:'space-between',lg:'space-between'}}}>
          <Stack
            sx={{
              my:3,
              width: "100%",
              display: "flex",
              flexDirection: "row",
              gap:'20px',
              justifyContent: {xs:'center',md:'flex-start',xl:'flex-start'},
            }}
          >
            <img src="/assets/icons/socialmedia/facebook.svg" alt="" />
            <img src="/assets/icons/socialmedia/instagram.svg" alt="" />
            <img src="/assets/icons/socialmedia/linkdin.svg" alt="" />
            <img src="/assets/icons/socialmedia/twitter.svg" alt="" />
            <img src="/assets/icons/socialmedia/facebook.svg" alt="" />
          </Stack>
          <Box>
          <Typography sx={{display:'flex',justifyContent:{xs:'center',sm:'center',md:"flex-end",lg:"flex-end"}}} variant="subtitle" color="text.primary">
            تمامی حقوق این سایت نزد ویولا محفوظ است
          </Typography>

          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Footer;
