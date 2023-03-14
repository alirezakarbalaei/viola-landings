import React, { useState, useEffect, useContext } from "react";
import { Box, Button, useTheme, useMediaQuery, TextField } from "@mui/material";
import ViolaCardFront from "./ViolaCardFront";
import ViolaCardBack from "./ViolaCardBack";
import ViolaCardContext from "../../../context/ViolaCardContext";
import Swal from 'sweetalert2'
import axios from "axios";
import { useLocalStorage } from "../../../hooks/useLocalStorage";
import LoadingButton from '@mui/lab/LoadingButton';



const CardRotater = () => {
  const [vcardUsername, setVcardUsername] = useState("");
  const [vcardPassword, setVcardPassword] = useState("");
  const [ vcardId, setVcardId ] = useLocalStorage('__qwsd23aASfd',null)
  const [loading, setLoading] = useState(false)
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

  const { vcardData, setVcardData } = useContext(ViolaCardContext);

  const submitViolaCard =  () => {
    setLoading(true)
    axios.post('http://sample.localhost/api/auth/vcard',vcardData).then(res=>{
      console.log('vcard response: ', res.data)
      setLoading(false)
      if(res.data.code === 0){
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: `<p>${res.data.message}</p>`,
          showConfirmButton: true,
          confirmButtonText:'ادامه'
        }); 
        // when vcard response returned an id with this method we are filling local storage with retrived id to use in auth pages for send with phone verification settings
        setVcardId(res.data.data.item.userId)
      }else{
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: `<p>${res.data.message}</p>`,
          showConfirmButton: true,
          confirmButtonText:'ادامه'
        }); 
      }
    })
  }


  useEffect(() => {
    console.log("this is viola card context: ", vcardData);
    setVcardData({
      ...vcardData,
      v_username: vcardUsername,
      v_password: vcardPassword,
    });
  }, [vcardUsername, vcardPassword]);

  return (
    <>
      {lessThanMd ? (
        <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'10px'}} >
          <TextField
            onChange={(e) => setVcardUsername(e.target.value)}
            label="username"
          />
          <TextField
            onChange={(e) => setVcardPassword(e.target.value)}
            label="password"
          />
        </Box>
      ) : (
        <Box
          sx={{
            position: "relative",
            width: "450px",
            height: "250px",
            transformStyle: "preserve-3d",
            transition: ".5s",
            cursor: "pointer",
            ":hover": {
              transform: "rotateY(180deg)",
            },
          }}
        >
          <ViolaCardFront />
          <ViolaCardBack
            vcardUsername={vcardUsername}
            vcardPassword={vcardPassword}
            setVcardUsername={setVcardUsername}
            setVcardPassword={setVcardPassword}
          />

        </Box>
      )}
       <LoadingButton loading={loading} onClick={submitViolaCard} variant='contained' color="success" sx={{color:'#fff'}} >ثبت</LoadingButton>
    </>
  );
};

export default CardRotater;
