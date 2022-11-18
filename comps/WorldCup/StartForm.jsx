import React, {useRef} from "react";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import * as yup from "yup";
import { Form, Formik } from 'formik'
import ReCaptcha from 'react-google-recaptcha'
import TextField from '@mui/material/TextField'
import Button from "@mui/material/Button"


const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
const persianCheckRegExp =/^[ آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیئ\s]+$/ ;

let validationSchema = yup.object().shape({
    name: yup
    .string('enter your name').matches(persianCheckRegExp,'please type a valid persian name')
    .required('name is required'),
    phone: yup
    .string().matches(phoneRegExp, 'phone number is not valied')
    .required('Phone is required'),
})

function StartForm() {
  const captchaRef = useRef(null)

  return (
    <Box sx={{ display: "flex", justifyContent: "center"}}>
      <Box
        sx={{
          width: "90%",
          height: "auto",
          padding:'50px 0',
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "3px 3px 30px 3px rgba(0, 0, 0, 0.1)",
          display:'flex',
          flexDirection:'column',
          justifyContent:'center'
        }}
      >
        <Typography sx={{textAlign:'center'}} variant="h6" color="text.primary" mx={2} my={2}>
          به ازای هر پیش‌بینی صحیح امتیاز کسب کنید
        </Typography>

        <Formik
            validateOnChange={true}
            initialValues={{
                name:"علی حسینی",
                phone: '09197289072',
            }}
            validationSchema={validationSchema}
        >
            <Form noValidate autoComplete="off" style={{display:'flex',justifyContent:'center'}}>
                    <Box sx={{
                        width:'90%',
                        background:'red',
                  display:'flex',
                  flexDirection:{xs:'column',md:'row'},
                  justifyContent:'space-around',
                  alignItems:'center',
                  gap:"10px"
                }} >
                <TextField
                  id="outlined-password-input"
                  label="نام و نام خانوادگی"
                  type="text"
                  autoComplete="current-password"
                  name="firstname"
                  
                  
                  sx={{
                    width:{md:'30%', xs:'100%'},
                    my:1,
                    "& .MuiOutlinedInput-root" : {
                        borderRadius:"100px",
                        background:'#f9f9f9'
                    }
                  }}
                />
                <TextField
                  id="outlined-password-input"
                  label="ایمیل"
                  type="email"
                
                  name="email"
                  sx={{
                    width:{md:'30%',xs:'100%'},
                    my:1,
                    "& .MuiOutlinedInput-root" : {
                        borderRadius:"100px",
                        background:'#f9f9f9'
                    }
                    
                  }}
                />

                 <Button
                  sx={{
                    my: 1,
                    width:'30%',
                    height:'52px',
                    color: "#fff",
                    background: "#8F00FF",
                    boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.05)',
                    borderRadius: '100px',
                    ":hover": {
                      background: "purple",
                      color: "#fff",
                    },
                  }}
                  variant="contained"
                >
                 ثبت نام
                </Button>
                </Box>
                </Form>
           </Formik>

      </Box>
    </Box>
  );
}

export default StartForm;
