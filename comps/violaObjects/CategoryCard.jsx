import PropTypes from "prop-types";
import {Grid, Box, Typography, Skeleton, Button, Accordion, AccordionSummary , AccordionDetails } from "@mui/material";
import Image from "next/image";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function Media(props) {
  const { loading = false } = props;
  const { giftCard } = props;

  return (
    <Grid container wrap="nowrap">
      {(loading ? Array.from(new Array(1)) : [giftCard]).map((item, index) => (
        <Box
          key={index}
          sx={{ width: '100%', height: "auto", position: "relative" }}
        >
          {item ? (
            <Box
              sx={{
                position:'relative',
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
              <Image
                layout="fill"
                alt={item.title}
                src={item.thumbnail}
              />
            </Box>
          ) : (
            <Skeleton variant="rectangular" width='100%' sx={{
            width: "100%",
            height: "190px",
            borderRadius:'15px'
          }} />
          )}

          {item ? (
            <Box sx={{position:'relative'}} >
              {/* below box is overflow date data */}
              <Box
                sx={{
                  position: "absolute",
                  top:'-55px',
                  right:'10px',
                  borderRadius: "100%",
                  background: "	#f3f3f3",
                  boxShadow:'3px 3px 10px rgba(0, 0, 0, 0.1)',
                  width: "70px",
                  height: "70px",
                  display: "flex",
                  flexDirection:'row',
                  justifyContent: "center",
                  alignItems: "center",
                  gap:'5px',
                  transition:'all 1s linear',
                  ':hover' : {
                      display:'flex',
                      flexDirection:'row-reverse'
                  }
                }}
              >
                      <RemoveRedEyeOutlinedIcon />
                <Typography variant="cardDetail" sx={{fontWeight:700}}>
                  {item.viewCount}
                </Typography>
              </Box>
              <Typography gutterBottom variant="cardHeader" p={1}>
                {item.title}
              </Typography>
            
              <Box sx={{ display: "flex", justifyContent: "flex-end" ,alignItems:'center', gap:'10px',width:'100%' }} p={2}>
            <Button variant='contained' sx={{background:'#FFC23D', color:'#fff'}} >مشاهده</Button>
              </Box>
              <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
              >
                توضیحات
              </AccordionSummary>
              <AccordionDetails>
                  {item.short_description}
              </AccordionDetails>
            </Accordion>
            </Box>
          ) : (
            <Box sx={{position:'relative' ,pt: 0.5 }}>
              <Skeleton variant="circular" width='80px' height='80px'
                sx={{
                  position: "absolute",
                  top:'-55px',
                  right:'10px',
                  borderRadius: "100%",
                  background: "	#f3f3f3",
                  boxSgadow:'3px 3px 10px rgba(0, 0, 0, 0.1)',
                  width: "70px",
                  height: "70px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              ></Skeleton>
              <Skeleton height='50px' width='60%' />
              <Skeleton height='50px' width="90%" />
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

export default function CategoryCards({ giftCard }) {
  return (
    <Box sx={{  borderRadius:'15px', mx:2, boxShadow:' 2px 2px 5px 2px rgba(0, 0, 0, 0.1)', userSelect:'none' }}>
      <Media loading={false} giftCard={giftCard} />
    </Box>
  );
}
