import { useContext } from 'react'
import UserDash from '../comps/UserDash';
import {Box, Grid, Container} from '@mui/material';
import axios from 'axios';


function UserPanel() {
  return <UserDash />
}

export default UserPanel