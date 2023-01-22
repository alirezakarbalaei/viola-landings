import {Box, Card, CardActions, CardContent, Button, Typography, Avatar, Stack} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

function PostCard({
  children = null,
  title = null,
  excerpt = null,
  tags = null,
  publisherName = null,
  publisherPic = null,
  publishedDate = null,
  views = null,
}) {
  return (
    <Button variant='text' sx={{border:'none', borderRadius:'10px'}} >
    <Card
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "10px",
        boxShadow:'3px 3px 30px rgba(0, 0, 0, 0.1)',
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
          background: "#6A1B9A",
        }}
      >
        {/* this is tag box */}
        <Box sx={{ position: "absolute", top: "20px",display:'flex',justifyContent:'center',alignItems:'center' }}>
        {tags != null && <Typography
         variant='tagSize'
              style={{
                margin: "10px 7px",
                background: "#FFFFFF",
                borderRadius: "8px",
                textAlign:'center'
              }}
            >
              3+
            </Typography>}
          {tags != null && tags.map((tag, index) => (
            <Typography
            key={index}
            variant='tagSize'
              style={{
                margin: "10px 3px",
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
        { publisherName && publisherPic != null && <Box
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
              zIndex:1,
              right:'54px',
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
              position:'relative',
              zIndex:1,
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
        }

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
            textAlign:'left',
          }}
        >
          {title}
        </Typography>
        { excerpt != null && <Typography
          variant="cardHeader"
          sx={{
            color: "#000000",
            textAlign:'left',
          }}
        >
          {excerpt}
        </Typography>}
        <Box sx={{ display: "flex",padding:'17px', justifyContent: "space-between", mb: -8}}>
        { publishedDate != null && <Typography variant="p" p={1}>{publishedDate}</Typography>}
        {views != null &&  <Typography sx={{ display: "flex",p:1 }} variant="p">
            <VisibilityOutlinedIcon sx={{ mx: "8px", color: "#969696" }} />
            {views}
          </Typography>}
        </Box>
      </CardContent>
    </Card>
    </Button>
  );
}

export default PostCard;
