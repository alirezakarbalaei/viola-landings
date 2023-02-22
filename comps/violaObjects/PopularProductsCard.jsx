import {Box, Card, CardContent, Button, Typography} from "@mui/material";
import Link from 'next/link';
import useTomans from "../../hooks/useTomans";


function PopularProductsCard({ children, title,price, category, slug, id, simpleCard, uaed }) {
 
  const [commafy] = useTomans()
 
  return (
    <Link href={`/products/${category}/${slug}`} >
    <Card
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "8px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        height: { xs: "200px", sm: "200px", md: "180px" },
        maxHeight: "211px",
        my:2,
        mx:1,
        width: { xs: "348px", sm: "380px", md: "401px" },
        minWidth: { xs:'240px',sm: "380px", md: "401px" },
        fontSize: { sx: "14px" },
        transition: "1s",
        boxShadow: "3px 3px 10px rgba(0, 0, 0, 0.1)",
        ":hover": {
          boxShadow: "1px 2px 10px black",
          zIndex: "1",
        },
      }}
    >
      <CardContent
        sx={{
          height: "100%",
          width: "30%",
          background: "#F8F8F8",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          // width: {xs:"130px",sm:"200px",md:"240px"},
        }}
      >
        <Box sx={{ position: "relative" }}>{children}</Box>
      </CardContent>

      <CardContent
        sx={{
          position: "relative",
          width: "100%",
          height: "90%",
          display:'flex',
          flexDirection:'column',
          justifyContent:'space-between'
        }}
      >
        <Typography
          variant="cardHeader"
          sx={{
            fontWeight: "500",
            color:'#000000',
            my:2
          }}
        >
          {title}
        </Typography>

        {!simpleCard &&
       <>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="p">شروع قیمت از</Typography>
          <Typography variant="p">{commafy(price)} تومان</Typography>
        </Box>
        {/* <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="p">سود شما از خرید</Typography>
         <Typography variant="p" sx={{color:'#7A00D9', fontFamily:'normal'}} >UAED {uaed}</Typography>
        </Box> */}
        </>
        }
        <Box sx={{display:'flex',justifyContent:'flex-end',width:'100%'}} >
          <Link  href={`/products/${category}/${slug}`} >
            <a href={`/products/${category}/${slug}`}>
        <Button sx={{ background: "#FFC23D", width:'131px', fontWeight:'500' }}>شارژ اکانت</Button>
        </a>
          </Link>
        </Box>
      </CardContent>
    </Card>
    </Link>
  );
}

export default PopularProductsCard;
