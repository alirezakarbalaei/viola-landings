import PropTypes from "prop-types";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import Image from "next/image";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";

function Media(props) {
  const { loading = false } = props;
  const { giftCard } = props;

  return (
    <Grid container wrap="nowrap">
      {(loading ? Array.from(new Array(3)) : [giftCard]).map((item, index) => (
        <Box
          key={index}
          sx={{ width: '100%', height: "auto",maxHeight:'400px',minHeight:'400px', position: "relative", overflow:'hidden' }}
        >
          {item ? (
            <Box
              sx={{
                borderRadius: "15px",
                background: " hsla(232, 73%, 65%, 1)",
                background:
                  "linear-gradient(90deg, hsla(232, 73%, 65%, 1) 0%, hsla(279, 33%, 48%, 1) 100%)",
                background:
                  "-moz-linear-gradient(90deg, hsla(232, 73%, 65%, 1) 0%, hsla(279, 33%, 48%, 1) 100%)",
                background:
                  "-webkit-linear-gradient(90deg, hsla(222, 23%, 25%, 1) 0%, hsla(279, 53%, 48%, 1) 100%)",
                border: "1px solid black",
                position: "relative",
               
                width: "100%",
                minHeight: "250px",
              }}
            >
              <Image
                width="100%"
                layout="fill"
                alt={item.title}
                src={item.thumbnail}
              />
            </Box>
          ) : (
            <Skeleton variant="rectangular" width={210} height={118} />
          )}

          {item ? (
            <Box sx={{position:'relative'}} >
              {/* below box is overflow date data */}
              <Box
                sx={{
                  position: "absolute",
                  top:'-45px',
                  right:'10px',
                  borderRadius: "100%",
                  background: "	#d3d3d3",
                  border:'1px outset gray',
                  width: "80px",
                  height: "80px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography variant="subtitle">{item.createdAt}</Typography>
              </Box>
              <Typography gutterBottom variant="h1" my={2}>
                {item.title}
              </Typography>

              <Typography display="block" variant="cardDetail">
                {item.short_description}
              </Typography>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems:'center', gap:'10px',width:'100%' }}>
                <Typography variant="subtitle">
                  <RemoveRedEyeOutlinedIcon />
                  {item.viewCount}
                </Typography>
              </Box>
            </Box>
          ) : (
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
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
    <Box sx={{ overflow: "hidden", borderRadius:'15px', mx:2, boxShadow:' 3px 3px 10px rgba(0, 0, 0, 0.1)' }}>
      <Media loading={false} giftCard={giftCard} />
    </Box>
  );
}
