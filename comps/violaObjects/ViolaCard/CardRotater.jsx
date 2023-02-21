import React, { useState } from "react";
import { Box } from "@mui/material";
import ViolaCardFront from "./ViolaCardFront";
import ViolaCardBack from "./ViolaCardBack";

const CardRotater = () => {
  const [vcardUsername, setVcardUsername] = useState("");
  const [vcardPassword, setVcardPassword] = useState("");

  return (
    <Box
      sx={{
        position: "relative",
        width: "450px",
        height: "250px",
        transformStyle: "preserve-3d",
        transition: ".5s",
        cursor:'pointer',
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
  );
};

export default CardRotater;
