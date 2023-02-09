
import React, {useContext,useState,useEffect} from 'react';
import {Grid, Typography, TextField, FormControlLabel, Checkbox, CircularProgress} from '@mui/material'
import axios from 'axios';

export default function AddressForm() {
const [userInfo, setUserInfo] = useState({}) 
const [loading, setLoading] = useState(false)
 

  useEffect(() => {
    setLoading(true)
    axios.get('http://sample.localhost/api/panel/profile').then(res => {
      setLoading(false)
      setUserInfo(res.data)
      console.log('this is userinformations in userpanel: ', userInfo)
    }).catch( err => console.log('this is error in retriving user panel info: ', err))
  },[])
  return (
    <React.Fragment>
      <Grid container spacing={3}>
      <Grid item xs={12} >
      <Typography variant="h6" gutterBottom>
        اطلاعات حساب کاربری
      </Typography>
      </Grid>
        <Grid item xs={12} sm={6}>
        
          <TextField
            required
            id="firstName"
            name="firstName"
            label="نام و نام خانوادگی"
            fullWidth
            autoComplete="given-name"
            variant="standard"
            value={userInfo.userName !== null ? userInfo.userName : 'نام و نام خانوادگی'}
          />
        
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            id="email"
            name="email"
            label="ایمیل"
            fullWidth
            autoComplete="family-name"
            variant="standard"
            value={userInfo.email !== null ? userInfo.email : 'ایمیل'}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            id="nationalCode"
            name="nationalcode"
            label="کدملی"
            fullWidth
            autoComplete="family-name"
            variant="standard"
            value={userInfo.nationalcode !== null ? userInfo.nationalcode : 'کدملی'}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            id="address"
            name="address"
            label="آدرس"
            fullWidth
            autoComplete="family-name"
            variant="standard"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            id="bankNumber1"
            name="bankNumber1"
            label="شماره کارت بانکی 1"
            fullWidth
            autoComplete="shipping address-line1"
            variant="standard"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            id="bankNumber2"
            name="bankNumber2"
            label="شماره کارت بانکی 2"
            fullWidth
            autoComplete="shipping address-line2"
            variant="standard"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            id="city"
            name="city"
            label="City"
            fullWidth
            autoComplete="shipping address-level2"
            variant="standard"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            id="state"
            name="state"
            label="State/Province/Region"
            fullWidth
            variant="standard"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            id="zip"
            name="zip"
            label="Zip / Postal code"
            fullWidth
            autoComplete="shipping postal-code"
            variant="standard"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            id="country"
            name="country"
            label="Country"
            fullWidth
            autoComplete="shipping country"
            variant="standard"
          />
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={<Checkbox color="secondary" name="saveAddress" value="yes" />}
            label="Use this address for payment details"
          />
        </Grid>
      </Grid>
    </React.Fragment>
  );
}