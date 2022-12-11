import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";

function NewsCard({
  children,
  title,
  tags,
  publisherName,
  publisherPic,
  publishedDate,
  views,
}) {
  return (
    <Card
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        m: 2,
        height: { xs: "383px", sm: "383px", md: "431px" },
        maxHeight: "481px",
        width: { xs: "210px", sm: "210px", md: "290px", lg:'360px' },
        maxWidth: { sm: "210px", md: "481px" },
        fontSize: { sx: "14px" },
        transition: "1s",
        ":hover": {
          boxShadow: "3px 1px 10px 3px #c7c7c76e",
          zIndex: "1",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          height: "50%",
          width: "100%",
          background: "orange",
        }}
      >
        {/* this is tag box */}
        <Box sx={{ position: "absolute", top: "20px",display:'flex',justifyContent:'center',alignItems:'center' }}>
        <Typography
         variant='tagSize'
              style={{
                margin: "10px 17px",
                background: "#FFFFFF",
                borderRadius: "8px",
                textAlign:'center'
              }}
            >
              3+
            </Typography>
          {tags.map((tag, index) => (
            <Typography
            key={index}
            variant='tagSize'
              style={{
                margin: "10px 17px",
                background: "#FFFFFF",
                borderRadius: "8px",
                textAlign:'center'
              }}
            >
              {tag}
            </Typography>
          ))}
        </Box>

        {/* this publisher box */}
        <Box
          sx={{
            position: "absolute",
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "center",
            bottom: "-35px",
            right: "17px",
            fontWeight: "500",
            fontSize: "18px",
          }}
        >
          <Avatar
            alt="Remy Sharp"
            sx={{
              position: "relative",
              zIndex: "2",
              width: "69px",
              height: "69px",
            }}
            src={publisherPic}
          />

{/* this box connect publisher name to the publisher picture */}
          <Box
            sx={{
              position:'absolute',
              right:'40px',
              height: "35px",
              background: "#ffc23d",
              color: "#fff",
              fontSize: "18px",
              height: "42px",
              lineHeight: "42px",
              width: "16px",
              textAlign: "center",
              pl: 2,
            }}
          >
          </Box>
          <Typography
            variant="p"
            sx={{
              height: "35px",
              borderRadius: "8px 0 0 8px",
              background: "#ffc23d",
              color: "#fff",
              fontSize: { xs: "14px", md: "15px" },
              height: "42px",
              lineHeight: "42px",
              width: {xs:'80px',sm:'100px',md:"146px",lg:"146px"},
              textAlign: "center",
              pl: 2,
            }}
          >
            {publisherName}
          </Typography>
        </Box>

        {/* this is image box */}
        <Box sx={{ height: "100%",height:'200px' }}>{children}</Box>
      </Box>

      <CardContent
        sx={{
          position: "relative",
          height: "90%",
          width:'100%',
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-around",
        }}
      >
        <Typography
          variant="cardHeader"
          sx={{
            color: "#000000",
          px:'17px',

            fontSize: { xs: "14px", md: "18px" },
          }}
        >
          {title}
        </Typography>
        <Box sx={{ display: "flex",padding:'17px', justifyContent: "space-between", mb: -8}}>
          <Typography variant="p">{publishedDate}</Typography>
          <Typography sx={{ display: "flex" }} variant="p">
            <VisibilityOutlinedIcon sx={{ mx: "8px", color: "#969696" }} />
            {views}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default NewsCard;
