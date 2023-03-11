
import {MenuList,ListItemIcon,Typography,MenuItem} from '@mui/material'
import Link from 'next/link'

const NavItem = ({icon,menuName,route}) => {

    return (
        <Link href={route} >
      <MenuList sx={{width:'100%',p:1}}>
         <MenuItem>
            <ListItemIcon>
            {icon}
            </ListItemIcon>
            <Typography variant="inherit">{menuName}</Typography>
          </MenuItem>
      </MenuList>
      </Link>
    )
  }

  export default NavItem