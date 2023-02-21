import PropTypes from "prop-types";
import {
  Grid,
  Box,
  Typography,
  Skeleton,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import Image from "next/image";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from 'next/link'

function Media(props) {
  const { loading = false } = props;
  const { obj } = props;
  const { productCategory } = props;
  console.log('from media: ',productCategory)

  return (
    <Grid container wrap="nowrap">
      {(loading ? Array.from(new Array(1)) : [obj]).map((item, index) => (
        <Box
          key={index}
          sx={{
            width: "100%",
            height: "360px",
            maxHeight: "360px",
            position: "relative",
          }}
        >
          {item ? (
            <Box
              sx={{
                position: "relative",
                borderRadius: "15px",
                background: "hsla(232, 73%, 65%, 1)",
                background:
                  "linear-gradient(90deg, hsla(232, 73%, 65%, 1) 0%, hsla(279, 33%, 48%, 1) 100%)",
                background:
                  "-moz-linear-gradient(90deg, hsla(232, 73%, 65%, 1) 0%, hsla(279, 33%, 48%, 1) 100%)",
                background:
                  "-webkit-linear-gradient(90deg, hsla(222, 23%, 25%, 1) 0%, hsla(279, 53%, 48%, 1) 100%)",
                width: "100%",
                height: "190px",
              }}
            >
              <Image layout="fill" alt={item.title} src={item.thumbnail} />
            </Box>
          ) : (
            <Skeleton
              variant="rectangular"
              width="100%"
              sx={{
                width: "100%",
                height: "190px",
                borderRadius: "15px",
              }}
            />
          )}

          {item ? (
            <Box sx={{ position: "relative" }}>
              {/* below box is overflow date data */}
              <Box
                sx={{
                  position: "absolute",
                  top: "-55px",
                  right: "10px",
                  borderRadius: "100%",
                  background: "	#f3f3f3",
                  boxShadow: "3px 3px 10px rgba(0, 0, 0, 0.1)",
                  width: "70px",
                  height: "70px",
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "2px",
                  transition: "1s",
                  ":hover": {
                    display: "flex",
                    flexDirection: "row-reverse",
                  },
                }}
              >
                <RemoveRedEyeOutlinedIcon sx={{fill:'#9e9e9e'}} />
                <Typography variant="cardDetail" sx={{ fontWeight: 300 }}>
                  {item.viewCount}
                </Typography>
              </Box>
              <Box sx={{height:'70px',display:'flex',alignItems:'center'}}>
              <Typography  variant="cardHeader" p={1}>
                {item.title}
              </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <Link href={`/products/${productCategory}/${item.slug}`} >
                <Button
                  variant="outlined"
                  sx={{ mx:1,my:1,border:'1px solid #9e9e9e',':hover' : {
                    background: "#9e9e9e",
                    color:'#fff'
                  }}}
                >
                  مشاهده
                </Button>
                </Link>
              </Box>
              <Accordion 
              sx={{'::before, ::after' : {
                display:'none'
              }}}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{height:'30px',
                  color:'#9e9e9e',
                  fontSize:'12px',
                  transition:'1s',
                  ':hover': {
                    background:'#eee',
                    borderRadius:'15px'
                  },
                  ':focus':{
                    color:'purple'
                  },
                ':focus-visible':{
                  background:'#eee',
                  borderRadius:'none'
                }
                }}
                >
                  اطلاعات بیشتر
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    position: "relative",
                    zIndex: "4",
                    background: "#eee",
                    borderRadius: "0 0 15px 15px",
                   
                  }}
                >
                  <Typography variant='cartDetail' >
                  {item.short_description}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </Box>
          ) : (
            <Box sx={{ position: "relative", pt: 0.5 }}>
              <Skeleton
                variant="circular"
                width="80px"
                height="80px"
                sx={{
                  position: "absolute",
                  top: "-55px",
                  right: "10px",
                  borderRadius: "100%",
                  background: "	#f3f3f3",
                  boxSgadow: "3px 3px 10px rgba(0, 0, 0, 0.1)",
                  width: "70px",
                  height: "70px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              ></Skeleton>
              <Skeleton height="50px" width="60%" />
              <Skeleton height="50px" width="90%" />
            </Box>
          )}
        </Box>
      ))}
    </Grid>
  );
}

Media.propTypes = {
  loading: PropTypes.bool,
  giftCard: PropTypes.array,
};

export default function CategoryCards({ obj,productCategory }) {
  return (
    <Box
      sx={{
        borderRadius: "15px",
        mx: 2,
        boxShadow: " 2px 2px 5px 2px rgba(0, 0, 0, 0.1)",
        userSelect: "none",
      }}
    >
      <Media loading={false} obj={obj} productCategory={productCategory} />
    </Box>
  );
}
