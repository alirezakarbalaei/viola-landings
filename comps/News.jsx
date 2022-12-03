import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./muiObjects/BasicCard";
import NewsCard from "./muiObjects/NewsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

function News() {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let upThanLg = useMediaQuery(currentBreakPoint.breakpoints.up("lg"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));
  console.log('md in news:', lessThanMd)
  console.log('sm in news:', lessThanSm)

  const newsPosts = [
    {
      postThumbnail: "/assets/dummyPics/1.jpg",
      tags: ["رمز ارز", "بیت کوین"],
      postTitle: "نوسانات بیت کوین در سال جدید",
      publisherName: "علی رضایی",
      publisherPic: "/assets/dummyPics/11.jpg",
      publishedDate: "1401/08/21",
      views: "2134",
    },
    {
      postThumbnail: "/assets/dummyPics/2.jpg",
      tags: ["جام جهانی", "آموزش"],
      postTitle: "تیتر مقاله دوم بازی جام جهانی",
      publisherName: "هُرمز شاهی",
      publisherPic: "/assets/dummyPics/22.jpg",
      publishedDate: "1401/03/12",
      views: "4352",
    },
    {
      postThumbnail: "/assets/dummyPics/3.jpg",
      tags: ["خرید توکن", "پابجی"],
      postTitle: "خرید جدید ترین اسکین و توکن بازی پابجی",
      publisherName: "هومن علی‌زمانی",
      publisherPic: "/assets/dummyPics/33.jpg",
      publishedDate: "1400/3/29",
      views: "1255",
    },
    {
      postThumbnail: "/assets/dummyPics/4.jpg",
      tags: ["پایداری", "امنیت"],
      postTitle: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ",
      publisherName: "فرهاد خدادادی",
      publisherPic: "/assets/dummyPics/44.jpg",
      publishedDate: "1401/9/05",
      views: "4356",
    },
    {
      postThumbnail: "/assets/dummyPics/5.jpg",
      tags: ["مارکتینگ", "ارز دیجیتال"],
      postTitle: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ",
      publisherName: "فریبرز خمسه",
      publisherPic: "/assets/dummyPics/55.jpg",
      publishedDate: "1401/5/30",
      views: "5234",
    },
  ];
  return (
    <Box sx={{ mb: 5, width: "100%" }}>
      <Typography
        variant="h1"
        sx={{ mb: 3 }}
        color="text.primary"
      >
         اخبار دنیای پرداخت ارزی 
      </Typography>
      <Swiper
        style={{width:'100%',background:'#fff'}}
        spaceBetween={lessThanMd ? lessThanSm? 130 : 100 : upThanLg ? 300 : 20}
        slidesPerView={lessThanMd ? lessThanSm ? 2 : 3 : upThanLg ? 4 : 3}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
        navigation={lessThanMd ? true : false}
      >
        {newsPosts.map((newsPost, index) => (
          <SwiperSlide key={index}>
            <NewsCard 
            title={newsPost.postTitle}
            tags={newsPost.tags}
            publisherName={newsPost.publisherName}
            publisherPic={newsPost.publisherPic}
            publishedDate={newsPost.publishedDate}
            views={newsPost.views}
            >
              
              <img
                width="100%"
                height='100%'
                style={{objectFit:'cover',backgroundPosition:'center center',backgroundRepeat:'none'}}
                src={newsPost.postThumbnail}
                alt=""
              />
            </NewsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default News;
