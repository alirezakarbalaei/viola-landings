import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from "@mui/material/Typography";
import PrimaryCard from './muiObjects/PrimaryCard';
import Image from 'next/image';


export default function WhyViola() {
  return (
    <Box sx={{ flexGrow: 1, my: 10 }}>
    <Typography variant="h5" sx={{ textAlign: "center", mb: 3 }} color="text.primary" >چرا ویولا رو انتخاب کنم؟</Typography>
    <Grid spacing={2} container>
      <Grid item xs={6} md={3}>
        <PrimaryCard title="امکان مراجعه حضوری" excerpt="پاسخگویی آنلاین و حضوری
 ۲۴ ساعته در ۷ روز هفته
">
          <img width={170} height={240} layout='fixed' src='/assets/icons/whyviola/deal.svg' />
        </PrimaryCard>
      </Grid>

      <Grid item xs={6} md={3}>
        <PrimaryCard title="انجام سریع سفارشات" excerpt="انجام سفارش زیر ۳۰ دقیقه
">
          <img width={170} height={240} layout='fixed' src='/assets/icons/whyviola/deadline.svg' />
        </PrimaryCard>
      </Grid>

      <Grid item xs={6} md={3}>
        <PrimaryCard title="امنیت بالا" excerpt="با بیش از ۱۵ سال تجربه
 در زمینه پرداخت‌های ارزی
">
        <img width={170} height={240} layout='fixed' src='/assets/icons/whyviola/safe.svg' />
        </PrimaryCard>
      </Grid>

      <Grid item xs={6} md={3}>
        <PrimaryCard title="کارمزد منصفانه" excerpt="کارمزد ثابت بدون توجه 
به حجم سفارش
">
          <img width={170} height={240} layout='fixed' src='/assets/icons/whyviola/wallet.svg' />
        </PrimaryCard>
      </Grid>

    </Grid>
  </Box>
  );
}
