import { Typography, Breadcrumbs, Box } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

function handleClick(event) {
  event.preventDefault();
}

export default function BreadCrumbs({ currentRoute, product, categoryPage }) {
  // console.log('from bread crumb: ', product.productCategory[0].name)
  const currentRoutes = currentRoute.asPath.split("/");
  console.log("test route obj: ", currentRoute);
  console.log("current route: ", currentRoutes);
  const router = useRouter();
  return (
    <div
      role="presentation"
      onClick={handleClick}
      style={{ marginBottom: "20px" }}
    >
      <Breadcrumbs aria-label="breadcrumb">
        {/* <Link href='/'>خانه</Link> */}
        {currentRoutes.map((route, i) => (
          <Link key={i} href={`${route == 'products' ? '' : '/products'}/${route}`}>
            {
              (route === '' && 'خانه') ||
            (route === "products" && "تمامی محصولات") ||
            (route === "gift-cards" && "گیفت کارت ها") ||
              (route === "account-recharge" && "شارژ اکانت ها") ||
              (route === "gaming" && "بازی ها") ||
              (i == 3 && product.productDetails.title ) ||
              route}
          </Link>
        ))}
      </Breadcrumbs>
    </div>
  );
}
