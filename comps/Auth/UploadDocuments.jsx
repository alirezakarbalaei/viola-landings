import React, { useState, useContext, useEffect } from "react";
import {
  Box,
  Grid,
  Button,
  IconButton,
  Typography,
  Stepper,
  Step,
  StepLabel,
  TextField,
  useTheme,
  useMediaQuery,
  Stack,
} from "@mui/material";
import PropTypes from "prop-types";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import axios from "axios";
import useAuth from "../../hooks/useAuth";
import GiftCardsOrder from "../../context/GiftCardsOrder";
import CircularProgress from "@mui/material/CircularProgress";
import ContactMailOutlinedIcon from "@mui/icons-material/ContactMailOutlined";
import InsertEmoticonOutlinedIcon from "@mui/icons-material/InsertEmoticonOutlined";
import CheckIcon from "@mui/icons-material/Check";
import AddIcon from "@mui/icons-material/Add";
import AuthContext from "../../context/AuthContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";

const NationalCode = ({ activeStep, nextStep }) => {
  // i get nextStep and activeStep from parent to implement my logic in this component that im using in parent
  // loading can be revise and implement with custom fetch hooks in future
  const [loading, setLoading] = useState(false);
  const [getNationalCode, setNationalCode] = useState("");
  const [wordLength, setWordLength] = useState();

  const nationalCodeHandler = async (e) => {
    setLoading(true);
    const res = await axios.post(
      "http://sample.localhost/api/panel/get-nationalCode",
      {
        national_code: getNationalCode,
      }
    );
    console.log("national code response: ", res);
    if (res.data.code === 0) {
      Swal.fire({
        position: "center",
        icon: "success",
        title: "کد ملی ثبت شد!",
        timer: "1000",
        showConfirmButton: false,
      });
      setLoading(false);
      nextStep();
    } else {
      Swal.fire({
        position: "center",
        icon: "error",
        title: "مشکلی در ثبت کدملی رخ داد لطفا دوباره سعی کنید.",
        timer: false,
        showConfirmButton: false,
      });
      setLoading(false);
    }
  };

  return loading ? (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
      }}
      my={4}
    >
      <CircularProgress color="secondary" />
    </Box>
  ) : (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
      }}
      my={4}
    >
      <Typography variant="body2">
        کاربر عزیر، احراز هویت رو فقط توی ۳ مرحله تکمیل کن.
      </Typography>
      <Typography variant="subtitle">
        کد ملی خود را بدون فاصله وارد کنید
      </Typography>
      <TextField
        placeholder="مثال: ۰۰۳۱۸۸۵۵۴۴۳۳"
        activeStep={activeStep}
        textAlign="center"
        getNationalCode={getNationalCode}
        onChange={(e) => setNationalCode(e.target.value)}
        sx={{
          background: "#F1F2F2",
          direction: "rtl",
          width: "80%",
          "& .MuiInputBase-input,& .MuiOutlinedInput-input": {
            textAlign: "center",
          },
          "& .MuiInputLabel-outlined": {
            textAlign: "center",
            color: "red",
            left: 0,
            right: 0,
          },
        }}
      />
      <Button
        onClick={nationalCodeHandler}
        variant="contained"
        color="success"
        sx={{ color: "#fff" }}
      >
        ثبت
      </Button>
    </Box>
  );
};

// auth with user picture and national card picture
const PictureAuth = ({ nextStep }) => {
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  const [nationalCardPic, setNationalCardPic] = useState(null);
  const [consentPic, setConsentPic] = useState(null);
  // used with async await for create uplaod loading based successful operation
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  // uploadCheks used for change styles when file uplaoded successfullt
  const [uploadCheck1, setUploadCheck1] = useState(false);
  const [uploadCheck2, setUploadCheck2] = useState(false);
  // this state controll the priority of documents to upload
  const [sendPriority, setSendPriority] = useState(true);

  const handleConsentPic = (e) => {
    setLoading1(true);
    const data = new FormData();
    data.append("avatar", e.target.files[0]);
    setLoading1(true);
    axios
      .post("http://sample.localhost/api/panel/upload-document/avatar", data)
      .then((response) => {
        setLoading1(false);
        setUploadCheck1(true);
        setSendPriority(false);
      });
  };

  const handleNationalCardPic = (e) => {
    setLoading2(true);
    const data = new FormData();
    data.append("nationalCodeImage", e.target.files[0]);
    setLoading2(true);
    axios
      .post(
        "http://sample.localhost/api/panel/upload-document/nationalCode",
        data
      )
      .then((response) => {
        setLoading2(false);
        setUploadCheck2(true);
        nextStep();
      });
  };

  return (
    <Grid
      container
      maxWidth="md"
      my={3}
      spacing={2}
      sx={{ fontSize: lessThanMd ? "12px" : "inherit",maxHeight:'400px',position:'relative',overflowY:'auto' }}
    >
      <Grid
        item
        xs={12}
        sm={12}
        md={4}
        lg={4}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 1,
        }}
      >
        <Box
          sx={{
            width: "100px",
            height: "100px",
            background: "#D9D9D9",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            border: uploadCheck1 ? "1px solid #99d98c" : "inherit",
            color: uploadCheck1 ? "#fff" : "#333",
          }}
        >
          {uploadCheck1 ? (
            <>
              <CheckIcon />
              <Typography variant="body2">عکس تست</Typography>
            </>
          ) : (
            <Typography variant="body2">عکس تست</Typography>
          )}
        </Box>
      </Grid>
      <Grid item xs={12} sm={12} md={8} lg={8}>
        <Typography variant="body2">
          برای این مرحله اول باید متن زیر رو روی کاغذ بنویسی و مشابه تصویر از
          خودت به همراه کارت ملی سلفی بگیری و آپلود کنی.
        </Typography>
      </Grid>
      <Grid
        item
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Box
          sx={{
            background: "#F1F2F2",
            width: "95%",
            height: "auto",
            borderRadius: "15px",
            p: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            variant="body2"
            sx={{ height: "auto", fontSize: lessThanMd ? "12px" : "inherit" }}
          >
            اینجانب (نام نام خانوادگی) این رضایت نامه را پس از خواندن کامل قوانین و مقررات برای مجموعه
            .ویولا نوشته ام      .
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "60px",
              width: "100%",
              m: 2,
            }}
          >
            <Typography variant="body2">تاریخ</Typography>
            <Typography variant="body2">امضا</Typography>
          </Box>
        </Box>
      </Grid>
      <Grid container my={3} spacing={2}>
        <Grid item xs={12}>
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            بارگذاری فایل ها
          </Typography>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
          }}
        >
          {loading1 ? (
            <CircularProgress color="secondary" />
          ) : (
            <Button
              disabled={uploadCheck1 ? true : false}
              variant="outlined"
              component="label"
              startIcon={<InsertEmoticonOutlinedIcon />}
              endIcon={uploadCheck1 ? <CheckIcon /> : <AddIcon />}
              sx={{
                position: "relative",
                transition: ".8s",
                maxHeight: "40px",
                width: "auto",
                border: uploadCheck1 ? "1px solid #99d98c" : "1px solid gray",
                background: uploadCheck1 ? "#99d98c" : "inherit",
                color: uploadCheck1 ? "#fff" : "#333",
              }}
            >
              بارگذاری رضایت‌نامه
              <input
                onChange={(e) => handleConsentPic(e)}
                type="file"
                name="avatar"
                hidden
              />
            </Button>
          )}
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
          }}
        >
          {loading2 ? (
            <CircularProgress color="secondary" />
          ) : (
            <Button
              disabled={(sendPriority && true) || (uploadCheck2 && true)}
              variant="outlined"
              component="label"
              startIcon={<ContactMailOutlinedIcon />}
              endIcon={uploadCheck2 ? <CheckIcon /> : <AddIcon />}
              sx={{
                maxHeight: "40px",
                width: "auto",
                border: uploadCheck2 ? "1px solid #99d98c" : "1px solid gray",
                background: uploadCheck2 ? "#99d98c" : "inherit",
                color: uploadCheck2 ? "#fff" : "#333",
              }}
            >
              بارگذاری عکس کارت ملی
              <input
                onChange={(e) => handleNationalCardPic(e)}
                type="file"
                name="file"
                hidden
              />
            </Button>
          )}
        </Grid>
      </Grid>
    </Grid>
  );
};

// get the user payment card number

const CardNumber = ({ activeStep, nextStep, productObject }) => {
  const [getCardNumber, setCardNumber] = useState("");
  const [cardNumValue, setCardNumValue] = useState("");
  const [sheba, setSheba] = useState("");
  const [showSheba, setShowSheba] = useState(false);
  const [loading, setLoading] = useState(false);
  const [completePurchase, setCompletePurchase] = useState(false);

  const cardNumberHandler = async (e) => {
    setLoading(true);
    axios
      .post("http://sample.localhost/api/panel/banks/store", {
        pan: cardNumValue,
      })
      .then((response) => {
        console.log("this is sheba: ", response.data);
        setSheba(response.data.data.shebaNumber);
        setShowSheba(true);
        setCompletePurchase(true);
        setLoading(false);
      })
      .then((error) => console.log("this is cardNumber error: ", error));
  };

  const paymentHandler = () => {
    console.log("this is productobject in modal: ", productObject);
    axios
      .post(
        "http://sample.localhost/api/product/addOrderRequest",
        productObject
      )
      .then((response) => {
        console.log("response after send prodctDetails(inModal): ", response);
        axios
          .post("http://sample.localhost/api/product/complete/order", {
            orderResultId: response.data.data.body.request.ID,
            gateway: "vandar",
          })
          .then((response) => {
            console.log(
              "vandar response retrived after set orderId(inModal):",
              response
            );
            window.location.replace(response.data.URL);
          });
      });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        width: "100%",
      }}
      my={4}
    >
      <Typography variant="body2">مرحله آخر احراز هویت</Typography>
      <Typography variant="subtitle">شماره کارت خود را وارد کنید.</Typography>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
          }}
          my={4}
        >
          <CircularProgress color="secondary" />
        </Box>
      ) : (
        <TextField
          placeholder="۵۰۲۲  ۲۹۱۰  ۳۰۳۱  ۴۰۴۱"
          activeStep={activeStep}
          textAlign="center"
          value={cardNumValue}
          getCardNumber={getCardNumber}
          onChange={(e) => setCardNumValue(e.target.value)}
          sx={{
            background: "#F1F2F2",
            direction: "rtl",
            width: "80%",
            "& .MuiInputBase-input,& .MuiOutlinedInput-input": {
              textAlign: "center",
            },
            "& .MuiInputLabel-outlined": {
              textAlign: "center",
              color: "red",
              left: 0,
              right: 0,
            },
          }}
        />
      )}
      {showSheba && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="subtitle">شماره شبا:</Typography>
          <Typography variant="subtitle">{sheba}</Typography>
        </Box>
      )}

      {completePurchase ? (
        <Button
          className="pulse-button"
          onClick={paymentHandler}
          variant="contained"
          color="success"
          sx={{ color: "#fff" }}
        >
          تکمیل خرید
        </Button>
      ) : (
        <Button
          onClick={cardNumberHandler}
          variant="contained"
          color="success"
          sx={{ color: "#fff" }}
        >
          ثبت
        </Button>
      )}
    </Box>
  );
};

const UploadDocuments = (props) => {
  const [activeStep, setActiveStep] = useState(0);

  const handleSubmit = () => {
    if (activeStep === 3) {
      alert("active step is 3");
    }
  };

  const nextStep = (currentStep) => {
    if (activeStep < 3) setActiveStep((currentStep) => currentStep + 1);
    // if(activeStep == 2) handleSweetAlert()
    if (activeStep === 0) {
    }
  };

  const previousStep = (currentStep) => {
    if (activeStep != 0) setActiveStep((currentStep) => currentStep - 1);
  };


  useEffect(() => {
    console.log("active step: ", activeStep);
    props.setOpen(true);
  }, [open, activeStep]);

  return (
    <Box sx={{ width: "100%" }}>
      <Stepper activeStep={activeStep}>
        <Step>
          <StepLabel>کد ملی</StepLabel>
        </Step>
        <Step>
          <StepLabel>آپلود عکس</StepLabel>
        </Step>
        <Step>
          <StepLabel>شماره کارت</StepLabel>
        </Step>
      </Stepper>
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        {activeStep == 0 && (
          <NationalCode activeStep={activeStep} nextStep={nextStep} />
        )}
        {activeStep == 1 && (
          <PictureAuth activeStep={activeStep} nextStep={nextStep} />
        )}
        {activeStep == 2 && (
          <CardNumber
            productObject={props.productObject}
            activeStep={activeStep}
            nextStep={nextStep}
          />
        )}
        {activeStep == 3 && (
          <Box>درگاه بانکی مدنظر خود را برای پرداخت انتخاب کنید.</Box>
        )}
      </Box>
      {activeStep === 1 && (
        <Box sx={{ display: "flex", width: "100%", justifyContent: "center" }}>
          {/* <Button onClick={() => previousStep()} variant="outlined">
        مرحله قبلی
        </Button> */}
          <Button
            sx={{
              background: "#FFC23D",
              color: "#231F20",
              borderRadius: "15px",
              ":hover": {
                background: "purple",
                color: "#fff",
              },
            }}
            onClick={() => {
              nextStep();
              handleSubmit();
            }}
            variant="outlined"
          >
            رد کردن
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default UploadDocuments;
