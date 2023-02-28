
 const lightTheme = {
    direction:"rtl",
    components: {
      MuiModal : {
        styleOverrides : {
          root: {
            zIndex:111,
          }
        }
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
           boxShadow:'3px 3px 10px rgba(0, 0, 0, 0.1)', // As an example color
            "& .MuiOutlinedInput-notchedOutline": {
              border: "none"
            },
            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none"
              }
            }
          }
        }
      },
      MuiAccordion: {
        styleOverrides : {
          root: {
            boxShadow:'none'
          }
        }
      },
      MuiBackdrop: {
        styleOverrides : {
          root: {
            backdropFilter: 'blur(3px)',
            backgroundColor:'rgba(0,0,30,0.4)'
          }
        }
      },
      MuiStep: {
        styleOverrides:{
          root:{
            "& .Mui-active" : {
              color:'#6A1B9A !important'
            },
            "& .Mui-completed" : {
              color:'green !important'
            },
          },
        },
      },
      MuiStepConnector : {
        styleOverrides: {
          root:{
            background:'#6A1B9A',
            height:'2px',
            "& .Mui-completed" : {
              background:'#00ff00 !important'
            }
          }
        }
      }
    },
    palette: {
        mode:"light",
        common:{
          black:"#000",
          white:"#fff"
        },
        textcolor:{
          main:"#FFFFFF",
          light:"#fff",
          dark:"#333"
        },
        btnBackground:{
          main:"#FBFCFB",
          light:"#FBFCFB",
          dark:"#FBFCFB"
        },
        icon:{
          primary:"#FFF"
        },
      primary: {
        main: "#555555",
        light:"#FFF",
        dark:"#390CA2",
        contrastText:"#fff"
      },
      secondary: {
        main: "#7109B6",
        light:"#B740D2",
        dark:"#4905AC",
        contrastText:"#fff"
      },
      teritary:{
        main: "#6FFFE7",
      },
      error:{
        main:"#EF4343"
      },
      warning:{
        main:"#FFCC00"
      },
      success:{
        main:"#21C45D",
        light:"#5DD07E",
        dark:"#006603"
      },
      text:{
        primary:"#2B2C2B",
        secondary:"#828382",
        tritary:"#FBFCFB",
      },
      background: {
        default: "#FFFFFF"
      },
    },
    typography: {
      fontFamily:"IRANSans",
      Tab: {
        textTransform: "none",
        fontWeight: 700,
        fontSize: "1rem",
      },
      h1: {
        fontSize:'20px',
        fontWeight:'500',
        color:'#3e3e3e'
      },
      h2: {
        fontSize:'18px',
        fontWeight:'500'
      },
      cardHeader: {
        fontSize:'1.4rem',
        fontWeight:'400'
      },
      cardSubHeader:{
        fontSize:'1.2rem',
        fontWeight:'400'
      },
      cardDetail: {
        fontSize:'1rem'
      },
      tagSize: {
        fontSize:'.6rem',
        padding:'6px'
      },
      footer: {
        fontSize:'15px'
      },
      copyRight: {
        fontSize:'12px'
      },
      upnavText: {
        fontSize:'1.1rem',
        color:'#3F3F3F'
      },
      smallText: {
        fontSize:'.7rem',
        color:'#3F3F3F'
      }
    },
  }

  export default lightTheme;