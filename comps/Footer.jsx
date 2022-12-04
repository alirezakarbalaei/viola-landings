import Grid from "@mui/material/Grid";
import Box from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import Container from "@mui/material/Container";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import Accordion from '@mui/material/accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';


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
    <Box   sx={{
      position:'relative',
      // height: "90vh",
      boxShadow:'3px 3px 50px 3px rgba(0, 0, 0, 0.15)',
      background:"#282828",
      pt:"100px"
    }}>
    <Container maxWidth="xl" sx={{ color: "#fff" }}>
      <Grid container>
        {/* this grid is for subscribe textfield */}
        <Grid
          item
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            alignItems: "center",
          }}
          xs={12}
          md={6}
        >
          {/* location box */}
          <Box sx={{ width: "100%", display: "flex", alignItems: "center" }}>
            <img width="32px" src="/assets/footer/location.svg" alt="" />
            <Typography variant="p">
              تهران، خیابان ۳۰ تیر، پلاک ۱ واحد ۷
            </Typography>
          </Box>

          {/* contact box */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              width="32px"
              src="/assets/footer/call.svg"
              alt=""
            />

            {/* this box implemented for handling 2 contact data responsive */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <Typography variant="p" mx={3}>
                021-88882223
              </Typography>
              <Typography variant="p" mx={3}>
                12457546452486
              </Typography>
            </Box>
          </Box>

          <img width={90} height={100} src="/assets/logo/nav-logo.svg" />
          <Typography sx={{ display: "block" }} variant="subtitle">
            ویولا پرداخت لحظه‌ای سفارشات ارزی شما
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {socialMedias.map((socialMedia, index) => (
              <Box
                sx={{
                  width: lessThanMd ? "25px" : "28px",
                  mx: lessThanMd ? "28px" : "21px",
                  mb:3
                }}
                key={index}
              >
                <img width="100%" src={socialMedia.iconSrc} alt="" />
              </Box>
            ))}
          </Box>
        </Grid>

        {/* this grid is for list items in desktop mode */}
        <Grid
          item
          xs={12}
          sm={6}
          md={6}
          lg={6}
          sx={{
            display: { xs: "none", sm: "none", md: "flex", lg: "flex" },
            justifyContent: "space-around",
            width: "100%",
          }}
        >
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
            <Typography variant="h5" >
              ویولا
            </Typography>
            <ListItem
              sx={{
                padding: { xs: "0", sm: "0", textAlign: "right" },
              }}
            >
              درباره ما
            </ListItem>
            <ListItem
              sx={{
                padding: { xs: "0", sm: "0", textAlign: "right" },
              }}
            >
              دعوت دوستان
            </ListItem>
            <ListItem
              sx={{
                padding: { xs: "0", sm: "0", textAlign: "right" },
              }}
            >
              امکانات
            </ListItem>
            <ListItem
              sx={{
                padding: { xs: "0", sm: "0", textAlign: "right" },
              }}
            >
              نقشه سایت
            </ListItem>
            <ListItem
              sx={{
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
              <Typography variant="h5" >
                پشتیبانی
              </Typography>
              <ListItem
                sx={{

                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                تماس با ما
              </ListItem>
              <ListItem
                sx={{

                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                سوالات متداول
              </ListItem>
              <ListItem
                sx={{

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
              <Typography variant="h5" >
                اطلاعات قانونی
              </Typography>
              <ListItem
                sx={{

                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                قوانین و مقررات
              </ListItem>
              <ListItem
                sx={{

                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                شرایط استفاده
              </ListItem>
              <ListItem
                sx={{

                  padding: { xs: "0", sm: "0", textAlign: "right" },
                }}
              >
                حریم خصوصی
              </ListItem>
            </List>
          </Grid>
        </Grid>
        {/* end of the list items grid for desktop mode */}






{/* this grid contains list items for xs and sm breakpoint */}
<Grid item sx={{
  width:'100%',
  display:{xs:'flex',sm:'flex',md:'none',lg:'none'},
  justifyContent:'center',
  alignItems:'center',
  my:4
}}>
<Accordion>
  <AccordionSummary
  expandIcon={<AddIcon />}
  aria-controls='panel1a-content'
  id='panel1a-header'
  >
 
<Typography>
  viola account
</Typography>
  </AccordionSummary>
  <AccordionDetails>
  <Typography>
      im lorem ipsum and have no idea why you should use my junk content only for development!!!!
    </Typography>
  </AccordionDetails>
</Accordion>
</Grid>

{/* end of the xs and sm grid for list items */}





      </Grid>







      {/* this is for copyright section */}
      <Divider sx={{ display: { xs: "none", sm: "none"} }} variant="middle" />
      <Grid
        container
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          pt: "34px",
          borderTop:'1px solid #fff'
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
          <Box sx={{width:'100%',display:'flex', justifyContent:'space-between', padding:'14px'}} >
            <Typography
              variant="subtitle"
            >
              تمامی حقوق این سایت نزد ویولا محفوظ است
            </Typography>
            <Typography variant='cardDetail'>
            2010 - 2022
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
    </Box>
  );
}

export default Footer;
