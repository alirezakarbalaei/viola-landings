import axios from 'axios'
import InvoiceForm from './productForms/InvoiceForm'
import { Grid } from '@mui/material'

const ProductForm = (props) => {
  return (
    <Grid item xs={12} sm={12} md={6} lg={6}>

        <InvoiceForm/>
    </Grid>
  )
}

export default ProductForm