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
import { InputBase } from "@mui/material";
import Divider from "@mui/material/Divider";
import Container from "@mui/material/Container";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

function Footer() {
  let currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  const socialMedias = [
    {
      iconSrc: "/assets/socialMedias/telegram.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/whatsapp.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/instagram.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/twitter.svg",
      href: "",
    },
    {
      iconSrc: "/assets/socialMedias/linkdin.svg",
      href: "",
    },
  ];

  // const footerDirection = useTheme().direction;

  return (
    <Container maxWidth="xl" sx={{color:'#fff'}}>
      <Grid container>
        {/* this grid is for subscribe textfield */}
        <Grid
          item
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            my: 3,
            alignItems: "center",
            background: "red",
          }}
          xs={12}
          md={6}
        >

          {/* location box */}
        <Box sx={{width:'100%',display:'flex',alignItems:'center'}}>
        <img width="32px" src="/assets/footer/location.svg" alt="" />
          <Typography
            variant="p"
          >
            تهران، خیابان ۳۰ تیر، پلاک ۱ واحد ۷
          </Typography>
        </Box>

{/* contact box */}
          <Box
            sx={{
              width:'100%',
              display: "flex",
              alignItems: "center",
              background:'orange'
            }}
          >
            <img width='32px' style={{background:'red'}} src="/assets/footer/call.svg" alt="" />
            
            {/* this box implemented for handling 2 contact data responsive */}
            <Box sx={{display:'flex',justifyContent:'space-around',alignItems:'center'}}>
              <Typography variant='p' mx={3} sx={{background:'crimson'}} >021-88882223</Typography>
              <Typography variant='p' mx={3} sx={{background:'crimson'}} >12457546452486</Typography>
            </Box>
          </Box>

          <img width={90} height={100} src="/assets/logo/nav-logo.svg" />
          <Typography
            sx={{ display: "block" }}
            variant="subtitle"
          >
            ویولا پرداخت لحظه‌ای سفارشات ارزی شما
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              background:'blue',
            }}
          >
            {socialMedias.map((socialMedia, index) => (
              <Box
                sx={{
                  width: lessThanMd ? "25px" : "28px",
                  mx: lessThanMd ? "28px" : "21px",
                }}
                key={index}
              >
                <img width="100%" src={socialMedia.iconSrc} alt="" />
              </Box>
            ))}
          </Box>
        </Grid>

        {/* this grid is for list items in desktop mode */}
          <Grid item xs={12} sm={6} md={6} lg={6} sx={{display:{xs:'none',sm:'none',md:'flex',lg:'flex',},justifyContent:'space-around',width:'100%',background:'purple'}}>
            <List
              sx={{
                fontSize: {
                  xs: ".8rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                },
              }}
            >
              <Typography variant="h5" color="text.primary">
                ویولا
              </Typography>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                درباره ما
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                دعوت دوستان
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                امکانات
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                نقشه سایت
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                فرصت های شغلی
              </ListItem>
            </List>

          <Grid item md={4} xs={6} sm={6}>
            <List
              sx={{
                fontSize: { xs: ".8rem" },
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <Typography variant="h5" color="text.primary">
                پشتیبانی
              </Typography>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                تماس با ما
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                سوالات متداول
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                انتقادات و پیشنهادات
              </ListItem>
            </List>
          </Grid>
          <Grid item md={4} xs={6} sm={6}>
            <List
              sx={{
                fontSize: { xs: ".8rem" },
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              
              <Typography variant="h5" color="text.primary">
                اطلاعات قانونی
              </Typography>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                قوانین و مقررات
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                شرایط استفاده
              </ListItem>
              <ListItem
                sx={{
                  color: "text.secondary",
                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                حریم خصوصی
              </ListItem>
            </List>

          </Grid>
        </Grid>
      </Grid>

      {/* this is for copyright section */}
      <Divider sx={{ display: { xs: "none", sm: "none" } }} variant="middle" />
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
        <Grid
          item
          sm={6}
          md={12}
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: { xs: "column", sm: "column", md: "row", lg: "row" },
            justifyContent: {
              xs: "center",
              sm: "center",
              md: "space-between",
              lg: "space-between",
            },
          }}
        >
          <Box>
            <Typography
              sx={{
                display: "flex",
                justifyContent: {
                  xs: "center",
                  sm: "center",
                  md: "flex-end",
                  lg: "flex-end",
                },
              }}
              variant="subtitle"
              color="text.primary"
            >
              تمامی حقوق این سایت نزد ویولا محفوظ است
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Footer;
