import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import VideoSection from "../comps/VideoSection";
import BasicCard from "../comps/violaObjects/BasicCard";
import Cctus from '../public/assets/permissions/cctus.svg'
import Enamad from '../public/assets/permissions/enamad.svg'
import RandT from '../public/assets/permissions/randt.svg'
import Shaparak from '../public/assets/permissions/shaparak.svg'
import { useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material";


function aboutUs() {
  const currentBreakPoint = useTheme();
  const lessThanMid = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
  return (
    <Container maxWidth="xl" sx={{ my: "70px" }}>
    <Grid container>
      <Grid
        item
        sx={{width: "100%", alignSelf: "center" }}
        xs={12}
        sm={12}
        md={6}
        lg={6}
      >
        <Typography variant="h5" color="text.primary">
           تیم ویولاپیمنت 
        </Typography>
        <Typography variant="h5" color="text.primary">
            در پرداخت و نقدینگی های بین المللی در کنار شماست.
        </Typography>
        <Typography variant="subtitle" color='text.primary' sx={{marginTop:'100px'}} > تلاش تیم ویولا پیمنت  برای جلب رضایت و اعتماد شما مشتریان عزیز می باشد.</Typography>
      </Grid>
      <Grid
        item
        sx={{ width: "100%", display: "flex", justifyContent: "center" }}
        xs={12}
        sm={12}
        md={6}
        lg={6}
        py={2}
      >
        <img width={lessThanMid ? '300px' : '80%'} src="/assets/aboutus/illustration.svg" alt="" />
      </Grid>
      <Grid item sx={{width: "100%",gap:'10px',display:'flex',flexDirection:'column',px:3 }} xs={12} sm={12} md={6} lg={6}>
      
      <VideoSection />
      
      </Grid>
      <Grid item sx={{ width: "100%",gap:'10px',display:'flex',flexDirection:'column',px:3 }} xs={12} sm={12} md={6} lg={6}>
          <Typography variant="h5" color="text.primary" sx={{my:3}} >معرفی ویولا </Typography>
          <Typography variant="p" color="text.primary" >
            اعتماد شما سرمایه ی ماست. شما می توانید در این ویدئو با تیم ویولا و نحوه ارائه خدمات ویولا بیشتر آشنا شوید. همه تلاش تیم ویولا ارائه خدماتی منصفانه در کمترین زمان کاری است. ما در این ویدئو قصد داریم شما را با مجموعه ویولا و نحوه ارائه خدمات ویولا بیشتر آشنا کنیم تا برای شما آرامش خاطر را مهیا کنیم و با شما هم مسیر باشیم.
          </Typography>
          <br />
          <Typography variant="p" color="text.primary">
          ما قصد داریم در خاطر شما بمانیم.
          </Typography>




      </Grid>

      <Grid item sx={{ width: "100%",gap:'10px',display:'flex',flexDirection:'column',px:3 }} xs={12} sm={12} md={12} lg={12}>
          <Typography variant="h5" color="text.primary" sx={{my:3}} >معرفی ویولا </Typography>
          <Typography variant="p" color="text.primary" >
          در همین آغاز به کار ویولا ، تابع قوانین و مقررات کشور عزیزمان حرکت می کنیم و معتقدیم در سایه قانون است که می توان به فعالیت مفید و سازنده پرداخت. لیست برخی از مجوزهای ویولا پیمنت را می توانید مشاهده کنید. 
          </Typography>





      </Grid>
      <Grid  container sx={{display:"flex",justifyContent:"center"}}>

          <BasicCard title="مجوز شبکه الکترونیکی پرداخت شاپرک">
            <Enamad />
          </BasicCard>


          <BasicCard title="عضو نظام صنفی رایانه ای کشور">
            <Cctus />
          </BasicCard>

          <BasicCard title="مجوز وزارت علوم،تحقیققات و فناوری">
            <RandT />
          </BasicCard>

          <BasicCard title="مجوز شبکه الکترونیکی پرداخت شاپرک">
            <Shaparak />
          </BasicCard>
          

      </Grid>

    </Grid>
  </Container>
  )
}

export default aboutUs