import React from 'react'
import {Grid, Box, Typography, Avatar} from '@mui/material';






function stringToColor(string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = '#';

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name) {
  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children: `${name.split(' ')[0][0]}`,
  };
}

const dummyComments = [
  {
   commentId:'1',
   userName:'کاربر شماره یک',
   date:'1401.10.08',
   body:'با سلام، چطور میتونم پرداخت اشتراکی برای محص.لات داشته باشم؟این یک متن تست لورم ایپسوم می باشد.',
   adminReplay:'true',
   replayDate:'1401.10.26',
   avatarSrc:'https://violapay.com/assets/avatar/sample.svg',
   replayBody:'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ'
    },
    {
      commentId:'2',
      userName:'کاربر شماره دو',
      date:'1401.06.10',
      body:'با سلام، چطور میتونم پرداخت اشتراکی برای محص.لات داشته باشم؟این یک متن تست لورم ایپسوم می باشد.',
      adminReplay:'false',
      replayDate:'',
      avatarSrc:'',
      replayBody:''
       },
]

const ProductComments = () => {
  return (
    <Grid container >
      {dummyComments.map((comment ) => (
      <Grid item xs={12} sm={12} md={12} lg={12} key={comment.id} >
        <Box sx={{display:'flex',flexDirection:'row',alignItems:'center',gap:'20px',width:'100%'}}>
        <Avatar sx={{width:56, height:56}} {...stringAvatar('علی قدیمی')} />
            <Typography variant='h1'>{comment.userName}</Typography>
            <Typography variant='subtitle' >{comment.date}</Typography>
        </Box>
        <Typography>
          {comment.body}
        </Typography>
      </Grid>
      ))}
    </Grid>
  )
}

export default ProductComments