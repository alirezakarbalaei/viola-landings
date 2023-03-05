import React , {useState, useEffect, useContext } from 'react'
import PropTypes from 'prop-types';
import {Backdrop, Box, Modal, Button, Typography, useTheme, useMediaQuery} from '@mui/material';
// web.cjs is required for IE11 support
import { useSpring, animated } from 'react-spring';
import AuthLoginRegister from './AuthLoginRegister';
import UploadDocuments from './UploadDocuments';
import useAuth from '../../hooks/useAuth'
import AuthContext from '../../context/AuthContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';


const Fade = React.forwardRef(function Fade(props, ref) {
  const { in: open, children, onEnter, onExited, ...other } = props;
  const style = useSpring({
    from: { opacity: 0 },
    to: { opacity: open ? 1 : 0 },
    onStart: () => {
      if (open && onEnter) {
        onEnter();
      }
    },
    onRest: () => {
      if (!open && onExited) {
        onExited();
      }
    },
  });

  return (
    <animated.div ref={ref} style={style} {...other}>
      {children}
    </animated.div>
  );
});

Fade.propTypes = {
  children: PropTypes.element,
  in: PropTypes.bool.isRequired,
  onEnter: PropTypes.func,
  onExited: PropTypes.func,
};

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function AuthModal({handleAuthModal, collectedValue,handleCloseAuthModa, open, setOpen, flag, countryCode, selectedAmount,setAddToCartLoader,productObject, accFormik, productName, userInfo}) {
  const { userAuth, setUserAuth } = useContext(AuthContext)
  const currentBreakPoint = useTheme();
    const lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down('md'));
  const {authenticated, authLvl,authRefetch} = useAuth()
  const [ vcardId, setVcardId ] = useLocalStorage('__qwsd23aASfd',null)


 useEffect(() => {
  console.log('test vcard local storage status: ',vcardId)
  authRefetch()
  console.log('userAuth from authmodal: ',userAuth)
 },[])

  return (
    <div >
      <Modal
        aria-labelledby="spring-modal-title"
        aria-describedby="spring-modal-description"
        open={open}
        onClose={handleCloseAuthModa}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
        // remember that sweetalert modals zindex setted to 10000 in style directory global.css
        //set modals below 10000
        sx={{zIndex:999}}
      >
        <Fade in={open} sx={{filter: open ? "blur(3px)" : "none"}} >
          <Box sx={style} style={{
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
        border:'none',
        borderRadius:'15px',
        boxShadow:'rgb(0 0 0 / 3%) 1px 1px 3px',
            opacity:'1',
            width: lessThanMd ? '95%' : '60%',
            
            display:'flex',justifyContent:'center'
          }}>
          {!userAuth.authenticated && <AuthLoginRegister flag={flag} collectedValue={collectedValue} accFormik={accFormik}  setAddToCartLoader={setAddToCartLoader} productName={productName} countryCode={countryCode} selectedAmount={selectedAmount} open={open} setOpen={setOpen} authenticated={authenticated} userInfo={userInfo} /> }
          { userAuth.authenticated && userAuth.authLvl === 'level0' && userAuth.nationalCodeVerify === 0 && <UploadDocuments collectedValue={collectedValue} accFormik={accFormik} productObject={productObject} flag={flag} open={open} setOpen={setOpen} />}
          {/* <UploadDocuments flag={flag} open={open} setOpen={setOpen} /> */}
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}