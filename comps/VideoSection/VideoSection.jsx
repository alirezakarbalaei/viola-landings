import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import BasicCard from "../violaObjects/BasicCard";
import { useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material";
import Plyr from "plyr-react"
import "plyr-react/plyr.css"

const plyrProps = {
  source: {
    type: "video",
    sources: [
      {
        src:
          "/assets/dummyMedia/1.mp4",
          thumbnail:'http://i3.ytimg.com/vi/5qap5aO4i9A/maxresdefault.jpg'
      }
    ]
  }, // https://github.com/sampotts/plyr#the-source-setter
  options: {
    seekTime: 5,
    ratio: "16:9",
    fullscreen: {
      enabled: true,
      fallback: true,
      iosNative: true,
      container: false,
      settings:false
    }
  }, // https://github.com/sampotts/plyr#options
  // Direct props for inner video tag (mdn.io/video)
}



function VideoSection() {
  const currentBreakPoint = useTheme();
  const lessThanMid = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
  return (
    <Grid container my={10} >
      <Grid item sx={{width: "100%",gap:'10px',display:'flex',flexDirection:'column',borderRadius:'15px',position:'relative', overflow:'hidden',justifyContent:'center' }} xs={12} sm={12} md={6} lg={6}>
      <Plyr previewThumbnails={'http://i3.ytimg.com/vi/5qap5aO4i9A/maxresdefault.jpg'} {...plyrProps} />
      </Grid>
      <Grid item sx={{ width: "100%",gap:'10px',display:'flex',flexDirection:'column',px:3 }} xs={12} sm={12} md={6} lg={6}>
          <Typography variant="h1" sx={{my:3}} >
            ویولا، سریع‌ترین راه‌کار پرداخت ارزی
          </Typography>
          <Typography variant="cardDetail" >
            اعتماد شما سرمایه ی ماست. شما می توانید در این ویدئو با تیم ویولا و نحوه ارائه خدمات ویولا بیشتر آشنا شوید. همه تلاش تیم ویولا ارائه خدماتی منصفانه در کمترین زمان کاری است. ما در این ویدئو قصد داریم شما را با مجموعه ویولا و نحوه ارائه خدمات ویولا بیشتر آشنا کنیم تا برای شما آرامش خاطر را مهیا کنیم و با شما هم مسیر باشیم.
          </Typography>
          <Typography variant="cardDetail" >
            اعتماد شما سرمایه ی ماست. شما می توانید در این ویدئو با تیم ویولا و نحوه ارائه خدمات ویولا بیشتر آشنا شوید. همه تلاش تیم ویولا ارائه خدماتی منصفانه در کمترین زمان کاری است. ما در این ویدئو قصد داریم شما را با مجموعه ویولا و نحوه ارائه خدمات ویولا بیشتر آشنا کنیم تا برای شما آرامش خاطر را مهیا کنیم و با شما هم مسیر باشیم.
          </Typography>
          <Typography variant="cardDetail">
          ما قصد داریم در خاطر شما بمانیم.
          </Typography>
      </Grid>
    </Grid>
  )
}

export default VideoSection