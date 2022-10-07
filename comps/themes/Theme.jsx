import { createTheme } from '@mui/material/styles';

const arcBlue = "#0B72B9";
const arcOrange = "#ّFFBA60";

export default createTheme({
  // direction:"rtl",
  palette: {
    background: {
      default: "#00ff00"
    },
    common: {
      blue: arcBlue,
      orange: arcOrange,
    },
    primary: {
      main: arcBlue,
    },
    secondary: {
      main: arcOrange,
    },
  },
  typography: {
    fontFamily:"IRANSans",
    Tab: {
      textTransform: "none",
      fontWeight: 700,
      fontSize: "1rem",
    },
  },
});
