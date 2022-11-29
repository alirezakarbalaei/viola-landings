import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BasicCard from "./muiObjects/BasicCard";
import PopularProductsCard from "./muiObjects/PopularProductsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

function News() {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

  const popularProducts = [
    {
      postThumbnail: "/assets/dummyPics/1.jpg",
      tags: ["رمز ارز", "بیت کوین"],
      postExcerpt: "نوسانات بیت کوین در سال جدید",
      publisherName: "علی رضایی",
      publisherPic: "/assets/dummyPics/11.jpg",
      publishedDate: "1401/08/21",
      views: "2134",
    },
    {
      postThumbnail: "/assets/dummyPics/2.jpg",
      tags: ["جام جهانی", "آموزش"],
      postExcerpt: "تیتر مقاله دوم بازی جام جهانی",
      publisherName: "هُرمز شاهی",
      publisherPic: "/assets/dummyPics/22.jpg",
      publishedDate: "1401/03/12",
      views: "4352",
    },
    {
      postThumbnail: "/assets/dummyPics/3.jpg",
      tags: ["خرید توکن", "پابجی"],
      postExcerpt: "خرید جدید ترین اسکین و توکن بازی پابجی",
      publisherName: "هومن علی‌زمانی",
      publisherPic: "/assets/dummyPics/33.jpg",
      publishedDate: "1400/3/29",
      views: "1255",
    },
    {
      postThumbnail: "/assets/dummyPics/4.jpg",
      tags: ["پایداری", "امنیت"],
      postExcerpt: "",
      publisherName: "فرهاد خدادادی",
      publisherPic: "/assets/dummyPics/44.jpg",
      publishedDate: "1401/9/05",
      views: "4356",
    },
    {
      postThumbnail: "/assets/dummyPics/5.jpg",
      tags: ["مارکتینگ", "ارز دیجیتال"],
      postExcerpt: "",
      publisherName: "فریبرز خمسه",
      publisherPic: "/assets/dummyPics/55.jpg",
      publishedDate: "1401/5/30",
      views: "5234",
    },
  ];
  return (
    <Box sx={{ mt: 18, mb: 5, width: "100%" }}>
      <Typography
        variant="h5"
        sx={{ mb: 3, fontWeight: "500" }}
        color="text.primary"
      >
        محصولات پر مخاطب
      </Typography>
      <Swiper
        // sx={{ my: 5, width: "100%" }}
        spaceBetween={400}
        slidesPerView={lessThanMd ? 1 : 4}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
        navigation={lessThanMd ? true : false}
      >
        {popularProducts.map((popularProducts, index) => (
          <SwiperSlide key={index}>
            <PopularProductsCard title={popularProducts.title}>
              <img
                width={lessThanSm ? "55px" : "114px"}
                src={popularProducts.imgSrc}
                alt=""
              />
            </PopularProductsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default News;
