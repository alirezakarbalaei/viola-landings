import React from 'react'
import { useFormik } from 'formik'
import { Grid ,Box, TextField, Button, Typography} from '@mui/material'

const CommentForm = () => {
    const formik = useFormik({
        initialValues: {
            username:'',
            email:'',
            description:''
        }
    })
    console.log('this is commens form formik: ', formik)

  return (
    <form action="">
        <Box>
        <Typography variant="h1" my={3} >
        نظرت رو با دیگران به اشتراک بزار
        </Typography>
        <Grid container spacing={2}>
        <Grid item xs={12} sm={12} md={6} lg={6} >
            <TextField 
                  sx={{width:'100%'}}
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  id="username"
                  label='نام کاربری'
                   />
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6} >
        <TextField 
                sx={{width:'100%'}}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  id="email"
                  label='ایمیل'

                   />
        </Grid>
        <Grid item xs={12} sm={12} md={12} lg={12} >
        <TextField
                value={formik.values.description}
                onChange={formik.handleChange}
                    label="پیام خود را وارد کنید"
                    multiline
                    maxRows={4}
                    id="description"
                  name="description"
                  sx={{
                    width:'100%',
                      my:1,
                    ".MuiOutlinedInput-root" : {
                      height:'200px',
                    }
                  }}
                />
        <Button variant="contained" sx={{
                    background: '#ffc23d',
                  display:'flex',
                  justifyContent:'space-around',
                  alignItems:'center',
                  boxShadow: '3px 3px 30px rgba(0, 0, 0, 0.15)',
                  color:'#555555',
                  ':hover' : {
          background:'green',
          color:'#fff'
        }
                  }} >
            ثبت و ارسال
                 <img style={{margin:'0 3px'}} src="/assets/header/leftArrow.svg" alt="" />
        </Button>
        </Grid>
    </Grid>
        </Box>
    </form>
  )
}

export default CommentForm