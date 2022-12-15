import React, {useState} from 'react'
import Products from '../../../comps/Products'
import { accountRecharge } from './FeaturesConfig'

export default function productType() {
  return (
    <div>
        <Products cpConfig={accountRecharge} />
    </div>
  )
}
