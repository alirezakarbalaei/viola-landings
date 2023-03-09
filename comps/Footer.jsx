

import { styled, useTheme } from "@mui/material/styles";
import {Paper, Box , Grid, ListItem, List, Typography ,Divider, Container, useMediaQuery, Accordion, AccordionSummary, AccordionDetails, Stack, Button} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";




function Footer() {
  let currentBreakPoint = useTheme();
  const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));

  const footerLists = [
    {
      headerName: "ویولا",
      headerLinks: [
        {
          linkName: "درباره ما",
          route: "/aboutUs",
        },
        {
          linkName: "ورود و ثبت نام",
          route: "/auth",
        },
        // {
        //   linkName: "نقشه سایت",
        //   route: "/example3",
        // },
      ],
    },
    {
      headerName: "پشتیبانی",
      headerLinks: [
        {
          linkName: "تماس با ما",
          route: "/contactUs",
        },
        {
          linkName: "سوالات متداول",
          route: "/faq",
        },
        // {
        //   linkName: "انتقادات و پیشنهادات",
        //   route: "/exampleroute1",
        // },
      ],
    },
    {
      headerName: "اطلاعات قانونی",
      headerLinks: [
        {
          linkName: "قوانین و مقررات",
          route: "/privacyPolicy",
        },
        // {
        //   linkName: "شرایط استفاد",
        //   route: "/useGuide",
        // },
        // {
        //   linkName: "حریم خصوصی",
        //   route: "/userPrivacy",
        // },
      ],
    },
  ];

  const socialMedias = [
    {
      iconSrc: "/assets/socialMedias/telegram.svg",
      href: "https://telegram.org",
    },
    {
      iconSrc: "/assets/socialMedias/whatsapp.svg",
      href: "https://whatsapp.com",
    },
    {
      iconSrc: "/assets/socialMedias/instagram.svg",
      href: "https://instagram.com",
    },
    {
      iconSrc: "/assets/socialMedias/twitter.svg",
      href: "https://twitter.com",
    },
    {
      iconSrc: "/assets/socialMedias/linkdin.svg",
      href: "https://linkedin.com",
    },
  ];

  // const footerDirection = useTheme().direction;

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        // height: "90vh",
        boxShadow: "3px 3px 50px 3px rgba(0, 0, 0, 0.15)",
        background: "#282828",
        pt: 5,
      }}
    >
      <Container maxWidth="xl" sx={{ color: "#fff" }}>
        <Grid container>
          <Grid
            item
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: {
                xs: "center",
                sm: "center",
                md: "flex-start",
                lg: "flex-sart",
              },
              gap: "15px",
            }}
            xs={12}
            md={6}
          >
            {/* start of location and contact container in desktop */}
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "flex", lg: "flex" },
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {/* location box */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <img width="32px" src="/assets/footer/location.svg" alt="" />
                <Typography variant="footer" mx={2}>
میدان امام خمینی، خیابان سی تیر، نبش کوچه مدبر، پلاک 2 طبقه 2
                </Typography>
              </Box>
              {/* end location box */}

              {/* contact box */}
              <Box
                sx={{
                  display: "flex",
                  justify: "center",
                }}
              >
                <img width="32px" src="/assets/footer/call.svg" alt="" />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="footer" mx={2}>
                  <a href="tel:02162805">
                    021-62805
                  </a>
                  </Typography>
                  <Typography variant="footer" mx={2}>
                    <a href="mailto:info@violapay.com">
                  info@violapay.com
                    </a>
                  </Typography>
                </Box>
              </Box>
              {/* end of contact box*/}
            </Box>
            {/* end of location and contact container in desktop*/}

            {/* this Box contains logo and social media icons */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "19px",
                mb: 3,
              }}
            >
              <img width={90} height={100} src="/assets/logo/white-logo.svg" />
              <Typography sx={{ display: "block" }} variant="footer">
                ویولا پرداخت لحظه‌ای سفارشات ارزی شما
              </Typography>

              {/* social medias Stack */}
              <Stack
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                {socialMedias.map((socialMedia, i) => (
                  <a key={i} href={socialMedia.href} target='_blank' rel="external" >
                  <Button sx={{ borderRadius: "10px" }}>
                    <Box
                      sx={{
                        width: lessThanMd ? "25px" : "28px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <img width="100%" src={socialMedia.iconSrc} alt="" />
                    </Box>
                  </Button>
                  </a>
                ))}
              </Stack>
              {/* end of social medias Stack */}
            </Box>
            {/* end of logo and social medias container box */}

            {/* start of location and contact container in mobile and tablet */}
            <Box
              sx={{
                display: { xs: "flex", sm: "flex", md: "none", lg: "none" },
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {/* location box */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <img width="32px" src="/assets/footer/location.svg" alt="" />
                <Typography variant="footer" mx={2}>
                  تهران، خیابان ۳۰ تیر، پلاک ۱ واحد ۷
                </Typography>
              </Box>
              {/* end location box */}

              {/* contact box */}
              <Box
                sx={{
                  display: "flex",
                  justify: "center",
                }}
              >
                <img width="32px" src="/assets/footer/call.svg" alt="" />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="footer" mx={2}>
                    021-88882223
                  </Typography>
                  <Typography variant="footer" mx={2}>
                    12457546452486
                  </Typography>
                </Box>
              </Box>
              {/* end of contact box*/}
            </Box>
            {/* end of location and contact container in mobile and tablet*/}
          </Grid>

          {/* this grid is for list items in desktop mode */}
          <Grid item
            md={6}
            sx={{
              width: "100%",
              display: { xs: "none", sm: "none", md: "flex", lg: "flex" },
              gap: "100px",
            }}
          >
            {footerLists.map((footerList, i) => (
              <List
                key={i}
                sx={{
                  fontSize: {
                    xs: ".8rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  },
                }}
              >
                <Typography variant="h1" sx={{color:'#9e9e9e'}}>{footerList.headerName}</Typography>
                {footerList.headerLinks.map((footerList, j) => (
                  <Link href={footerList.route} key={j}>
                    <ListItem
                      key={j}
                      sx={{
                        padding: {
                          xs: "0",
                          sm: "0",
                          textAlign: "right",
                          cursor: "pointer",
                          textAlign: "left",
                        },
                      }}
                    >
                      {footerList.linkName}
                    </ListItem>
                  </Link>
                ))}
              </List>
            ))}
          </Grid>
          {/* end of the list items grid for desktop mode */}

          {/* this grid contains list items for xs and sm breakpoint */}
          {footerLists.map((footerList, j) => (
          <Grid
            item
            sx={{
              width: "100%",
              display: { xs: "flex", sm: "flex", md: "none", lg: "none" },
              justifyContent: "center",
              alignItems: "center",
              my: 1,
            }}
          >
            <Accordion sx={{width:'100%', color:'#fff !important', background:'#282828'}}>
              <AccordionSummary
                expandIcon={<AddIcon sx={color="#FFF"}} />
              >
              <Typography variant="h1" sx={{color:'#9e9e9e'}}>{footerList.headerName}</Typography>
              </AccordionSummary>
              {footerLists.map((footerList, m) => (

              <AccordionDetails key={m} >
                   <Typography variant="h1" sx={{color:'#9e9e9e'}}>{footerList.linkName}</Typography>
              </AccordionDetails>
              ))}
            </Accordion>
          </Grid>
                 ))}

          {/* end of the xs and sm grid for list items */}
        </Grid>

        {/* this is for copyright section */}

        <Grid
          container
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            py: 1,
            borderTop: "1px solid #fff",
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              padding: "14px",
            }}
          >
            {/* nested typography for copyright design handling and this 2 typography just show in mobile and tablet mode */}
            <Typography variant="copyRight">
              تمامی حقوق این سایت نزد ویولا محفوظ است
              <Typography
                mx={3}
                sx={{
                  display: {
                    xs: "none",
                    sm: "none",
                    md: "inline-block",
                    lg: "inline-block",
                  },
                }}
                variant="copyRight"
              >
                2010 - 2022
              </Typography>
            </Typography>
            {/* end of nested typography for copyright handling design */}

            {/* below typography just used in justify between in box parent for show in desktop mode breakpoinst */}
            <Typography
              variant="copyRight"
              sx={{
                display: { xs: "block", sm: "block", md: "none", lg: "none" },
              }}
            >
              2010 - 2022
            </Typography>
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}

export default Footer;
