import {useState} from 'react';
import {
  Grid,
  Box,
  Button,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import SpotifySvg from "../../../public/assets/Products/spotify.svg";
import {ExpandMore, ExpandLess} from '@mui/icons-material';


export default function ProductDetail({ title, descripton }) {
  const [open, setOpen] = useState(false)

  const handleExpands = () => {
    setOpen(!open)
    // console.log(open)
  }
  return (
    <Box
    sx={{
      p: 3,
        borderRadius: "8px",
        background: "#FFFFFF",
        boxShadow: "3px 3px 10px rgba(0, 0, 0, 0.1)",
      
    }}
    mb='100px'
    >
    <Accordion sx={{
   
      boxShadow:'none',
      width:'100%',
      '& .MuiAccordion-root' : {
        cursor:'none'
      },
      '& .MuiAccordionSummary-content': {
        cursor: 'default',
      }
    }} >
      <AccordionSummary
         aria-controls="panel1a-content"
         id="panel1a-header"
    >
        <Grid container>
          <Grid
            item
            xs={12}
            sm={12}
            md={3}
            lg={3}
            sx={{display:'flex',justifyContent:'center'}}
            mb={{xs:5}}
          >
            <SpotifySvg />
          </Grid>
          <Grid
            item
            xs={12}
            sm={12}
            md={9}
            lg={9}
            sx={{ display:'flex',flexDirection:'column',justifyContent: "center", gap:'15px' }}
          >
            <Typography variant="h1">
              اسپاتیفای فراتر از یک پخش کننده موسیقی
            </Typography>
            <Typography variant="p">
              قبل از هر چیزی باید اعتراف کنم از روزی که با اسپاتیفای آشنا شدم
              بهترین موسیقی هایی که مشناسم رو یاد گرفتم. این یک متن تست لورم
              ایپسون جهت تست مقاله داخلی صفحات می‌باشد و این متن فاقد هرگونه
              ارزش است. قبل از هر چیزی باید اعتراف ز روز که مشناسم رو یاد گرفتم.
              این یک متن تست لورم ایپسون جهت تست مقاله داخلی صفحات می‌باشد و این
              متن فاقد هرگونه ارزش است.
            </Typography>

            <Box sx={{display:'flex', justifyContent:'flex-end'}} >
              
            <Button onClick={handleExpands} variant='container' sx={{ background:'#FFC23D', ":hover" : {
              background:'gray',color:'#FFF'
            },
            cursor:'pointer'
            }} >
            ادامه مطلب
            {open ? <ExpandLess/> : <ExpandMore/>}

            </Button>
            </Box> 
          </Grid>
         
        </Grid>
        
      </AccordionSummary>
      <AccordionDetails>
        <Typography variant='cardDetail' >
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
        </Typography>
      </AccordionDetails>
    </Accordion>
    </Box>
  );
}
