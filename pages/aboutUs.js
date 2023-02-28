import {Grid, Typography, Container, useTheme, useMediaQuery, Box} from "@mui/material";
import VideoSection from "../comps/VideoSection";
import BasicCard from "../comps/violaObjects/BasicCard";
import Cctus from '../public/assets/permissions/cctus.svg'
import Enamad from '../public/assets/permissions/enamad.svg'
import RandT from '../public/assets/permissions/randt.svg'
import Shaparak from '../public/assets/permissions/shaparak.svg'
import Image from 'next/image'


function AboutUs() {
  const currentBreakPoint = useTheme();
  const lessThanMid = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
  return (
    <Container maxWidth="xl">
    <Grid container>
      <Grid
        item
        sx={{width: "100%", display:'flex', flexDirection:'column', justifyContent:'center',px:3,gap:'13px' }}
        xs={12}
        sm={12}
        md={6}
        lg={6}
      >
        <Typography variant="cardHeader" color="text.primary">
        درباره ویولا 
        </Typography>
        <Typography variant="p" color="text.primary">
        ما در ویولا یک شبکه پرداخت بین‌المللی راه‌اندازی کرده‌ایم تا در شرایطی که تحریم‌های جهانی علیه ایران همچنان ادامه دارد،
راه چاره‌ای باشیم. 
این شبکه محدودیت‌های تراکنش‌های مالی خرد را برای کاربران ایرانی برطرف می‌کند. در مجموعه ویولا سعی داریم با وجود
مشکلاتی چون سرعت پایین اینترنت، محدودیت‌های دسترسی به وب‌سایت‌های بین‌المللی و مشکلات عضویت در آن‌ها و…، در
کوتاه‌ترین زمان تراکنش‌ها انجام شود.
تعهدات اصلی ویولا، امانت‌داری، منصفانه بودن کارمزد تراکنش‌ها، ارائه خدمات آنی و پشتیبانی شبانه‌روزی است.
در کنار این‌ها هنگام طراحی وب‌سایتمان، همه‌چیز از دید کاربران بررسی شده و تمام تلاش خود را به‌منظور ارائه یک پلتفرم
ساده و کاربردی برای شما همراهان کرده‌ایم.
ما بستری نوپا هستیم که ضمن احترام به رقبای خود، سعی داریم به‌عنوان یک عضو قدرتمند در خانواده اقتصاد دیجیتال کشور،
رشد کنیم. قطعا ارزشمندترین سرمایه ما در این مسیر، اعتماد و همراهی شما خواهد بود.
        </Typography>
      </Grid>


      <Grid
        item
        sx={{ width: "100%", display: "flex", justifyContent: "center" }}
        xs={12}
        sm={12}
        md={6}
        lg={6}
      >
      <Box sx={{position:'relative', width:'100%'}} >
        <Image width='100%' height='100%' layout="responsive" src="/assets/aboutus/illustration.svg" alt="" />
      </Box>
      </Grid>


      <Grid item sx={{width: "100%",display:'flex',flexDirection:'column',px:3 }} xs={12} sm={12} md={12} lg={12}>
      
      <VideoSection />
      
      </Grid>
      <Grid item sx={{ width: "100%",gap:'13px',display:'flex',flexDirection:'column',px:3 }} xs={12} sm={12} md={6} lg={12}>
          <Typography variant="cardHeader" color="text.primary"  >ارزش‌های سازمانی ویولا</Typography>
          <Typography variant="cardSubHeader" color="text.primary"  >اعتماد</Typography>
          <Typography variant="p" color="text.primary" >
          ما به دنبال ایجاد فضای مطمئنی از طریق تعامل بیشتر و فراهم آوردن موقعیت‌های برد برد، میان ویولا و کاربران هستیم.
          </Typography>
  
          <Typography variant="cardSubHeader" color="text.primary"  >شفافیت</Typography>
          <Typography variant="p" color="text.primary" >
          ما به دنبال ایجاد فضای مطمئنی از طریق تعامل بیشتر و فراهم آوردن موقعیت‌های برد برد، میان ویولا و کاربران هستیم.
          </Typography>

  
          <Typography variant="cardSubHeader" color="text.primary"  >شفافیت</Typography>
          <Typography variant="p" color="text.primary" >
          یکی از رسالت‌های اصلی پرداخت‌های ارزی، ایجاد فضای شفاف در صنعت مالی است. ما برای ارتقای خدمات ارائه شده به
کاربران و شرکای خود، شفاف عمل می‌کنیم.
          </Typography>
  
          <Typography variant="cardSubHeader" color="text.primary"  >کاربر‌محور</Typography>
          <Typography variant="p" color="text.primary" >
          تمرکز ما از طراحی و برنامه‌ریزی تا ارائه محصولات، روی نیاز کاربران و ارائه خدمات باکیفیت در ویولا بوده و برای رسیدن به
این ارزش، تحلیل بازخوردها اولویت اصلی ماست.
          </Typography>

          <Typography variant="cardSubHeader" color="text.primary"  >نوآوری و خلاقیت</Typography>
          <Typography variant="p" color="text.primary" >
          نوآوری و خلاقیت امری مهم برای ویولاست. ما همواره از ایده‌های خلاقانه استقبال خواهیم کرد و به یکدیگر کمک می‌کنیم تا بهتر
و کاربردی‌تر فکر کنیم.
          </Typography>


          <Typography variant="cardSubHeader" color="text.primary"  >مسئولیت‌پذیری و اخلاق‌محوری</Typography>
          <Typography variant="p" color="text.primary" >
          کارکنان ویولا با یکدیگر و در‌برابر کاربران و شرکای تجاری، مسئولیت‌پذیر و اخلاق‌مدار هستند. این اصل یکی از ارزش‌های
اساسی ماست.
          </Typography>


          <Typography variant="cardSubHeader" color="text.primary"  >تفکر کار‌گروهی و چالش‌محور</Typography>
          <Typography variant="p" color="text.primary" >
          ما نتیجه‌محور هستیم؛ برای رسیدن به اهداف، در قالب یک تیم وفادار همکاری و تعامل می‌کنیم. وضعیت فعلی را همواره به چالش
کشیده و هر روز رشد می‌کنیم و بهتر می‌شویم.
          </Typography>
      




      </Grid>

      <Grid  container sx={{display:"flex",justifyContent:"center"}} my={3}>

          <BasicCard title="مجوز شبکه الکترونیکی پرداخت شاپرک">
            <Image width='100%' height='100%' fill='responsive'  src='/assets/permissions/enamad.svg' />
          </BasicCard>


          <BasicCard title="عضو نظام صنفی رایانه ای کشور">
            <Image width='100%' height='100%'  fill='responsive' src='/assets/permissions/cctus.svg' />
          </BasicCard>

          <BasicCard title="مجوز وزارت علوم،تحقیققات و فناوری">
          <Image width='100%' height='100%' fill='responsive'  src='/assets/permissions/randt.svg' />
          </BasicCard>

          <BasicCard title="مجوز شبکه الکترونیکی پرداخت شاپرک">
          <Image width='100%' height='100%' fill='responsive'  src='/assets/permissions/shaparak.svg' />
          </BasicCard>
          

      </Grid>

    </Grid>
  </Container>
  )
}

export default AboutUs