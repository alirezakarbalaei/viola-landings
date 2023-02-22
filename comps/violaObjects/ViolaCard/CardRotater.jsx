import React, { useState, useEffect, useContext } from "react";
import { Box, Button, useTheme, useMediaQuery, TextField } from "@mui/material";
import ViolaCardFront from "./ViolaCardFront";
import ViolaCardBack from "./ViolaCardBack";
import ViolaCardContext from "../../../context/ViolaCardContext";

const CardRotater = () => {
  const [vcardUsername, setVcardUsername] = useState("");
  const [vcardPassword, setVcardPassword] = useState("");
  let currentBreakPoint = useTheme();
  let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down("md"));
  let lessThanSm = useMediaQuery(currentBreakPoint.breakpoints.down("sm"));

  const { vcardData, setVcardData } = useContext(ViolaCardContext);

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
        <Box>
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
    </>
  );
};

export default CardRotater;
