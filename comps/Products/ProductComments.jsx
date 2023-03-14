import React, {useState} from 'react'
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
   adminReplay:true,
   replayer:'مدیر',
   replayDate:'1401.10.26',
   avatarSrc:'http://sample.localhost/assets/avatar/sample.svg',
   replayBody:'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ'
    },
    {
      commentId:'2',
      userName:'کاربر شماره دو',
      date:'1401.06.10',
      body:'با سلام، چطور میتونم پرداخت اشتراکی برای محص.لات داشته باشم؟این یک متن تست لورم ایپسوم می باشد.',
      adminReplay:false,
      replayDate:'',
      avatarSrc:'',
      replayBody:''
       },
]



const ProductComments = () => {

  



  return (
    <Grid container mb={5} >
      {dummyComments.map((comment, i ) => (
      <Grid item xs={12} sm={12} md={12} lg={12} mt={5}  key={i} sx={{    boxShadow: "3px 3px 10px rgba(0, 0, 0, 0.1)",p:2,borderRadius:'10px'}} >
        <Box sx={{display:'flex',flexDirection:'row',alignItems:'center',gap:'20px',width:'100%'}}>
        <Avatar sx={{width:56, height:56}} {...stringAvatar('علی قدیمی')} />
            <Typography variant='h1'>{comment.userName}</Typography>
            <Typography variant='subtitle' mx={8} >{comment.date}</Typography>
        </Box>
        <Typography>
          {comment.body}
        </Typography>
        { comment.adminReplay && <SubComment sx={{background:'red'}} subKey={comment.id} userName={comment.replayer} date={comment.replayDate} body={comment.replayBody} />}
      </Grid>
      ))}
    </Grid>
  )
}

export default ProductComments



export const SubComment = ({subKey, userName, date, body}) => {
  return (
    <Grid item xs={12} sm={12} md={12} lg={12} key={subKey} sx={{width:'80%',ml:7, mt:2, background:'#eee',borderRadius:'10px',p:2, boxShadow: "3px 3px 10px rgba(0, 0, 0, 0.1)",}} >
         <Box sx={{display:'flex',flexDirection:'row',alignItems:'center',gap:'20px',width:'100%'}}>
        <Avatar sx={{width:56, height:56}} {...stringAvatar('علی قدیمی')} />
            <Typography variant='h1'>{userName}</Typography>
            <Typography variant='subtitle' mx={8} >{date}</Typography>
        </Box>
        <Typography>
          {body}
        </Typography>
    </Grid>
  )
}